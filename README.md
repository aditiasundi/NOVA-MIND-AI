# NovaMind AI

**NovaMind AI** is a polished full-stack chatbot application built for students. It combines a React + Tailwind frontend, an Express backend, a Python FastAPI AI service, and MongoDB for storage.

## Project Overview

NovaMind AI is designed to showcase modern full-stack development skills with a student-focused AI assistant. The app includes secure authentication, chat history, bookmarks, custom AI study modes, and a premium-looking responsive UI.

## Features

- Secure login and signup with JWT authentication
- User dashboard with study modes and summary cards
- Chat interface with markdown rendering and code snippets
- Search conversations, pin chats, delete history, export PDF
- Profile management and theme settings
- Backend validation, rate limiting, and secure headers
- AI service powered by Gemini API or fallback generation
- Mobile responsive, animated, and modern glassmorphism design

## Technologies Used

- Frontend: React, Vite, Tailwind CSS, Framer Motion, React Router, Axios
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcrypt
- AI Service: Python, FastAPI, Gemini API, prompt templates
- Deployment: Vercel, Render, Railway, MongoDB Atlas

## Folder Structure

- `frontend/` — React application, pages, components, styling
- `backend/` — Express API, authentication, database models, routes
- `ai-service/` — FastAPI AI orchestration service
- `docs/` — architecture and documentation

## Setup Instructions

### 1. Configure environment variables

Use `.env.example` files in each folder and fill in your secrets.

### 2. Install dependencies

From the root folder:

```bash
cd frontend
npm install

cd ../backend
npm install

cd ../ai-service
pip install -r requirements.txt
```

### 3. Run locally

```bash
# Start backend
cd backend
npm run dev

# Start AI service
cd ../ai-service
uvicorn main:app --reload --port 8001

# Start frontend
cd ../frontend
npm run dev
```

### 4. Deployment

#### Frontend (Vercel)

1. Connect your GitHub repository to Vercel.
2. Set the project root to `frontend/`.
3. Configure the build command:

```bash
npm run build
```

4. Set the output directory to:

```bash
dist
```

5. Add environment variables in Vercel:

- `VITE_API_BASE_URL` → production backend URL

6. Deploy.

#### Backend and AI services

- Deploy `backend/` to Render or a similar Node.js host.
- Deploy `ai-service/` to Railway, Render, or any Python host.
- Use MongoDB Atlas and set `MONGO_URI`, `JWT_SECRET`, and `AI_SERVICE_URL` in the backend environment.

## API Documentation

- `POST /auth/register` — Register a new user
- `POST /auth/login` — Authenticate and receive JWT
- `GET /auth/profile` — Fetch current user profile
- `POST /chat` — Submit messages and receive AI response
- `GET /chat/history` — List user conversation history
- `DELETE /chat/:id` — Delete a conversation
- `POST /bookmark` — Save a chat message as bookmark
- `GET /bookmarks` — Retrieve saved bookmarks
- `POST /logout` — End session client-side

## Future Improvements

- Voice input and text-to-speech support
- Multi-language support
- PWA installation and offline caching
- File upload and document summarization
- Gemini 2 or custom model integration

## Screenshots

Add screenshot files after deployment or design refinement.
