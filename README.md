# CineMind AI

CineMind AI analyzes a movie paragraph and returns structured movie details, a summary, themes, and key highlights.

## Live demo

[Open CineMind AI](https://cinemind-ai-dfsa.onrender.com)

## Features

- Extracts the movie title, release year, genre, director, cast, characters, rating, and language.
- Summarizes the main plot and movie story.
- Identifies themes and messages, and lists key highlights.
- Displays the structured analysis in a responsive web interface.

## How it works

1. Enter a movie paragraph in the CineMind AI web page.
2. The browser sends it to the FastAPI `/analyze` endpoint.
3. The backend runs `structured.py`, which sends the paragraph to the Groq-hosted GPT-OSS model through LangChain.
4. `PydanticOutputParser` validates the model response against the movie schema.
5. The backend returns the structured result, and the page displays the movie details, summary, themes, and highlights.

## Tech stack

- **Frontend:** HTML, CSS, and JavaScript
- **Backend:** Python, FastAPI, and Uvicorn
- **Structured data:** Pydantic and LangChain's `PydanticOutputParser`
- **LLM provider/model:** Groq, `openai/gpt-oss-120b`
- **Configuration:** `python-dotenv` for loading the API key

## Setup

From the project directory, create and activate a virtual environment, then install the dependencies:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Copy `.env.example` to `.env` and add your Groq API key:

```text
GROQ_API_KEY=your_groq_api_key
```

## Run

Start the web app from the project directory:

```powershell
python -m uvicorn web:app --reload
```

Open the local URL printed by Uvicorn in your browser.

## Deploy on Render

1. In the Render Dashboard, create a new Blueprint and select the `CineMind-AI` GitHub repository.
2. Render reads `render.yaml` and creates the web service.
3. Enter your `GROQ_API_KEY` when prompted for the unsynced secret.
4. Deploy the service and open the `onrender.com` URL shown in the dashboard.

The Blueprint uses Render's free web-service plan. Free services can spin down when idle, so the first request after inactivity may take longer.
