from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_env: str = "dev"
    greeting: str = "Добро пожаловать в гостевую книгу!"
    database_url: str
    db_connect_timeout: int = 2


settings = Settings()
