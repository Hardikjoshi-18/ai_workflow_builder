# 🏗️ Architecture Documentation

## System Overview

AI Workflow Builder is a full-stack application that enables users to create and execute intelligent workflows through a visual interface.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                         │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              React Frontend (Port 3000)            │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌─────────┐ │    │
│  │  │  Workflow    │  │  Component   │  │   Chat  │ │    │
│  │  │   Builder    │  │    Config    │  │ Interface│ │    │
│  │  └──────────────┘  └──────────────┘  └─────────┘ │    │
│  │                                                      │    │
│  │  React Flow (Drag & Drop)                           │    │
│  │  Component Library                                   │    │
│  │  Configuration Panel                                 │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/REST
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      API LAYER (Port 8000)                   │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              FastAPI Backend                        │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌─────────┐ │    │
│  │  │  Workflow    │  │  Document    │  │   Chat  │ │    │
│  │  │  Endpoints   │  │  Endpoints   │  │ Endpoints│ │    │
│  │  └──────────────┘  └──────────────┘  └─────────┘ │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                              │
                              │
┌─────────────────────────────────────────────────────────────┐
│                    SERVICE LAYER                             │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌─────────┐ │    │
│  │  │  Workflow    │  │  Knowledge   │  │   LLM   │ │    │
│  │  │  Executor    │  │  Base        │  │ Service │ │    │
│  │  └──────────────┘  └──────────────┘  └─────────┘ │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┼───────────────┐
              ▼               ▼               ▼
    ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
    │  PostgreSQL  │  │   ChromaDB   │  │   External   │
    │   Database   │  │   Vector DB  │  │     APIs     │
    │   (Port 5432)│  │              │  │              │
    └──────────────┘  └──────────────┘  └──────────────┘
         │                   │                   │
         │                   │                   │
         ▼                   ▼                   ▼
    Workflows          Embeddings          OpenAI/Gemini
    Documents          Chunks              Brave/SerpAPI
    Chat Sessions      Vector Search
    Messages
```

## Component Architecture

### Frontend Components

#### 1. WorkflowBuilder
- **Purpose**: Main canvas for building workflows
- **State Management**: React Flow nodes and edges
- **Features**:
  - Drag-and-drop component addition
  - Visual workflow editing
  - Workflow validation
  - Save/load workflows

#### 2. ComponentLibrary
- **Purpose**: Display available components
- **Components**:
  - User Query
  - Knowledge Base
  - LLM Engine
  - Output

#### 3. ConfigurationPanel
- **Purpose**: Configure selected component
- **Dynamic Configuration**:
  - Knowledge Base: top_k, chunk_size
  - LLM Engine: provider, model, temperature, system_prompt, web_search

#### 4. ChatInterface
- **Purpose**: Execute workflows and chat
- **Features**:
  - Message history
  - Document upload
  - Real-time responses
  - Session management

### Backend Services

#### 1. Workflow Executor
- **Purpose**: Execute workflows based on node connections
- **Process**:
  1. Parse workflow structure (nodes, edges, config)
  2. Build execution graph (BFS traversal)
  3. Execute each node in order
  4. Pass state between nodes
  5. Return final response

#### 2. Knowledge Base Service
- **Purpose**: Document processing and retrieval
- **Capabilities**:
  - PDF text extraction (PyMuPDF)
  - Text chunking with overlap
  - Embedding generation (OpenAI)
  - Vector storage (ChromaDB)
  - Semantic search

#### 3. LLM Service
- **Purpose**: Interact with AI models
- **Providers**:
  - OpenAI GPT-4, GPT-3.5
  - Google Gemini
- **Features**:
  - Chat completions
  - Embedding generation
  - Web search integration

## Data Flow

### Workflow Execution Flow

```
User Query
    │
    ▼
User Query Component
    │ (passes query)
    ▼
Knowledge Base Component
    │ (retrieves relevant context)
    ▼
LLM Engine Component
    │ (generates response with context)
    ▼
Output Component
    │
    ▼
Chat Interface (displays response)
```

### Document Processing Flow

```
PDF Upload
    │
    ▼
Text Extraction (PyMuPDF)
    │
    ▼
Text Chunking
    │
    ▼
Embedding Generation (OpenAI)
    │
    ▼
Storage (ChromaDB)
    │
    ▼
Vector Search (on query)
```

## Database Schema

### PostgreSQL Tables

#### Users
- id (PK)
- username (unique)
- email (unique)
- hashed_password
- is_active
- created_at

#### Workflows
- id (PK)
- name
- description
- nodes (JSON)
- edges (JSON)
- configuration (JSON)
- owner_id (FK → Users)
- is_active
- created_at
- updated_at

#### Documents
- id (PK)
- filename
- file_path
- file_size
- file_type
- workflow_id (FK → Workflows)
- extracted_text
- chunk_count
- created_at

#### Document_Chunks
- id (PK)
- document_id (FK → Documents)
- chunk_text
- chunk_index
- embedding_id (ChromaDB reference)
- created_at

#### Chat_Sessions
- id (PK)
- session_name
- workflow_id (FK → Workflows)
- user_id (FK → Users)
- created_at
- updated_at

#### Chat_Messages
- id (PK)
- session_id (FK → Chat_Sessions)
- role (user/assistant/system)
- content
- metadata (JSON)
- created_at

### ChromaDB Collections

- One collection per workflow
- Collection name: `workflow_{workflow_id}`
- Stores: document chunks with embeddings
- Enables: semantic search

## API Design

### RESTful Endpoints

#### Authentication
- Simplified for demo (JWT in production)

#### Workflows
- `GET /api/workflows/` - List workflows
- `POST /api/workflows/` - Create workflow
- `GET /api/workflows/{id}` - Get workflow
- `PUT /api/workflows/{id}` - Update workflow
- `DELETE /api/workflows/{id}` - Delete workflow

#### Documents
- `POST /api/workflows/{id}/documents/` - Upload document
- `GET /api/workflows/{id}/documents/` - List documents
- `DELETE /api/documents/{id}` - Delete document

#### Chat
- `POST /api/chat-sessions/` - Create session
- `GET /api/chat-sessions/` - List sessions
- `GET /api/chat-sessions/{id}/messages/` - Get messages
- `POST /api/query/` - Execute query

## Security Considerations

### Current Implementation
- Basic authentication (demo mode)
- CORS configuration
- API key management via environment variables

### Production Recommendations
- JWT authentication
- Password hashing (bcrypt)
- Rate limiting
- Input validation
- SQL injection prevention (SQLAlchemy ORM)
- XSS protection
- CSRF tokens
- API key rotation

## Scalability

### Current Limitations
- Single instance deployment
- No load balancing
- No caching layer
- File storage on disk

### Scaling Strategies

#### Horizontal Scaling
- Multiple backend instances
- Load balancer (Nginx/Traefik)
- Stateless API design

#### Database Scaling
- Read replicas
- Connection pooling
- Query optimization

#### File Storage
- Object storage (S3, MinIO)
- CDN for static assets

#### Caching
- Redis for session storage
- Cache API responses
- Cache embeddings

## Monitoring & Observability

### Recommended Tools
- **Prometheus** - Metrics collection
- **Grafana** - Visualization
- **ELK Stack** - Log aggregation
- **Sentry** - Error tracking

### Key Metrics
- Request latency
- Error rates
- API usage
- Database performance
- Vector search performance

## Deployment Architecture

### Docker Compose
- PostgreSQL container
- Backend container
- Frontend container
- Shared network

### Kubernetes (Optional)
- Deployment manifests
- Service definitions
- ConfigMaps for config
- Secrets for API keys
- Ingress for routing

## Performance Optimization

### Frontend
- Code splitting
- Lazy loading
- Image optimization
- Bundle size reduction

### Backend
- Async operations
- Database indexing
- Connection pooling
- Caching strategies

### Vector Search
- Index optimization
- Batch processing
- Parallel queries

## Future Enhancements

1. **Authentication & Authorization**
   - OAuth2 integration
   - Role-based access control
   - Multi-tenancy

2. **Advanced Features**
   - Workflow templates
   - Version control
   - Collaboration
   - Real-time updates

3. **Infrastructure**
   - Kubernetes deployment
   - Auto-scaling
   - High availability
   - Disaster recovery

4. **AI Enhancements**
   - Custom model fine-tuning
   - Multi-modal support
   - Advanced RAG techniques
   - Agent-based workflows

---

**Last Updated**: 2024


