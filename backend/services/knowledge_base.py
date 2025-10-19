import os
import fitz  # PyMuPDF
import chromadb
from chromadb.config import Settings
from typing import List, Dict, Any
from sqlalchemy.orm import Session
from models import Document, DocumentChunk
from config import settings
import hashlib


class KnowledgeBaseService:
    def __init__(self):
        # Initialize ChromaDB client
        self.client = chromadb.PersistentClient(
            path=settings.chroma_persist_directory,
            settings=Settings(
                anonymized_telemetry=False,
                allow_reset=True
            )
        )
        self.collection = None
    
    def get_or_create_collection(self, workflow_id: int):
        """Get or create a ChromaDB collection for a workflow"""
        collection_name = f"workflow_{workflow_id}"
        try:
            self.collection = self.client.get_collection(name=collection_name)
        except:
            self.collection = self.client.create_collection(
                name=collection_name,
                metadata={"workflow_id": workflow_id}
            )
        return self.collection
    
    def extract_text_from_pdf(self, file_path: str) -> str:
        """Extract text from PDF using PyMuPDF"""
        try:
            doc = fitz.open(file_path)
            text = ""
            for page in doc:
                text += page.get_text()
            doc.close()
            return text
        except Exception as e:
            raise Exception(f"Error extracting text from PDF: {str(e)}")
    
    def chunk_text(self, text: str, chunk_size: int = 1000, overlap: int = 200) -> List[str]:
        """Split text into chunks with overlap"""
        if not text:
            return []
        
        chunks = []
        start = 0
        text_length = len(text)
        
        while start < text_length:
            end = start + chunk_size
            chunk = text[start:end]
            
            # Try to break at sentence boundary
            if end < text_length:
                last_period = chunk.rfind('.')
                last_newline = chunk.rfind('\n')
                break_point = max(last_period, last_newline)
                
                if break_point > chunk_size * 0.5:  # Only break if we're not too far back
                    chunk = chunk[:break_point + 1]
                    end = start + break_point + 1
            
            chunks.append(chunk.strip())
            start = end - overlap
        
        return chunks
    
    async def process_document(
        self,
        file_path: str,
        workflow_id: int,
        db: Session
    ) -> Document:
        """Process a document: extract text, chunk, and store in vector DB"""
        try:
            # Extract text
            text = self.extract_text_from_pdf(file_path)
            
            # Create document record
            filename = os.path.basename(file_path)
            document = Document(
                filename=filename,
                file_path=file_path,
                file_size=os.path.getsize(file_path),
                file_type="application/pdf",
                workflow_id=workflow_id,
                extracted_text=text
            )
            db.add(document)
            db.commit()
            db.refresh(document)
            
            # Chunk text
            chunks = self.chunk_text(text)
            document.chunk_count = len(chunks)
            db.commit()
            
            # Store chunks in database and ChromaDB
            collection = self.get_or_create_collection(workflow_id)
            
            chunk_ids = []
            chunk_texts = []
            chunk_metadatas = []
            
            for idx, chunk_text in enumerate(chunks):
                # Create chunk record
                chunk = DocumentChunk(
                    document_id=document.id,
                    chunk_text=chunk_text,
                    chunk_index=idx
                )
                db.add(chunk)
                db.flush()
                
                # Generate unique ID for ChromaDB
                chunk_id = f"doc_{document.id}_chunk_{idx}"
                chunk_ids.append(chunk_id)
                chunk_texts.append(chunk_text)
                chunk_metadatas.append({
                    "document_id": document.id,
                    "chunk_index": idx,
                    "workflow_id": workflow_id
                })
                
                # Update chunk with embedding ID
                chunk.embedding_id = chunk_id
            
            # Add to ChromaDB collection
            collection.add(
                ids=chunk_ids,
                documents=chunk_texts,
                metadatas=chunk_metadatas
            )
            
            db.commit()
            return document
            
        except Exception as e:
            db.rollback()
            raise Exception(f"Error processing document: {str(e)}")
    
    async def query_knowledge_base(
        self,
        query: str,
        workflow_id: int,
        top_k: int = 5
    ) -> List[Dict[str, Any]]:
        """Query the knowledge base for relevant context"""
        try:
            collection = self.get_or_create_collection(workflow_id)
            
            # Query ChromaDB
            results = collection.query(
                query_texts=[query],
                n_results=min(top_k, 10)
            )
            
            # Format results
            contexts = []
            if results['documents'] and len(results['documents'][0]) > 0:
                for i, doc in enumerate(results['documents'][0]):
                    contexts.append({
                        "text": doc,
                        "metadata": results['metadatas'][0][i] if results['metadatas'] else {},
                        "distance": results['distances'][0][i] if results['distances'] else 0
                    })
            
            return contexts
            
        except Exception as e:
            raise Exception(f"Error querying knowledge base: {str(e)}")
    
    def delete_document(self, document_id: int, workflow_id: int, db: Session):
        """Delete a document and its chunks"""
        try:
            # Get document
            document = db.query(Document).filter(Document.id == document_id).first()
            if not document:
                return
            
            # Delete chunks from ChromaDB
            collection = self.get_or_create_collection(workflow_id)
            chunk_ids = [f"doc_{document_id}_chunk_{i}" for i in range(document.chunk_count)]
            if chunk_ids:
                collection.delete(ids=chunk_ids)
            
            # Delete chunks from database
            db.query(DocumentChunk).filter(DocumentChunk.document_id == document_id).delete()
            
            # Delete document
            db.delete(document)
            db.commit()
            
        except Exception as e:
            db.rollback()
            raise Exception(f"Error deleting document: {str(e)}")


# Global instance
knowledge_base_service = KnowledgeBaseService()


