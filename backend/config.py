from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    # OpenAI Configuration
    openai_api_key: str
    
    # Gemini Configuration
    gemini_api_key: str = ""
    
    # Brave Search Configuration
    brave_api_key: str
    
    # SerpAPI Configuration
    serpapi_key: str = ""
    
    # Database Configuration
    database_url: str
    database_host: str
    database_port: int
    database_name: str
    database_user: str
    database_password: str
    
    # Application Configuration
    secret_key: str
    algorithm: str
    access_token_expire_minutes: int
    
    # ChromaDB Configuration
    chroma_persist_directory: str
    
    # CORS Configuration
    cors_origins: str
    
    @property
    def cors_origins_list(self) -> List[str]:
        return [origin.strip() for origin in self.cors_origins.split(",")]
    
    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings()


