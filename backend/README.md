# LogAnalyzer Backend

Professional log analysis API powered by AI.

## Project Structure

The project follows a modular architecture:

- `src/loganalyzer/api/`: FastAPI routes and endpoint definitions.
- `src/loganalyzer/core/`: Configuration management using Pydantic Settings.
- `src/loganalyzer/models/`: Pydantic schemas for request/response validation.
- `src/loganalyzer/services/`: Business logic, including the AI Agent.
- `src/loganalyzer/utils/`: Helper utilities and text processing.
- `src/loganalyzer/prompts/`: LLM prompt templates.

## Setup

1.  **Environment Variables**:
    Create a `.env` file in the root directory:
    ```env
    GROQ_API_KEY=your_api_key_here
    DEFAULT_MODEL=llama-3.3-70b-versatile
    ```

2.  **Install Dependencies**:
    Using `uv`:
    ```bash
    uv sync
    ```

## Running the Application

Start the FastAPI server:
```bash
python main.py
```
The API will be available at `http://localhost:8000`.

## API Endpoints

-   `GET /api/v1/health`: Check the API status.
-   `POST /api/v1/analyse`: Analyze application logs.
    -   **Request**: `multipart/form-data`
    -   **Field**: `file` (Upload your `.txt` or `.log` file)
    -   **Response**: `{"analysis": "...", "status": "success"}`

## Documentation

Once the server is running, visit:
-   Swagger UI: `http://localhost:8000/docs`
-   ReDoc: `http://localhost:8000/redoc`
