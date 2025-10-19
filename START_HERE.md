# 🚀 START HERE - AI Workflow Builder

## Welcome! 👋

You now have a **complete, production-ready No-Code/Low-Code AI Workflow Builder**!

---

## ⚡ Quick Start (3 Steps)

### Step 1: Configure API Keys

Edit the `.env` file and add your keys:

```env
OPENAI_API_KEY=YOUR_API_KEY_HERE

```

### Step 2: Start the Application

**Windows:**
```cmd
start.bat
```

**Linux/Mac:**
```bash
./start.sh
```

**Or manually:**
```bash
docker-compose up -d
```

### Step 3: Open Your Browser

- **Frontend**: http://localhost:3000
- **API Docs**: http://localhost:8000/docs

---

## 📚 Documentation

### For Quick Setup
👉 **QUICKSTART.md** - Get running in 5 minutes

### For Detailed Setup
👉 **SETUP_GUIDE.md** - Complete installation guide

### For Understanding the System
👉 **ARCHITECTURE.md** - System architecture & design

### For Visual Reference
👉 **VISUAL_GUIDE.md** - UI mockups and user flows

### For Contributing
👉 **CONTRIBUTING.md** - Development guidelines

### For Project Overview
👉 **PROJECT_SUMMARY.md** - Complete project status

### Main Documentation
👉 **README.md** - Comprehensive documentation

---

## 🎯 What You Can Do

### 1. Build Workflows
- Drag and drop components
- Connect them visually
- Configure each component
- Save and reuse workflows

### 2. Process Documents
- Upload PDF files
- Extract text automatically
- Generate embeddings
- Search semantically

### 3. Chat with AI
- Use OpenAI GPT-4/GPT-3.5
- Use Google Gemini
- Enable web search
- Get intelligent responses

### 4. Create Custom AI Pipelines
- User Query → Knowledge Base → LLM → Output
- User Query → LLM (with Web Search) → Output
- User Query → LLM → Output
- Any combination you need!

---

## 🏗️ Project Structure

```
aiplant/
├── backend/              # FastAPI backend
├── frontend/             # React frontend
├── docker-compose.yml    # Docker orchestration
├── .env                  # Your API keys (create this)
├── README.md             # Main docs
├── QUICKSTART.md         # Quick start
├── SETUP_GUIDE.md        # Detailed setup
├── ARCHITECTURE.md       # Architecture
├── VISUAL_GUIDE.md       # UI guide
├── CONTRIBUTING.md       # Dev guide
├── PROJECT_SUMMARY.md    # Project status
├── start.sh              # Start script (Linux/Mac)
└── start.bat             # Start script (Windows)
```

---

## ✅ What's Included

### Core Features ✓
- ✅ Visual workflow builder
- ✅ Drag-and-drop interface
- ✅ Document processing
- ✅ Vector database (ChromaDB)
- ✅ OpenAI integration
- ✅ Google Gemini integration
- ✅ Web search (Brave, SerpAPI)
- ✅ Chat interface
- ✅ Workflow persistence
- ✅ Chat history

### Tech Stack ✓
- ✅ React 18 + React Flow
- ✅ FastAPI
- ✅ PostgreSQL
- ✅ ChromaDB
- ✅ Docker + Docker Compose
- ✅ PyMuPDF
- ✅ OpenAI API
- ✅ Google Generative AI

### Documentation ✓
- ✅ README with setup instructions
- ✅ Quick start guide
- ✅ Detailed setup guide
- ✅ Architecture documentation
- ✅ Visual guide
- ✅ Contribution guidelines
- ✅ API documentation (auto-generated)

---

## 🎓 Tutorial: Your First Workflow

### 1. Build the Workflow

1. Open http://localhost:3000
2. Click **User Query** component (left sidebar)
3. Click **Knowledge Base** component
4. Click **LLM Engine** component
5. Click **Output** component

### 2. Connect Components

Drag from bottom dot to top dot:
- User Query → Knowledge Base
- Knowledge Base → LLM Engine
- LLM Engine → Output

### 3. Configure LLM Engine

1. Click on **LLM Engine** node
2. In right panel:
   - Provider: OpenAI
   - Model: GPT-4
   - Temperature: 0.7
   - System Prompt: "You are a helpful AI assistant"
   - ☑ Enable Web Search (optional)

### 4. Save Workflow

1. Enter name: "My First Workflow"
2. Click **Save Workflow**

### 5. Test It!

1. Click **Chat with Stack**
2. Upload a PDF (optional)
3. Type: "What is this document about?"
4. Press Enter
5. See the response!

---

## 🔧 Common Commands

### Docker Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Restart services
docker-compose restart

# Rebuild containers
docker-compose up -d --build

# Check status
docker-compose ps
```

### Development Commands

```bash
# Backend (without Docker)
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload

# Frontend (without Docker)
cd frontend
npm install
npm run dev
```

---

## 🐛 Troubleshooting

### Services won't start?
```bash
docker-compose logs
```

### Can't connect to database?
```bash
# Wait 30 seconds for PostgreSQL to initialize
docker-compose logs postgres
```

### Frontend not loading?
```bash
# Clear browser cache (Ctrl+Shift+R)
# Rebuild frontend
docker-compose up -d --build frontend
```

### API errors?
- Check your `.env` file has correct API keys
- Verify keys are valid
- Check API quotas

---

## 📊 What's Next?

### Immediate Next Steps
1. ✅ Start the application
2. ✅ Create your first workflow
3. ✅ Test with a document
4. ✅ Try different configurations

### Learn More
1. 📖 Read QUICKSTART.md
2. 🏗️ Explore ARCHITECTURE.md
3. 🎨 Check VISUAL_GUIDE.md
4. 🔧 Review SETUP_GUIDE.md

### Build Something Cool
1. Create a document Q&A system
2. Build a research assistant
3. Make a customer support bot
4. Design a content analyzer

---

## 🎉 Success Checklist

- [ ] Docker installed and running
- [ ] API keys added to `.env`
- [ ] Services started (`docker-compose up -d`)
- [ ] Frontend accessible (http://localhost:3000)
- [ ] Backend API working (http://localhost:8000)
- [ ] First workflow created
- [ ] Components connected
- [ ] Workflow saved
- [ ] Chat tested successfully

---

## 💡 Pro Tips

1. **Start Simple**: Begin with User Query → LLM Engine → Output
2. **Add Complexity**: Gradually add Knowledge Base and Web Search
3. **Experiment**: Try different models, temperatures, and prompts
4. **Optimize**: Adjust chunk sizes and top_k for better results
5. **Document**: Save workflows with clear names and descriptions

---

## 🆘 Need Help?

### Resources
- 📖 **README.md** - Complete documentation
- ⚡ **QUICKSTART.md** - Quick start guide
- 🛠️ **SETUP_GUIDE.md** - Detailed setup
- 🏗️ **ARCHITECTURE.md** - System design
- 🎨 **VISUAL_GUIDE.md** - UI guide
- 📊 **PROJECT_SUMMARY.md** - Project status

### Support
- Check existing documentation
- Review troubleshooting section
- Open GitHub issue
- Check API docs: http://localhost:8000/docs

---

## 🎯 Project Goals Achieved

✅ **No-Code Workflow Builder** - Visual drag-and-drop interface
✅ **Document Processing** - PDF upload, extraction, embeddings
✅ **AI Integration** - OpenAI GPT + Google Gemini
✅ **Vector Database** - ChromaDB for semantic search
✅ **Web Search** - Brave Search + SerpAPI
✅ **Chat Interface** - Interactive Q&A
✅ **Docker Deployment** - Complete containerization
✅ **Full Documentation** - Comprehensive guides

---

## 🚀 You're Ready!

Everything is set up and ready to go. Just:

1. **Add your API keys** to `.env`
2. **Run** `start.bat` (Windows) or `./start.sh` (Linux/Mac)
3. **Open** http://localhost:3000
4. **Build** your first workflow!

---

**Happy Building! 🎉**

*Built with ❤️ using React, FastAPI, and AI*

---

## 📞 Quick Links

- 🏠 **Home**: http://localhost:3000
- 📚 **API Docs**: http://localhost:8000/docs
- 🔧 **Health Check**: http://localhost:8000/health

---

**Last Updated**: 2024
**Status**: ✅ Production Ready

