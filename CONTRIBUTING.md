# Contributing to AI Workflow Builder

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to the project.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Pull Request Process](#pull-request-process)

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive environment for all contributors.

### Expected Behavior

- Be respectful and inclusive
- Accept constructive criticism gracefully
- Focus on what is best for the community
- Show empathy towards other community members

## Getting Started

### Prerequisites

- Docker and Docker Compose
- Git
- A code editor (VS Code recommended)
- API keys (OpenAI, Brave Search)

### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/aiplant.git
   cd aiplant
   ```
3. Add upstream remote:
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/aiplant.git
   ```

## Development Setup

### 1. Environment Setup

```bash
# Copy environment file
cp .env.example .env

# Add your API keys to .env
```

### 2. Start Development Environment

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f
```

### 3. Verify Installation

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

## How to Contribute

### Reporting Bugs

Before creating a bug report:
1. Check existing issues
2. Check if the bug has been fixed in latest version

When creating a bug report, include:
- Clear title and description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Environment details (OS, Docker version, etc.)
- Error messages and logs

### Suggesting Enhancements

Enhancement suggestions should include:
- Clear description of the enhancement
- Motivation for the enhancement
- Proposed solution (if you have one)
- Examples or mockups (if applicable)

### Pull Requests

1. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Follow coding standards
   - Add tests if applicable
   - Update documentation

3. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

4. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create a Pull Request**
   - Use clear title and description
   - Reference related issues
   - Add screenshots for UI changes

## Coding Standards

### Python (Backend)

#### Style Guide
- Follow PEP 8
- Use type hints
- Maximum line length: 88 characters (Black formatter)

#### Code Formatting
```bash
# Install formatter
pip install black isort

# Format code
black backend/
isort backend/
```

#### Example
```python
from typing import Optional, List
from sqlalchemy.orm import Session

async def process_document(
    file_path: str,
    workflow_id: int,
    db: Session
) -> Optional[Document]:
    """Process a document and return the document object.
    
    Args:
        file_path: Path to the document file
        workflow_id: ID of the workflow
        db: Database session
        
    Returns:
        Document object or None if processing fails
    """
    try:
        # Implementation
        pass
    except Exception as e:
        logger.error(f"Error processing document: {e}")
        return None
```

### JavaScript/React (Frontend)

#### Style Guide
- Use ES6+ features
- Prefer functional components
- Use hooks for state management
- Follow React best practices

#### Code Formatting
```bash
# Install formatter
npm install --save-dev prettier

# Format code
npx prettier --write "src/**/*.{js,jsx,css}"
```

#### Example
```javascript
import { useState, useEffect } from 'react'
import { workflowAPI } from '../api/workflows'

const WorkflowList = ({ onSelect }) => {
  const [workflows, setWorkflows] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadWorkflows()
  }, [])

  const loadWorkflows = async () => {
    try {
      const data = await workflowAPI.getAll()
      setWorkflows(data)
    } catch (error) {
      console.error('Failed to load workflows:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="workflow-list">
      {/* Component JSX */}
    </div>
  )
}

export default WorkflowList
```

### CSS

#### Guidelines
- Use CSS modules or styled-components
- Follow BEM naming convention
- Use CSS variables for theming
- Keep styles co-located with components

#### Example
```css
.workflow-builder {
  display: flex;
  height: 100%;
  background: var(--bg-color);
}

.workflow-builder__header {
  padding: 1rem;
  border-bottom: 1px solid var(--border-color);
}

.workflow-builder__header--active {
  background: var(--primary-color);
}
```

## Testing

### Backend Tests

```bash
# Install test dependencies
pip install pytest pytest-asyncio

# Run tests
pytest backend/tests/

# Run with coverage
pytest --cov=backend backend/tests/
```

### Frontend Tests

```bash
# Install test dependencies
npm install --save-dev @testing-library/react @testing-library/jest-dom

# Run tests
npm test

# Run with coverage
npm test -- --coverage
```

### Integration Tests

```bash
# Test API endpoints
curl http://localhost:8000/api/workflows/

# Test workflow execution
curl -X POST http://localhost:8000/api/query/ \
  -H "Content-Type: application/json" \
  -d '{"query": "test", "workflow_id": 1}'
```

## Pull Request Process

### Before Submitting

1. **Update your branch**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run tests**
   ```bash
   # Backend
   pytest backend/tests/
   
   # Frontend
   npm test
   ```

3. **Check formatting**
   ```bash
   # Backend
   black backend/
   isort backend/
   
   # Frontend
   npx prettier --check "src/**/*.{js,jsx,css}"
   ```

4. **Update documentation**
   - Update README if needed
   - Add/update code comments
   - Update API docs

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests pass locally
- [ ] Added tests for new features
- [ ] Updated documentation

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests added/updated
```

### Review Process

1. Maintainers will review your PR
2. Address any feedback
3. Once approved, maintainers will merge

## Project Structure

```
aiplant/
├── backend/
│   ├── main.py              # FastAPI app
│   ├── config.py            # Configuration
│   ├── database.py          # Database setup
│   ├── models.py            # SQLAlchemy models
│   ├── schemas.py           # Pydantic schemas
│   ├── services/            # Business logic
│   ├── tests/               # Tests
│   └── requirements.txt     # Dependencies
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── api/             # API client
│   │   ├── App.jsx          # Main app
│   │   └── main.jsx         # Entry point
│   ├── tests/               # Tests
│   └── package.json         # Dependencies
├── docker-compose.yml       # Docker config
├── README.md                # Main documentation
└── docs/                    # Additional docs
```

## Areas for Contribution

### High Priority
- [ ] User authentication and authorization
- [ ] Error handling improvements
- [ ] Performance optimization
- [ ] Test coverage
- [ ] Documentation

### Medium Priority
- [ ] Additional LLM providers
- [ ] More file format support
- [ ] Workflow templates
- [ ] Export/import workflows
- [ ] Analytics dashboard

### Low Priority
- [ ] UI/UX improvements
- [ ] Accessibility features
- [ ] Internationalization
- [ ] Mobile responsiveness
- [ ] Dark mode

## Questions?

- Open an issue for bug reports
- Start a discussion for questions
- Check existing documentation
- Contact maintainers

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in the project

---

Thank you for contributing! 🎉


