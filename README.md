# 🚀 AI Code Reviewer (MERN Stack)

An AI-powered **Code Reviewer** built with the **MERN Stack** that helps developers analyze their JavaScript code, identify issues, and receive AI-generated suggestions for improving code quality, readability, and performance.

---

## 📌 Features

- 🔐 User Authentication (Signup & Login)
- 🤖 AI-powered code review
- 📝 Interactive code editor
- 🎨 Syntax highlighting
- 📖 Markdown formatted review output
- ⚡ Fast React + Vite frontend
- 🌐 REST API built with Express.js
- 💾 MongoDB database for user management

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- React Router DOM
- Axios
- React Simple Code Editor
- PrismJS
- React Markdown
- Rehype Highlight

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Cookie Parser
- Express Session
- CORS
- dotenv
- Google GenAI API

---

## 📂 Project Structure

```
Code-Reviewer/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── models/
│   │   ├── middleware/
│   │   └── db/
│   │
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   └── App.jsx
│   │
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/code-reviewer.git

cd code-reviewer
```

---

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

---

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

## 🔑 Environment Variables

Create a `.env` file inside the **backend** folder.

Example:

```env
PORT=3000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

GOOGLE_API_KEY=your_google_genai_api_key
```

---

## ▶️ Running the Project

### Start Backend

```bash
cd backend
node server.js
```

or

```bash
npm start
```

---

### Start Frontend

```bash
cd frontend
npm run dev
```

The frontend will run on:

```
http://localhost:5173
```

Backend runs on:

```
http://localhost:3000
```

---

## 💡 How It Works

1. User signs up or logs in.
2. The user writes or pastes JavaScript code into the editor.
3. Clicking the **Review** button sends the code to the backend.
4. The backend forwards the code to the Google GenAI model.
5. The AI analyzes the code and returns:
   - Code quality feedback
   - Bug detection
   - Optimization suggestions
   - Best practices
   - Readability improvements
6. The review is displayed in a beautifully formatted Markdown panel.

---

## 📚 Future Improvements

- Support multiple programming languages
- Save review history
- Dark/Light theme
- Download review as PDF
- Code complexity analysis
- AI chat assistant
- Copy reviewed code

---

## 👨‍💻 Author

**Harsh Pal**

---

## ⭐ Show Your Support

If you found this project helpful, please consider giving it a ⭐ on GitHub!
