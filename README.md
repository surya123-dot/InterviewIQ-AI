# InterviewIQ.AI 🚀

**AI-Powered Interview Preparation Platform**

InterviewIQ.AI is a full-stack web application that helps candidates prepare for job interviews through AI-powered practice sessions, resume-based question generation, and performance feedback.

## ✨ Features

- **Google Authentication** – Sign in using Google.
- **Resume Upload** – Upload your resume in PDF format.
- **AI Question Generation** – Generate personalized interview questions based on resume content.
- **Mock Interviews** – Practice technical and HR interview rounds.
- **AI Feedback** – Get feedback on your interview performance.
- **Interview History** – Review previous interview sessions and reports.
- **Responsive UI** – Use the application across different screen sizes.

## 🛠️ Tech Stack

| Frontend | Backend |
|---|---|
| React.js | Node.js |
| Vite | Express.js |
| JavaScript | MongoDB |
| Redux Toolkit | Mongoose |
| CSS | JWT Authentication |

**Other Technologies:** Firebase Authentication, Gemini API, Multer, Axios.

## 📁 Project Structure

```text
InterviewIQ-AI/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── redux/
│       └── utils/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── public/
│   ├── routes/
│   └── services/
│
├── README.md
└── package-lock.json
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/surya123-dot/InterviewIQ-AI.git
cd InterviewIQ-AI
```

### 2. Setup the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm run dev
```

### 3. Setup the Frontend

Open another terminal:

```bash
cd client
npm install
```

Create the frontend `.env` file and configure the Firebase credentials and any frontend API URL variables required by the application.

Start the frontend:

```bash
npm run dev
```

### 4. Open the Application

Visit:

```text
http://localhost:5173
```

## 🔐 Environment Variables

Never upload your `.env` files, API keys, database credentials, or JWT secrets to GitHub.

Configure your own MongoDB database, Gemini API key, and Firebase project before running the application.

## 🚀 Future Improvements

- More interview categories and difficulty levels.
- Improved AI-powered performance analytics.
- Additional interview practice features.
- Enhanced user dashboard.

---

**InterviewIQ.AI** – Practice smarter. Prepare better. Interview with confidence.
