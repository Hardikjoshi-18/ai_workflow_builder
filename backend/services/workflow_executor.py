from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session
from models import Workflow, ChatMessage
from services.llm_service import llm_service
from services.knowledge_base import knowledge_base_service
import time


class WorkflowExecutor:
    def __init__(self):
        self.component_handlers = {
            "userQuery": self.handle_user_query,
            "knowledgeBase": self.handle_knowledge_base,
            "llmEngine": self.handle_llm_engine,
            "output": self.handle_output
        }
    
    async def execute_workflow(
        self,
        workflow: Workflow,
        query: str,
        db: Session,
        session_id: Optional[int] = None
    ) -> Dict[str, Any]:
        """Execute a workflow with the given query"""
        start_time = time.time()
        
        try:
            # Parse workflow structure
            nodes = workflow.nodes
            edges = workflow.edges
            configuration = workflow.configuration or {}
            
            # Build execution graph
            execution_order = self._build_execution_order(nodes, edges)
            
            # Track state through execution
            state = {
                "query": query,
                "context": "",
                "response": "",
                "metadata": {}
            }
            
            # Execute each node in order
            for node_id in execution_order:
                node = self._find_node(nodes, node_id)
                if not node:
                    continue
                
                node_type = node.get("type")
                node_config = configuration.get(node_id, {})
                
                # Execute node handler
                if node_type in self.component_handlers:
                    state = await self.component_handlers[node_type](
                        state, node_config, workflow.id, db
                    )
            
            execution_time = time.time() - start_time
            
            # Save response to chat history
            if session_id:
                self._save_chat_message(
                    db, session_id, "assistant", state["response"],
                    {
                        "execution_time": execution_time,
                        "workflow_id": workflow.id,
                        "model": state["metadata"].get("model", "unknown"),
                        "tokens": state["metadata"].get("tokens", {})
                    }
                )
            
            return {
                "response": state["response"],
                "session_id": session_id,
                "execution_time": execution_time,
                "metadata": state["metadata"]
            }
            
        except Exception as e:
            execution_time = time.time() - start_time
            return {
                "response": f"Error executing workflow: {str(e)}",
                "session_id": session_id,
                "execution_time": execution_time,
                "metadata": {"error": str(e)}
            }
    
    def _build_execution_order(self, nodes: List[Dict], edges: List[Dict]) -> List[str]:
        """Build execution order based on edges"""
        # Find starting node (userQuery)
        start_node = None
        for node in nodes:
            if node.get("type") == "userQuery":
                start_node = node["id"]
                break
        
        if not start_node:
            return []
        
        # Build adjacency list
        graph = {}
        for edge in edges:
            source = edge["source"]
            target = edge["target"]
            if source not in graph:
                graph[source] = []
            graph[source].append(target)
        
        # BFS to get execution order
        execution_order = []
        queue = [start_node]
        visited = set()
        
        while queue:
            node_id = queue.pop(0)
            if node_id in visited:
                continue
            
            visited.add(node_id)
            execution_order.append(node_id)
            
            if node_id in graph:
                for neighbor in graph[node_id]:
                    if neighbor not in visited:
                        queue.append(neighbor)
        
        return execution_order
    
    def _find_node(self, nodes: List[Dict], node_id: str) -> Optional[Dict]:
        """Find a node by ID"""
        for node in nodes:
            if node["id"] == node_id:
                return node
        return None
    
    async def handle_user_query(
        self,
        state: Dict[str, Any],
        config: Dict[str, Any],
        workflow_id: int,
        db: Session
    ) -> Dict[str, Any]:
        """Handle user query component"""
        # User query is already in state
        return state
    
    async def handle_knowledge_base(
        self,
        state: Dict[str, Any],
        config: Dict[str, Any],
        workflow_id: int,
        db: Session
    ) -> Dict[str, Any]:
        """Handle knowledge base component"""
        try:
            # Check if knowledge base is enabled
            if not config.get("enabled", True):
                return state
            
            # Query knowledge base
            query = state["query"]
            top_k = config.get("top_k", 5)
            
            contexts = await knowledge_base_service.query_knowledge_base(
                query, workflow_id, top_k
            )
            
            # Build context string
            if contexts:
                context_parts = []
                for ctx in contexts:
                    context_parts.append(f"- {ctx['text']}")
                state["context"] = "\n".join(context_parts)
            else:
                state["context"] = "No relevant context found in knowledge base."
            
            return state
            
        except Exception as e:
            state["context"] = f"Error querying knowledge base: {str(e)}"
            return state
    
    async def handle_llm_engine(
        self,
        state: Dict[str, Any],
        config: Dict[str, Any],
        workflow_id: int,
        db: Session
    ) -> Dict[str, Any]:
        """Handle LLM engine component"""
        try:
            # Get configuration
            llm_provider = config.get("provider", "openai")
            model = config.get("model", "gpt-4")
            temperature = config.get("temperature", 0.7)
            system_prompt = config.get("system_prompt", "You are a helpful AI assistant.")
            use_web_search = config.get("use_web_search", False)
            web_search_provider = config.get("web_search_provider", "brave")
            
            # Prepare query and context
            query = state["query"]
            context = state.get("context", "")
            
            # Add web search results if enabled
            if use_web_search:
                try:
                    if web_search_provider == "brave":
                        web_results = await llm_service.web_search_brave(query)
                    else:
                        web_results = await llm_service.web_search_serpapi(query)
                    
                    if web_results["results"]:
                        web_context = "\n\nWeb Search Results:\n"
                        for result in web_results["results"]:
                            web_context += f"- {result['title']}: {result['description']}\n"
                        context += web_context
                except Exception as e:
                    print(f"Web search error: {str(e)}")
            
            # Query LLM
            if llm_provider == "gemini":
                result = await llm_service.query_gemini(
                    query, context, system_prompt, temperature
                )
            else:
                result = await llm_service.query_openai(
                    query, context, system_prompt, model, temperature
                )
            
            # Update state
            state["response"] = result["response"]
            state["metadata"]["model"] = result["model"]
            state["metadata"]["tokens"] = result["usage"]
            
            return state
            
        except Exception as e:
            state["response"] = f"Error in LLM engine: {str(e)}"
            return state
    
    async def handle_output(
        self,
        state: Dict[str, Any],
        config: Dict[str, Any],
        workflow_id: int,
        db: Session
    ) -> Dict[str, Any]:
        """Handle output component"""
        # Output is already in state
        return state
    
    def _save_chat_message(
        self,
        db: Session,
        session_id: int,
        role: str,
        content: str,
        metadata: Dict[str, Any]
    ):
        """Save chat message to database"""
        try:
            message = ChatMessage(
                session_id=session_id,
                role=role,
                content=content,
                metadata=metadata
            )
            db.add(message)
            db.commit()
        except Exception as e:
            db.rollback()
            print(f"Error saving chat message: {str(e)}")


# Global instance
workflow_executor = WorkflowExecutor()


