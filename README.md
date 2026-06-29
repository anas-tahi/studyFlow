# 📚 StudyFlow — Smart Student Productivity App

Full-stack student productivity app with Notes, Tasks, AI Assistant (Gemini/OpenAI/Claude), and Real-time Study Groups.

## Features
- 📝 Rich notes with subjects, tags, colors
- ✅ Kanban task board with priorities and deadlines
- 🤖 AI Assistant — bring your own Gemini, ChatGPT or Claude key
- 👥 Real-time study groups with chat
- 🌍 4 languages: English, Spanish, French, Arabic
- 🔐 JWT authentication with MongoDB

## Run Locally

### Backend
```bash
cd backend
npm install
npm start  # port 5000
```

### Frontend
```bash
cd frontend
npm install
npm start  # port 3000
```

## Deploy on Render

### Backend
- Build: `npm install`
- Start: `node src/app.js`
- Env: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`

### Frontend
- Build: `npm install && npm run build`
- Serve: static site

## Stack
React · Node.js · MongoDB · Socket.IO · Framer Motion · i18next
