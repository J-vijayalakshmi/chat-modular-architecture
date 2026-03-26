
# Chat Modular Architecture

This project is a modular chat system designed to demonstrate clear separation between the user interface (UI), backend API, and AI logic. It is intended as a starting point for building scalable, maintainable chat applications, and is easy to extend or adapt for real-world use.

## What is this project?

This repository contains a simple chat system with three main parts:

- **Frontend**: A React + TypeScript web app for users to log in, send messages, and view chat history.
- **Backend**: A Node.js + TypeScript API server that handles authentication, message storage, and exposes REST endpoints.
- **AI Adapter Layer**: A pluggable interface for AI features (like suggestions or moderation), with a mock implementation included.

The architecture is designed to keep these parts independent, so you can swap or upgrade any layer without major changes to the others.

## Features

- Minimal chat UI (login, message input, message list)
- Basic user authentication (mocked for demo)
- REST API for login, sending messages, and fetching message history
- JWT-based session management
- Pluggable AI adapter interface (with a mock AI suggestion endpoint)
- Docker and Docker Compose support for easy local development
- Basic unit tests for API and UI components

## Project Structure

```
/frontend      # React app (UI)
/backend       # Node.js API server
/ai-adapters   # AI adapter interface and mock implementation
```

## Prerequisites

- Node.js (v18 or newer recommended)
- npm (comes with Node.js)
- Docker (optional, for containerized setup)

## Getting Started

### 1. Clone the repository

```
git clone https://github.com/J-vijayalakshmi/chat-modular-architecture.git
cd chat-modular-architecture
```

### 2. Install dependencies

Install dependencies for each part:

```
cd frontend && npm install
cd ../backend && npm install
cd ../ai-adapters && npm install
```

### 3. Run the app locally

#### Start the backend API server

```
cd backend
npm run start
```

#### Start the frontend React app

Open a new terminal:

```
cd frontend
npm run start
```

- The backend runs on http://localhost:4000
- The frontend runs on http://localhost:5173

### 4. Using Docker (optional)

If you prefer Docker, you can start both frontend and backend with:

```
docker-compose up --build
```

## Usage

- Open http://localhost:5173 in your browser.
- Log in with username: `user` and password: `pass` (mocked credentials).
- Send and view messages in the chat UI.

## Running Tests

Each part has basic unit tests:

- Frontend: `cd frontend && npm test`
- Backend: `cd backend && npm test`
- AI Adapters: `cd ai-adapters && npm test`

## Extending the Project

- Add real authentication or connect to a database in the backend.
- Replace the mock AI adapter with a real AI service.
- Improve the UI or add new features.

## License

This project is provided for educational and demonstration purposes. You may use, modify, or extend it as needed.
