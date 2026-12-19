from dotenv import load_dotenv
from pydantic import BaseModel
from typing import List, Optional
from langchain_core.output_parsers import PydanticOutputParser
from langchain_core.prompts import ChatPromptTemplate
load_dotenv()

from langchain.chat_models import init_chat_model

model=init_chat_model("openai/gpt-oss-120b", model_provider="groq")

class Movie(BaseModel):
    movie_title: str
    release_year: Optional[int]
    genre: str
    director: str
    main_cast: List[str]
    main_characters: List[str]
    rating: Optional[float]
    main_plot: str
    themes_and_messages: List[str]
    movie_language: str
    movie_summary: str
    key_highlights: List[str]

parser = PydanticOutputParser(pydantic_object=Movie)

prompt = ChatPromptTemplate.from_messages([
    ("system", """You are an expert Movie Information Extraction and Summarization Assistant.
    {format_instructions}"""),
    ("user", """Analyze the following movie paragraph and extract all important information. 

{movie_paragraph}""")
])

para=input("Enter the movie paragraph: ")

final_prompt=prompt.invoke(
    {"movie_paragraph": para,
     "format_instructions": parser.get_format_instructions()}
)
response=model.invoke(final_prompt)

parsed_response = parser.parse(response.content)
print(parsed_response.model_dump_json(indent=2))