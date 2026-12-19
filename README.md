# CineMind AI

CineMind AI analyzes a movie paragraph and returns structured movie details, a summary, themes, and key highlights.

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
