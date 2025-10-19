# 🚀 Quick Start Guide

Get up and running with AI Workflow Builder in 5 minutes!

## Prerequisites

- Docker Desktop installed and running
- OpenAI API key
- Brave Search API key

## Step 1: Get Your API Keys

### OpenAI API Key
1. Visit https://platform.openai.com/api-keys
2. Sign up or log in
3. Create a new API key
4. Copy the key (starts with `sk-`)

### Brave Search API Key
1. Visit https://brave.com/search/api/
2. Sign up for free tier
3. Get your API key
4. Copy the key

## Step 2: Configure Environment

Create a `.env` file in the project root:

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` and add your keys:

```env
OPENAI_API_KEY=sk-proj-your-key-here
BRAVE_API_KEY=your-brave-key-here
```

## Step 3: Start the Application

```bash
docker-compose up -d
```

Wait for all services to start (about 30 seconds).

## Step 4: Access the Application

Open your browser:
- **Frontend**: http://localhost:3000
- **API Docs**: http://localhost:8000/docs

## Step 5: Create Your First Workflow

### 5.1 Build the Workflow

1. Click on **User Query** component (left sidebar)
2. Click on **Knowledge Base** component
3. Click on **LLM Engine** component
4. Click on **Output** component

### 5.2 Connect Components

1. Drag from the bottom dot of **User Query** to the top of **Knowledge Base**
2. Drag from **Knowledge Base** to **LLM Engine**
3. Drag from **LLM Engine** to **Output**

### 5.3 Configure LLM Engine

1. Click on the **LLM Engine** node
2. In the right panel:
   - Select **OpenAI** as provider
   - Choose **GPT-4** model
   - Set temperature to **0.7**
   - Enable **Web Search** (optional)

### 5.4 Save Workflow

1. Enter workflow name: "My First Workflow"
2. Click **Save Workflow**

## Step 6: Test Your Workflow

### 6.1 Upload a Document (Optional)

1. Click **Saved Workflows**
2. Select your workflow
3. In the chat sidebar, click upload icon
4. Upload a PDF file
5. Wait for processing

### 6.2 Ask a Question

1. Type: "What is this document about?"
2. Press Enter
3. See the response!

## Example Queries

Try these queries:

```
What is the main topic of the uploaded document?
Summarize the key points.
What are the important dates mentioned?
```

## Troubleshooting

### Services won't start
```bash
# Check logs
docker-compose logs

# Restart services
docker-compose restart
```

### Can't connect to database
```bash
# Wait a bit longer for PostgreSQL to initialize
docker-compose logs postgres
```

### API errors
- Check your API keys in `.env`
- Verify keys are valid
- Check API quotas

### Frontend not loading
```bash
# Rebuild frontend
docker-compose up -d --build frontend
```

## Next Steps

1. **Explore Components**: Try different configurations
2. **Upload More Documents**: Build a knowledge base
3. **Experiment with Prompts**: Customize system prompts
4. **Try Different Models**: Test GPT-3.5 vs GPT-4
5. **Enable Web Search**: Get real-time information

## Common Workflows

### Document Q&A
```
User Query → Knowledge Base → LLM Engine → Output
```

### Web Research
```
User Query → LLM Engine (with Web Search) → Output
```

### Simple Chat
```
User Query → LLM Engine → Output
```

## Need Help?

- Check the full [README.md](README.md)
- Visit API docs: http://localhost:8000/docs
- Review component configurations in the UI

---

**Happy Building! 🎉**

