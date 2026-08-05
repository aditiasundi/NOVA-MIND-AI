import os
import requests
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title='NovaMind AI Service')

class GenerateRequest(BaseModel):
    prompt: str
    mode: str
    userId: str

class GenerateResponse(BaseModel):
    answer: str

@app.post('/generate', response_model=GenerateResponse)
def generate_text(request: GenerateRequest):
    prompt = request.prompt.strip()
    if not prompt:
        raise HTTPException(status_code=400, detail='Prompt cannot be empty')

    if os.getenv('USE_GEMINI', 'false').lower() == 'true':
        answer = call_gemini(prompt)
    else:
        answer = fallback_generate(prompt)

    return {'answer': answer}


def call_gemini(prompt: str) -> str:
    api_key = os.getenv('GEMINI_API_KEY')
    if not api_key:
        return fallback_generate(prompt)

    endpoint = 'https://api.generativeai.google/v1beta2/models/text-bison-001:generate'
    headers = {
        'Content-Type': 'application/json',
        'Authorization': f'Bearer {api_key}',
    }
    data = {
        'prompt': {
            'text': prompt,
        },
        'temperature': 0.7,
        'maxOutputTokens': 500,
    }
    try:
        response = requests.post(endpoint, json=data, headers=headers, timeout=20)
        response.raise_for_status()
        answer = response.json().get('candidates', [{}])[0].get('content', '').strip()
        return answer or fallback_generate(prompt)
    except requests.RequestException:
        return fallback_generate(prompt)


def fallback_generate(prompt: str) -> str:
    return (
        'NovaMind AI says:\n'
        'I am here to help you study effectively! For your question, try breaking the topic down into smaller steps, reviewing examples, and practicing with relevant exercises. '
        'If you need a concrete answer, feel free to ask me to explain a specific concept or debug a code snippet.'
    )
