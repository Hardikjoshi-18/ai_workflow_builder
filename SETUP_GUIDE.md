# 🛠️ Detailed Setup Guide

Complete setup instructions for AI Workflow Builder.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation Methods](#installation-methods)
3. [Configuration](#configuration)
4. [Verification](#verification)
5. [Troubleshooting](#troubleshooting)

## Prerequisites

### System Requirements

#### Minimum Requirements
- **OS**: Windows 10/11, macOS 10.15+, or Linux (Ubuntu 20.04+)
- **RAM**: 4 GB
- **Storage**: 10 GB free space
- **CPU**: 2 cores

#### Recommended Requirements
- **RAM**: 8 GB
- **Storage**: 20 GB free space
- **CPU**: 4+ cores

### Required Software

#### Docker (Required)
**Windows/macOS:**
1. Download Docker Desktop: https://www.docker.com/products/docker-desktop
2. Install and restart computer
3. Start Docker Desktop
4. Verify: `docker --version`

**Linux:**
```bash
# Ubuntu/Debian
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# Log out and back in, then verify
docker --version
```

#### Git (Optional but Recommended)
```bash
# Check if installed
git --version

# Install if needed
# Windows: https://git-scm.com/download/win
# macOS: xcode-select --install
# Linux: sudo apt-get install git
```

### Required API Keys

#### 1. OpenAI API Key (Required)
1. Visit https://platform.openai.com/
2. Sign up or log in
3. Navigate to API Keys: https://platform.openai.com/api-keys
4. Click "Create new secret key"
5. Name it (e.g., "Workflow Builder")
6. Copy the key (starts with `sk-`)
7. **Important**: Save it immediately, you won't see it again

**Pricing**: Pay-as-you-go
- GPT-4: ~$0.03 per 1K input tokens
- GPT-3.5 Turbo: ~$0.0005 per 1K input tokens
- Embeddings: ~$0.0001 per 1K tokens

#### 2. Brave Search API Key (Required)
1. Visit https://brave.com/search/api/
2. Sign up for free account
3. Go to API Keys section
4. Create new API key
5. Copy the key

**Pricing**: 
- Free tier: 2,000 queries/month
- Paid: $3 per 1,000 queries

#### 3. Google Gemini API Key (Optional)
1. Visit https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Create API key
4. Copy the key

**Pricing**: Free tier available

#### 4. SerpAPI Key (Optional)
1. Visit https://serpapi.com/
2. Sign up for free account
3. Get API key from dashboard
4. Copy the key

**Pricing**:
- Free tier: 100 searches/month
- Paid: $50/month for 5,000 searches

## Installation Methods

### Method 1: Docker Compose (Recommended)

#### Step 1: Clone Repository
```bash
git clone <repository-url>
cd aiplant
```

Or download and extract ZIP file.

#### Step 2: Create Environment File
```bash
# Copy example file
cp .env.example .env

# Edit the file
# Windows: notepad .env
# macOS/Linux: nano .env
```

Add your API keys:
```env
OPENAI_API_KEY=sk-proj-your-actual-key-here
BRAVE_API_KEY=your-brave-key-here
GEMINI_API_KEY=your-gemini-key-here  # Optional
SERPAPI_KEY=your-serpapi-key-here    # Optional
```

#### Step 3: Start Services
```bash
# Start all services
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

#### Step 4: Wait for Services
Wait 30-60 seconds for all services to initialize:
```bash
# Check backend
curl http://localhost:8000/health

# Check frontend (in browser)
# http://localhost:3000
```

### Method 2: Manual Installation (Development)

#### Backend Setup

**1. Install Python 3.11+**
```bash
# Check version
python --version

# Install if needed
# Windows: https://www.python.org/downloads/
# macOS: brew install python@3.11
# Linux: sudo apt-get install python3.11
```

**2. Create Virtual Environment**
```bash
cd backend
python -m venv venv

# Activate
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
```

**3. Install Dependencies**
```bash
pip install -r requirements.txt
```

**4. Configure Environment**
```bash
# Create .env file
cp .env.example .env
# Edit .env with your API keys
```

**5. Start PostgreSQL**
```bash
# Using Docker
docker run -d \
  --name postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=workflow_db \
  -p 5432:5432 \
  postgres:15-alpine

# Or install locally and configure
```

**6. Initialize Database**
```bash
python -c "from database import engine; from models import Base; Base.metadata.create_all(bind=engine)"
```

**7. Start Server**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend Setup

**1. Install Node.js 18+**
```bash
# Check version
node --version

# Install if needed
# https://nodejs.org/
```

**2. Install Dependencies**
```bash
cd frontend
npm install
```

**3. Start Development Server**
```bash
npm run dev
```

## Configuration

### Environment Variables

#### Required Variables
```env
OPENAI_API_KEY=sk-proj-...          # OpenAI API key
BRAVE_API_KEY=...                   # Brave Search API key
```

#### Optional Variables
```env
GEMINI_API_KEY=...                  # Google Gemini API key
SERPAPI_KEY=...                     # SerpAPI key
```

#### Database Configuration
```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/workflow_db
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=workflow_db
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
```

#### Application Configuration
```env
SECRET_KEY=your-secret-key-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
CHROMA_PERSIST_DIRECTORY=./chroma_db
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

### Docker Configuration

#### Port Mappings
- **Frontend**: 3000
- **Backend**: 8000
- **PostgreSQL**: 5432

#### Volume Mounts
- `postgres_data`: Database persistence
- `backend_uploads`: Uploaded documents
- `backend_chroma`: Vector database

## Verification

### 1. Check Docker Containers
```bash
docker-compose ps
```

Expected output:
```
NAME                      STATUS              PORTS
aiworkflow_backend        Up 30 seconds       0.0.0.0:8000->8000/tcp
aiworkflow_frontend       Up 30 seconds       0.0.0.0:3000->3000/tcp
aiworkflow_postgres       Up 30 seconds       0.0.0.0:5432->5432/tcp
```

### 2. Check Backend API
```bash
# Health check
curl http://localhost:8000/health

# Expected: {"status":"healthy","timestamp":"..."}
```

### 3. Check API Documentation
Open in browser: http://localhost:8000/docs

### 4. Check Frontend
Open in browser: http://localhost:3000

### 5. Test Workflow Creation
1. Open http://localhost:3000
2. Click "User Query" component
3. Click "Knowledge Base" component
4. Click "LLM Engine" component
5. Click "Output" component
6. Connect components (drag between them)
7. Enter workflow name
8. Click "Save Workflow"

### 6. Test Chat
1. Click "Chat with Stack"
2. Upload a PDF (optional)
3. Type a question
4. Press Enter
5. Verify response appears

## Troubleshooting

### Issue: Docker containers won't start

**Solution 1: Check Docker is running**
```bash
docker info
```

**Solution 2: Check ports are available**
```bash
# Windows
netstat -ano | findstr :8000
netstat -ano | findstr :3000
netstat -ano | findstr :5432

# macOS/Linux
lsof -i :8000
lsof -i :3000
lsof -i :5432
```

**Solution 3: Stop conflicting services**
```bash
# Stop any services using these ports
# Then restart Docker containers
docker-compose down
docker-compose up -d
```

### Issue: Backend API errors

**Solution 1: Check API keys**
```bash
# Verify .env file exists and has correct keys
cat .env
```

**Solution 2: Check backend logs**
```bash
docker-compose logs backend
```

**Solution 3: Test API keys manually**
```bash
# Test OpenAI
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer YOUR_OPENAI_KEY"

# Test Brave
curl "https://api.search.brave.com/res/v1/web/search?q=test" \
  -H "X-Subscription-Token: YOUR_BRAVE_KEY"
```

### Issue: Database connection errors

**Solution 1: Wait for PostgreSQL**
```bash
# PostgreSQL takes 10-30 seconds to initialize
docker-compose logs postgres
# Wait for: "database system is ready to accept connections"
```

**Solution 2: Reset database**
```bash
docker-compose down -v
docker-compose up -d
```

### Issue: Frontend not loading

**Solution 1: Clear browser cache**
- Hard refresh: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (macOS)

**Solution 2: Check frontend logs**
```bash
docker-compose logs frontend
```

**Solution 3: Rebuild frontend**
```bash
docker-compose up -d --build frontend
```

### Issue: Document upload fails

**Solution 1: Check file size**
- Maximum file size: 10 MB
- Use smaller PDFs for testing

**Solution 2: Check file format**
- Only PDF files are supported
- Convert other formats to PDF first

**Solution 3: Check backend storage**
```bash
# Verify uploads directory exists
docker-compose exec backend ls -la /app/uploads
```

### Issue: "No module named 'X'" errors

**Solution: Reinstall dependencies**
```bash
# Backend
docker-compose exec backend pip install -r requirements.txt

# Frontend
docker-compose exec frontend npm install
```

### Issue: Out of memory

**Solution: Increase Docker resources**
1. Open Docker Desktop
2. Go to Settings → Resources
3. Increase Memory to 4-8 GB
4. Apply & Restart

### Issue: Slow performance

**Solution 1: Check resources**
```bash
docker stats
```

**Solution 2: Optimize workflow**
- Reduce chunk size
- Lower top_k value
- Use GPT-3.5 instead of GPT-4

**Solution 3: Enable caching**
- Add Redis for session caching
- Cache embeddings

## Getting Help

### Resources
- **Full Documentation**: See README.md
- **API Docs**: http://localhost:8000/docs
- **Quick Start**: See QUICKSTART.md

### Common Issues
- Check logs: `docker-compose logs`
- Verify environment: `docker-compose config`
- Test connectivity: `docker-compose exec backend curl http://localhost:8000/health`

### Support
- Open an issue on GitHub
- Check existing issues
- Review documentation

---

**Setup Complete! 🎉**

If you've followed all steps and still have issues, please open an issue with:
- Your OS and version
- Docker version
- Error messages
- Logs from `docker-compose logs`


