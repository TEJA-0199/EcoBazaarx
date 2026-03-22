🌱 EcoBazaarX

EcoBazaarX is a sustainability-focused e-commerce platform that helps users make eco-friendly purchasing decisions by providing carbon impact insights and eco scores for products.

---

🚀 Features

- 🛒 Product browsing and shopping cart
- 🌿 EcoScore (A, B, C rating system)
- 🌍 Carbon emission and savings tracking
- 🤖 AI-based sustainability insights (ML model)
- 🔐 User authentication (Login / Signup)
- 📦 Order management

---

🧠 Machine Learning (ML Module)

This project includes an ML model to predict sustainability scores.

Tasks Completed:

- Data Preprocessing
- Model Training (Random Forest & XGBoost)
- Model Evaluation
- Model Serialization

Output:

ml/
 ├── dataset.csv
 ├── train_model.py
 └── eco_model.pkl

---

🏗️ Tech Stack

Frontend

- React (Vite)
- Tailwind CSS

Backend

- Node.js
- Express.js

Database

- MySQL

Machine Learning

- Python
- Pandas
- Scikit-learn
- XGBoost

---

📂 Project Structure

EcoBazaarX/
│
├── backend/
├── src/ (Frontend)
├── public/
├── ml/
│   ├── dataset.csv
│   ├── train_model.py
│   └── eco_model.pkl
├── package.json
└── README.md

---

⚙️ Installation & Setup

1️⃣ Clone the Repository

git clone https://github.com/your-username/EcoBazaarX.git
cd EcoBazaarX

---

2️⃣ Install Frontend Dependencies

npm install
npm run dev

Frontend will run on:

http://localhost:5173

---

3️⃣ Backend Setup

cd backend
npm install
npm start

---

4️⃣ Database Setup (MySQL)

Create a database:

ecobazaar

Ensure "users" table includes:

id, name, email, password, role,
carbon_budget, sustainability_streak,
total_co2_saved, total_plastic_saved,
eco_points, created_at, updated_at

If "updated_at" is missing, run:

ALTER TABLE users
ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
ON UPDATE CURRENT_TIMESTAMP;

---

5️⃣ ML Setup

Install Python libraries:

pip install pandas scikit-learn xgboost joblib

Run model:

cd ml
python train_model.py

---

📸 Screenshots

- Home Page
- Product Page (EcoScore visible)
- ML Output (terminal + model file)

---

🌐 Deployment

The frontend is deployed using Netlify:

Example:

https://your-project-name.netlify.app

---

👥 Team Roles

- Frontend Developer
- Backend Developer
- Database Engineer
- ML Engineer (Model training & prediction)

---

✅ Status

✔ Frontend Completed
✔ Backend Completed
✔ Database Setup
✔ ML Model Completed
⚠ Integration (ML → Backend → Frontend pending)

---

📌 Future Enhancements

- Real-time ML predictions in frontend
- AI-based product recommendations
- Advanced sustainability analytics

---

📄 License

This project is developed for academic purposes.

---

🙌 Acknowledgements

Thanks to the team members and mentors who contributed to EcoBazaarX.

---
