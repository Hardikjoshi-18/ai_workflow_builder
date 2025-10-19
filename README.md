# 🤖 AI Workflow Builder

A No-Code/Low-Code web application that enables users to visually create and interact with intelligent workflows using drag-and-drop components. Build custom AI pipelines with document processing, knowledge bases, LLM engines, and web search capabilities.

![AI Workflow Builder](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Python](https://img.shields.io/badge/Python-3.11-blue)
![React](https://img.shields.io/badge/React-18.2-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-green)

## ✨ Features

### Core Components

1. **User Query Component** - Entry point for user queries
2. **Knowledge Base Component** - Document upload, text extraction, embeddings, and vector storage
3. **LLM Engine Component** - Integration with OpenAI GPT and Google Gemini
4. **Output Component** - Chat interface for displaying responses

### Key Capabilities

- 🎨 **Visual Workflow Builder** - Drag-and-drop interface using React Flow
- 📄 **Document Processing** - Upload PDFs, extract text, and generate embeddings
- 🧠 **AI Integration** - Support for OpenAI GPT-4, GPT-3.5, and Google Gemini
- 🔍 **Web Search** - Brave Search and SerpAPI integration
- 💾 **Vector Database** - ChromaDB for semantic search
- 💬 **Chat Interface** - Interactive chat with workflow execution
- 💾 **Workflow Persistence** - Save and load workflows
- 📊 **Chat History** - Persistent chat sessions

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (React)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Workflow     │  │ Component    │  │ Chat         │     │
│  │ Builder      │  │ Config       │  │ Interface    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Backend (FastAPI)                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Workflow     │  │ Knowledge    │  │ LLM          │     │
│  │ Executor     │  │ Base Service │  │ Service      │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                              │
                ┌─────────────┼─────────────┐
                ▼             ▼             ▼
        ┌───────────┐  ┌───────────┐  ┌───────────┐
        │PostgreSQL │  │ ChromaDB  │  │  OpenAI/  │
        │           │  │           │  │  Gemini   │
        └───────────┘  └───────────┘  └───────────┘
```

## 🛠️ Tech Stack

### Frontend
- **React 18.2** - UI framework
- **React Flow** - Workflow visualization
- **Axios** - HTTP client
- **React Icons** - Icon library
- **React Hot Toast** - Notifications
- **Vite** - Build tool

### Backend
- **FastAPI** - Web framework
- **SQLAlchemy** - ORM
- **PostgreSQL** - Relational database
- **ChromaDB** - Vector database
- **PyMuPDF** - PDF text extraction
- **OpenAI API** - LLM integration
- **Google Generative AI** - Gemini integration

### Infrastructure
- **Docker** - Containerization
- **Docker Compose** - Orchestration

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Docker** (version 20.10+)
- **Docker Compose** (version 2.0+)
- **API Keys**:
  - OpenAI API Key (required)
  - Brave Search API Key (required)
  - Google Gemini API Key (optional)
  - SerpAPI Key (optional)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd aiplant
```

<!-- ### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your API keys:

```env
OPENAI_API_KEY=sk-proj-...
BRAVE_API_KEY=c9b56c9aa3f7fb6f4cff5c934eac74cf19a1d9038cc6b9d9fa1f964adc640518
GEMINI_API_KEY=your-gemini-key-here  # Optional
SERPAPI_KEY=your-serpapi-key-here    # Optional
``` -->

### 3. Start the Application

```bash
docker-compose up -d
```

This will start:
- PostgreSQL database on port `5432`
- Backend API on port `8000`
- Frontend on port `3000`

### 4. Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## 📖 Usage Guide

### Building a Workflow

1. **Add Components**
   - Click on components in the left sidebar to add them to the canvas
   - Available components: User Query, Knowledge Base, LLM Engine, Output

2. **Connect Components**
   - Drag from the bottom of one component to the top of another
   - Components are connected in the order: User Query → Knowledge Base → LLM Engine → Output

3. **Configure Components**
   - Click on a component to open the configuration panel
   - Set parameters like:
     - Knowledge Base: Top K results, chunk size
     - LLM Engine: Provider (OpenAI/Gemini), model, temperature, system prompt, web search

4. **Save Workflow**
   - Enter a workflow name
   - Click "Save Workflow" button

### Executing a Workflow

1. **Select a Workflow**
   - Click "Saved Workflows" to view all workflows
   - Click "Select" on a workflow to start chatting

2. **Upload Documents** (Optional)
   - Click the upload icon in the Knowledge Base section
   - Select PDF files to upload
   - Documents are automatically processed and indexed

3. **Chat with Stack**
   - Type your question in the chat input
   - Press Enter or click Send
   - The workflow will execute and return a response

## 🔧 Development

### Running Locally (Without Docker)

#### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python -c "from database import engine; from models import Base; Base.metadata.create_all(bind=engine)"

# Start server
uvicorn main:app --reload
```

#### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### Project Structure

```
aiplant/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── config.py               # Configuration management
│   ├── database.py             # Database connection
│   ├── models.py               # SQLAlchemy models
│   ├── schemas.py              # Pydantic schemas
│   ├── requirements.txt        # Python dependencies
│   ├── Dockerfile              # Backend container
│   └── services/
│       ├── knowledge_base.py   # Document processing
│       ├── llm_service.py      # LLM integration
│       └── workflow_executor.py # Workflow execution
├── frontend/
│   ├── src/
│   │   ├── App.jsx             # Main app component
│   │   ├── main.jsx            # Entry point
│   │   ├── api/                # API client
│   │   └── components/
│   │       ├── WorkflowBuilder.jsx
│   │       ├── ChatInterface.jsx
│   │       ├── ComponentLibrary.jsx
│   │       ├── ConfigurationPanel.jsx
│   │       └── nodes/          # React Flow nodes
│   ├── package.json
│   ├── vite.config.js
│   └── Dockerfile              # Frontend container
├── docker-compose.yml          # Docker orchestration
├── .env.example               # Environment template
└── README.md                  # This file
```

## 🔐 API Endpoints

### Workflows
- `GET /api/workflows/` - List all workflows
- `POST /api/workflows/` - Create workflow
- `GET /api/workflows/{id}` - Get workflow
- `PUT /api/workflows/{id}` - Update workflow
- `DELETE /api/workflows/{id}` - Delete workflow

### Documents
- `POST /api/workflows/{id}/documents/` - Upload document
- `GET /api/workflows/{id}/documents/` - List documents
- `DELETE /api/documents/{id}` - Delete document

### Chat
- `POST /api/chat-sessions/` - Create chat session
- `GET /api/chat-sessions/` - List chat sessions
- `GET /api/chat-sessions/{id}/messages/` - Get messages
- `POST /api/query/` - Execute query

Full API documentation available at: http://localhost:8000/docs

## 🧪 Testing

```bash
# Backend tests
cd backend
pytest

# Frontend tests (if configured)
cd frontend
npm test
```

## 🐳 Docker Commands

```bash
# Start services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild containers
docker-compose up -d --build

# Remove volumes (clean slate)
docker-compose down -v
```

## 🔍 Monitoring (Optional)

For production deployment, consider adding:

- **Prometheus** - Metrics collection
- **Grafana** - Visualization dashboards
- **ELK Stack** - Log aggregation

See `backend/` for commented sections where monitoring can be integrated.

## 🚀 Deployment

### Production Deployment

1. **Update Environment Variables**
   - Use strong SECRET_KEY
   - Configure proper CORS_ORIGINS
   - Set up production database credentials

2. **Build Production Images**
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

3. **Set up Reverse Proxy**
   - Use Nginx or Traefik
   - Configure SSL certificates

### Kubernetes Deployment (Optional)

Kubernetes manifests are available in the `k8s/` directory (if implemented):

```bash
kubectl apply -f k8s/
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **React Flow** - Workflow visualization
- **FastAPI** - Modern Python web framework
- **ChromaDB** - Vector database
- **OpenAI** - GPT models
- **Google** - Gemini models

## 📧 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: [your-email@example.com]

## 🎯 Roadmap

- [ ] User authentication and authorization
- [ ] Advanced workflow templates
- [ ] Real-time collaboration
- [ ] Workflow versioning
- [ ] Analytics and monitoring
- [ ] Mobile app
- [ ] Plugin system for custom components

---

**Built with ❤️ using React, FastAPI, and AI**

