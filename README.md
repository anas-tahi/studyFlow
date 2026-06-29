<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=220&section=header&text=StudyFlow&fontSize=80&fontColor=fff&animation=twinkling&fontAlignY=38&desc=📚%20Smart%20Student%20Productivity%20App&descAlignY=58&descSize=20" width="100%"/>

<br/>

LIVE demo URL : https://studyflow-frontend-2scb.onrender.com/

[![Typing SVG](https://readme-typing-svg.herokuapp.com?font=Inter&weight=700&size=24&pause=1000&color=E61C1C&center=true&vCenter=true&width=700&lines=Notes+%C2%B7+Tasks+%C2%B7+AI+Assistant+%C2%B7+Study+Groups;Works+in+English+%C2%B7+Espa%C3%B1ol+%C2%B7+Fran%C3%A7ais+%C2%B7+%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9;Bring+Your+Own+AI+Key+%E2%80%94+Gemini+%2F+GPT+%2F+Claude;Built+by+Anas+Tahir+%F0%9F%9A%80)](https://github.com/anas-tahi/studyFlow)

<br/>

<a href="https://github.com/anas-tahi/studyFlow/stargazers">
  <img src="https://img.shields.io/github/stars/anas-tahi/studyFlow?style=for-the-badge&logo=github&color=e61c1c&labelColor=0d0d0d" />
</a>
<a href="https://github.com/anas-tahi/studyFlow/network/members">
  <img src="https://img.shields.io/github/forks/anas-tahi/studyFlow?style=for-the-badge&logo=github&color=e61c1c&labelColor=0d0d0d" />
</a>
<img src="https://img.shields.io/badge/License-MIT-e61c1c?style=for-the-badge&labelColor=0d0d0d" />
<img src="https://img.shields.io/badge/PRs-Welcome-e61c1c?style=for-the-badge&labelColor=0d0d0d" />

</div>

---

## ⚡ What is StudyFlow?

> **StudyFlow** is an all-in-one student productivity platform — organize notes, manage tasks on a kanban board, chat with AI using your own key, and collaborate in real-time study groups. Available in 4 languages with dark and light themes.

<br/>

<div align="center">

| 📝 Notes | ✅ Tasks | 🤖 AI | 👥 Groups |
|:---:|:---:|:---:|:---:|
| Rich notes by subject | Kanban board | Gemini / GPT / Claude | Real-time chat |
| Tags, colors, search | Priorities + deadlines | Summarize & flashcards | Invite codes |
| Pin important notes | Overdue alerts | Your key, your data | Shared notes |

</div>

---

## 🎯 Features At a Glance

<table>
<tr>
<td width="50%">

### 📝 Smart Notes
- Organized by **subject and tags**
- Color-coded cards with full-text search
- Pin notes to top
- Works offline-ready

### ✅ Kanban Tasks
- **To Do → In Progress → Done**
- Priority levels with color coding
- Due date tracking + overdue alerts
- Filter by subject or priority

</td>
<td width="50%">

### 🤖 AI Study Assistant
- **Bring your own key** — Gemini, ChatGPT or Claude
- Ask anything about your courses
- Auto-summarize your notes
- Generate flashcards instantly
- Responds in your language

### 👥 Study Groups
- Create groups with **invite codes**
- Real-time chat via Socket.IO
- Share notes within groups
- See all members online

</td>
</tr>
</table>

---

## 🌍 4 Languages Built-In

<div align="center">

| 🇬🇧 English | 🇪🇸 Español | 🇫🇷 Français | 🇸🇦 العربية |
|:---:|:---:|:---:|:---:|
| Full UI | Full UI | Full UI | Full UI + RTL |

*Switch language anytime without page reload*

</div>

---

## 🛠️ Tech Stack

<div align="center">

### Frontend
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![i18next](https://img.shields.io/badge/i18next-26A69A?style=for-the-badge&logo=i18next&logoColor=white)

### Backend
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-black?style=for-the-badge&logo=socket.io&badgeColor=010101)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=white)

### AI Providers
![Google Gemini](https://img.shields.io/badge/Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)
![ChatGPT](https://img.shields.io/badge/ChatGPT-10A37F?style=for-the-badge&logo=openai&logoColor=white)
![Claude](https://img.shields.io/badge/Claude-D97706?style=for-the-badge&logo=anthropic&logoColor=white)

### Deploy
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white)

</div>

---

## 🚀 Quick Start

```bash
# 1. Clone
git clone https://github.com/anas-tahi/studyFlow
cd studyFlow

# 2. Backend
cd backend && npm install && npm start
# → http://localhost:5000

# 3. Frontend (new terminal)
cd frontend && npm install --legacy-peer-deps && npm start
# → http://localhost:3000
```

---

## ⚙️ Environment Variables

### `backend/.env`
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

### `frontend/.env`
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

---

## 🤖 AI Setup — 3 Providers Supported

```
1. Open StudyFlow → AI Assistant in sidebar
2. Choose your provider
3. Paste your API key (stored securely in your account)
4. Start chatting!
```

| Provider | Free Tier | Get Key |
|---|---|---|
| 🔵 Google Gemini | ✅ Yes | [aistudio.google.com](https://aistudio.google.com/app/apikey) |
| 🟢 ChatGPT (OpenAI) | ❌ Pay per use | [platform.openai.com](https://platform.openai.com/api-keys) |
| 🟠 Claude (Anthropic) | ❌ Pay per use | [console.anthropic.com](https://console.anthropic.com/settings/keys) |

> 🔒 Your API key is stored only in your account. We never log or share it.

---

## 📁 Project Structure

```
studyFlow/
├── backend/
│   └── src/
│       ├── models/       User · Note · Task · Group
│       ├── routes/       auth · notes · tasks · ai · groups
│       ├── middleware/   JWT authentication
│       ├── config/       MongoDB connection
│       └── app.js        Express + Socket.IO server
│
└── frontend/
    └── src/
        ├── pages/        Landing · Dashboard · Notes · Tasks · AI · Groups · Settings
        ├── components/   Sidebar · ProtectedRoute
        ├── context/      AuthContext · ThemeContext
        ├── api/          Axios instance with interceptors
        ├── i18n/         EN · ES · FR · AR translations
        └── styles/       Global CSS — dark & light themes
```

---

## 🌐 Deploy on Render

### Backend Service
```
Build Command:  npm install
Start Command:  node src/app.js
Env Vars:       MONGO_URI · JWT_SECRET · CLIENT_URL · NODE_ENV=production
```

### Frontend Static Site
```
Build Command:  npm install --legacy-peer-deps && npm run build
Publish Dir:    build
Env Vars:       REACT_APP_API_URL=https://your-backend.onrender.com/api
                REACT_APP_SOCKET_URL=https://your-backend.onrender.com
```

---

## 👤 Author

<div align="center">

<img src="https://avatars.githubusercontent.com/u/235503365?v=4" width="100" style="border-radius:50%"/>

### Anas Tahir
**Full Stack Developer · Granada, Spain**  
M.Sc Computer Science @ University of Granada

[![Portfolio](https://img.shields.io/badge/Portfolio-e61c1c?style=for-the-badge&logo=firefox&logoColor=white)](https://anas-portfolio-front.onrender.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/anas-tahi)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/anas-tahir-59540b294/)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:anasstahir4@gmail.com)

</div>

---

<div align="center">

**⭐ Star this repo if you find it useful!**

<img src="https://capsule-render.vercel.app/api?type=waving&color=e61c1c&height=100&section=footer" width="100%"/>

</div>
