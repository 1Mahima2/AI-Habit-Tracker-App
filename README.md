AI Habit Tracker

A smart habit-tracking app powered by AI recommendations.

🧠 Overview

The AI Habit Tracker is a mobile app built using React Native (Expo) that helps users build better habits through personalized AI-driven recommendations.
It combines Firebase authentication, local habit tracking, and AI suggestions via the Hugging Face API — all wrapped in a clean dark-themed UI.

This project was developed as part of the Vibe Coding Sprint, showcasing how AI tools like ChatGPT and Cursor IDE can accelerate app development from idea to prototype within days.

✨ Features

🔐 Login / Signup with Firebase Authentication

🧩 Add and manage daily habits (custom names, descriptions, frequency)

💬 AI-powered habit suggestions using the Hugging Face API

🌙 Dark theme UI for a modern, minimal experience

📅 Dashboard screen to view current habits and progress

⚙️ Smooth navigation between screens with React Navigation

⚙️ Tech Stack
Category	Tools / Frameworks
Framework	React Native (Expo SDK 54)
Backend	Firebase
AI Integration	Hugging Face Inference API
Routing	React Navigation (Native Stack)
Storage	AsyncStorage
Styling	React Native + Dark Theme
AI Development Tools	ChatGPT, Cursor IDE, Bolt.new
🧰 Project Setup
🔹 1. Clone the Repository
git clone https://github.com/yourusername/ai-habit-tracker.git
cd ai-habit-tracker

🔹 2. Install Dependencies

npm install
or
npx expo install

🔹 3. Create .env File

Add your API keys inside a new .env file at the project root:

HUGGINGFACE_API_KEY=your_huggingface_api_key_here
FIREBASE_API_KEY=your_firebase_api_key_here


(Make sure not to commit this file to GitHub.)

🔹 4. Run the Project
npx expo start


Scan the QR code from your terminal using Expo Go on your Android device.

🔍 Folder Structure
AI-Habit-Tracker/
│
├── App.js
├── app.json
├── firebase.js
├── package.json
├── .env
│
├── screens/
│   ├── LoginScreen.js
│   ├── SignupScreen.js
│   ├── DashboardScreen.js
│   ├── AddHabitScreen.js
│   └── AIRecommendationScreen.js
│
├── assets/
│   ├── icon.png
│   ├── splash.png
│   └── background/
│
└── utils/
    └── habitAI.js (for Hugging Face API requests)

🤖 AI Integration (Hugging Face API)

The app uses the Hugging Face Inference API to generate intelligent habit suggestions.

Example model used:

distilbert-base-uncased-finetuned-sst-2-english

Example Request:

const response = await fetch("https://api-inference.huggingface.co/models/distilbert-base-uncased-finetuned-sst-2-english", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${HUGGINGFACE_API_KEY}`,
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ inputs: "Suggest a daily productivity habit." })
});


The AI response is then displayed with an emoji and motivational message on the AI Recommendation Screen.

🔐 Firebase Authentication Setup

The app uses Firebase Authentication for secure login and signup.

Your firebase.js file includes configuration for:

initializeApp() for Firebase setup

getAuth() for handling authentication

Email & password-based registration

💡 Color Theme
Element	Color
Background	#000000
Card	#121212
Text	#FFFFFF
Accent / Primary	#1DB954 (Green)

The dark mode aesthetic gives the app a clean, focused, and modern look.

🎬 Demo Video

🎥 Watch the Demo

(Record using Loom or Expo screen recorder)

🧠 How AI Helped in Development

AI tools were instrumental in:

Generating initial screen structures and UI layouts

Creating Firebase authentication logic

Debugging React Navigation and Expo setup

Writing Hugging Face integration code

Example Prompt:

“Build a React Native Expo screen that analyzes user habits using Hugging Face API and displays suggestions.”

🚀 Future Enhancements

📊 Add weekly analytics charts

🔔 Push notifications for reminders

🌤️ Integrate mood-based habit recommendations

☁️ Save habits to Firebase Firestore

🗓️ Add streak tracking and rewards

👩‍💻 Author

Mahima Rao
📍  Pune
💼 MCA (2024) | Aspiring AI Engineer 
