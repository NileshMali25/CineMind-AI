import json
import os
import subprocess
import sys
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

app = FastAPI()


class AnalysisRequest(BaseModel):
    movie_paragraph: str


@app.post("/analyze")
def analyze(request: AnalysisRequest) -> dict[str, object]:
    if not request.movie_paragraph.strip():
        raise HTTPException(status_code=422, detail="Enter a movie paragraph.")

    structured_path = Path(__file__).with_name("structured.py")
    environment = os.environ.copy()
    environment["PYTHONIOENCODING"] = "utf-8"
    try:
        result = subprocess.run(
            [sys.executable, str(structured_path)],
            input=request.movie_paragraph,
            capture_output=True,
            text=True,
            encoding="utf-8",
            env=environment,
            timeout=180,
            check=False,
        )
    except subprocess.TimeoutExpired as error:
        raise HTTPException(
            status_code=504,
            detail="Movie analysis timed out. Please try again.",
        ) from error

    if result.returncode != 0:
        raise HTTPException(
            status_code=502,
            detail="Movie analysis failed. Check the server output for details.",
        )

    output = result.stdout.strip()
    input_prompt = "Enter the movie paragraph: "
    if output.startswith(input_prompt):
        output = output[len(input_prompt) :].lstrip()

    if not output:
        raise HTTPException(
            status_code=502,
            detail="The model returned an empty analysis. Please try again.",
        )

    try:
        analysis = json.loads(output)
    except json.JSONDecodeError as error:
        raise HTTPException(
            status_code=502,
            detail="The model returned invalid structured output. Please try again.",
        ) from error

    if not isinstance(analysis, dict):
        raise HTTPException(
            status_code=502,
            detail="The model returned an unexpected analysis format.",
        )

    return {"result": analysis}


app.mount(
    "/",
    StaticFiles(directory=Path(__file__).parent / "static", html=True),
    name="frontend",
)
