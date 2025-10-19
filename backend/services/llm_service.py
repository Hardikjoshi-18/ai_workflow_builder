import openai
import google.generativeai as genai
import requests
from typing import Optional, Dict, Any
from config import settings


class LLMService:
    def __init__(self):
        # Initialize OpenAI
        openai.api_key = settings.openai_api_key
        
        # Initialize Gemini if API key is provided
        if settings.gemini_api_key:
            genai.configure(api_key=settings.gemini_api_key)
            self.gemini_model = genai.GenerativeModel('gemini-pro')
        else:
            self.gemini_model = None
    
    async def generate_embeddings(
        self,
        texts: list[str],
        model: str = "text-embedding-3-small"
    ) -> list[list[float]]:
        """Generate embeddings using OpenAI"""
        try:
            response = openai.embeddings.create(
                input=texts,
                model=model
            )
            return [item.embedding for item in response.data]
        except Exception as e:
            raise Exception(f"Error generating embeddings: {str(e)}")
    
    async def query_openai(
        self,
        query: str,
        context: Optional[str] = None,
        system_prompt: Optional[str] = None,
        model: str = "gpt-4",
        temperature: float = 0.7,
        max_tokens: int = 2000
    ) -> Dict[str, Any]:
        """Query OpenAI GPT model"""
        try:
            # Build messages
            messages = []
            
            if system_prompt:
                messages.append({"role": "system", "content": system_prompt})
            
            # Add context if provided
            user_message = query
            if context:
                user_message = f"Context:\n{context}\n\nQuestion: {query}\n\nPlease answer based on the provided context."
            
            messages.append({"role": "user", "content": user_message})
            
            # Make API call
            response = openai.chat.completions.create(
                model=model,
                messages=messages,
                temperature=temperature,
                max_tokens=max_tokens
            )
            
            return {
                "response": response.choices[0].message.content,
                "model": model,
                "usage": {
                    "prompt_tokens": response.usage.prompt_tokens,
                    "completion_tokens": response.usage.completion_tokens,
                    "total_tokens": response.usage.total_tokens
                }
            }
            
        except Exception as e:
            raise Exception(f"Error querying OpenAI: {str(e)}")
    
    async def query_gemini(
        self,
        query: str,
        context: Optional[str] = None,
        system_prompt: Optional[str] = None,
        temperature: float = 0.7
    ) -> Dict[str, Any]:
        """Query Google Gemini model"""
        if not self.gemini_model:
            raise Exception("Gemini API key not configured")
        
        try:
            # Build prompt
            prompt_parts = []
            
            if system_prompt:
                prompt_parts.append(system_prompt)
            
            if context:
                prompt_parts.append(f"Context:\n{context}\n")
            
            prompt_parts.append(f"Question: {query}\n\nPlease answer based on the provided context.")
            
            # Make API call
            response = self.gemini_model.generate_content(
                "".join(prompt_parts),
                generation_config=genai.types.GenerationConfig(
                    temperature=temperature,
                    max_output_tokens=2000
                )
            )
            
            return {
                "response": response.text,
                "model": "gemini-pro",
                "usage": {
                    "prompt_tokens": response.usage_metadata.prompt_token_count if hasattr(response, 'usage_metadata') else 0,
                    "completion_tokens": response.usage_metadata.candidates_token_count if hasattr(response, 'usage_metadata') else 0,
                    "total_tokens": response.usage_metadata.total_token_count if hasattr(response, 'usage_metadata') else 0
                }
            }
            
        except Exception as e:
            raise Exception(f"Error querying Gemini: {str(e)}")
    
    async def web_search_brave(
        self,
        query: str,
        count: int = 5
    ) -> Dict[str, Any]:
        """Search the web using Brave Search API"""
        try:
            headers = {
                "Accept": "application/json",
                "Accept-Encoding": "gzip",
                "X-Subscription-Token": settings.brave_api_key
            }
            
            params = {
                "q": query,
                "count": count,
                "search_lang": "en",
                "country": "US",
                "safesearch": "moderate"
            }
            
            response = requests.get(
                "https://api.search.brave.com/res/v1/web/search",
                headers=headers,
                params=params,
                timeout=10
            )
            
            if response.status_code != 200:
                raise Exception(f"Brave API error: {response.status_code}")
            
            data = response.json()
            
            # Extract web results
            web_results = []
            if 'web' in data and 'results' in data['web']:
                for result in data['web']['results'][:count]:
                    web_results.append({
                        "title": result.get('title', ''),
                        "url": result.get('url', ''),
                        "description": result.get('description', '')
                    })
            
            return {
                "query": query,
                "results": web_results,
                "count": len(web_results)
            }
            
        except Exception as e:
            raise Exception(f"Error with Brave search: {str(e)}")
    
    async def web_search_serpapi(
        self,
        query: str,
        count: int = 5
    ) -> Dict[str, Any]:
        """Search the web using SerpAPI"""
        if not settings.serpapi_key:
            raise Exception("SerpAPI key not configured")
        
        try:
            params = {
                "q": query,
                "api_key": settings.serpapi_key,
                "engine": "google",
                "num": count
            }
            
            response = requests.get(
                "https://serpapi.com/search",
                params=params,
                timeout=10
            )
            
            if response.status_code != 200:
                raise Exception(f"SerpAPI error: {response.status_code}")
            
            data = response.json()
            
            # Extract organic results
            web_results = []
            if 'organic_results' in data:
                for result in data['organic_results'][:count]:
                    web_results.append({
                        "title": result.get('title', ''),
                        "url": result.get('link', ''),
                        "description": result.get('snippet', '')
                    })
            
            return {
                "query": query,
                "results": web_results,
                "count": len(web_results)
            }
            
        except Exception as e:
            raise Exception(f"Error with SerpAPI search: {str(e)}")


# Global instance
llm_service = LLMService()


