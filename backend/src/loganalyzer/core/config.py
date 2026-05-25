from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import Field
from dotenv import load_dotenv

load_dotenv()

class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env", 
        env_file_encoding="utf-8", 
        extra="ignore"
    )

    groq_api_key: str | None = Field(default=None, validation_alias="GROQ_API_KEY")
    default_model: str = Field(
        "llama-3.3-70b-versatile", validation_alias="DEFAULT_MODEL"
    )

    @property
    def api_key(self) -> str:
        if not self.groq_api_key:
            raise ValueError(
                "GROQ_API_KEY is not set. Please set it in your environment "
                "or create a '.env' file containing: GROQ_API_KEY=your_key_here"
            )
        return self.groq_api_key

settings = Settings()
