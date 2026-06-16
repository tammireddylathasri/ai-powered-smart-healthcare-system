# AI-Powered Smart Healthcare Appointment & Assistance System

Full-stack healthcare web application for doctor appointment booking, symptom-based doctor specialization recommendation, and AI-powered medical report simplification.

## Requirement Match

This project matches the provided assignment modules:

- **Doctor Appointment Booking System**
  - User registration and login with JWT authentication.
  - Doctor listing with name, specialization, availability, experience, hospital, rating, city, and phone.
  - Appointment booking, appointment history, and cancellation.
- **Machine Learning Module**
  - Symptom-based doctor recommendation.
  - Logistic Regression model using `scikit-learn`.
  - Dataset preprocessing, symptom encoding, model training, evaluation output, and saved model files.
  - Flask ML API exposes `POST /predict`.
- **Generative AI Module**
  - Accepts pasted report text or uploaded PDF/text file.
  - Extracts report content and sends it to an LLM API.
  - Displays a simple diagnosis, medicines, lifestyle suggestions, and explanation summary.
- **System Integration**
  - React frontend connects to backend APIs.
  - Backend calls the Flask ML service for predictions.
  - Backend calls Gemini or OpenAI-compatible LLM API for report summaries.

> Stack note: the main application backend is **Node.js + Express** with MySQL, while the ML model is served by **Flask**. Functionally it satisfies the assignment flow; if your evaluator strictly requires Flask/FastAPI for every backend API, that is the only stack difference.

## Active Project Structure

```text
HealthcareApp/
  Frontend/
    index.html
    src/
      components/
      pages/
      services/
      App.jsx
      main.jsx
    package.json
  Backend/
    controllers/
    middleware/
    models/
    routes/
    services/
    database.js
    db.js
    schema.sql
    server.js
    package.json
  ML/
    app.py
    train_model.py
    dataset.csv
    model.pkl
    symptom_encoder.pkl
    label_encoder.pkl
    requirements.txt
```

## Database

Create the database manually if needed:

```bash
mysql -u root -p < Backend/schema.sql
```

The backend also creates the database, tables, availability column, and sample doctors automatically on startup.

Tables:

- `Users(id, name, email, password, created_at)`
- `Doctors(doctor_id, doctor_name, specialization, availability, experience, hospital, rating, city, phone)`
- `Appointments(appointment_id, user_id, doctor_id, appointment_date, status, created_at)`

## Backend Setup

```bash
cd Backend
npm install
copy .env.example .env
npm start
```

Important `.env` values:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=smart_healthcare
DB_CREATE_DATABASE=true
JWT_SECRET=replace_with_a_long_random_secret
ML_API_URL=http://localhost:8000/predict
GEMINI_API_KEY=your_gemini_api_key
OPENAI_API_KEY=your_openai_api_key
```

For Render or another hosted Node service, use a public MySQL connection URL instead of
Railway's private `mysql.railway.internal` host:

```env
DATABASE_URL=mysql://user:password@host:port/database
DB_CREATE_DATABASE=false
```

If you keep separate DB variables, set `DB_HOST` to the public MySQL host and set
`DB_CREATE_DATABASE=false` when the database already exists.

Backend APIs:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/doctors`
- `GET /api/doctors/:specialization`
- `POST /api/predict`
- `POST /api/upload-report`
- `POST /api/summarize`
- `POST /api/appointments`
- `GET /api/appointments/:userId`
- `DELETE /api/appointments/:id`

## ML Setup

```bash
cd ML
pip install -r requirements.txt
python train_model.py
python app.py
```

`train_model.py` prints evaluation accuracy and a classification report, then saves:
c
- `model.pkl`
- `symptom_encoder.pkl`
- `label_encoder.pkl`

Flask runs at:

```text
http://localhost:8000
```

Prediction request:

```json
{
  "symptoms": ["fever", "cough", "headache"]
}
```

Prediction response:

```json
{
  "specialization": "General Physician",
  "confidence": "92%"
}
```

## Frontend Setup

```bash
cd Frontend
npm install
copy .env.example .env
npm run dev
```

Open:

```text
http://localhost:5173
```

## Running All Services

Use three terminals:

```bash
cd ML
python app.py
```

```bash
cd Backend
npm start
```

```bash
cd Frontend
npm run dev
```

## Submission Checklist

- Functional web application: frontend, backend, ML API, and database connected.
- Complete project code: `Frontend/`, `Backend/`, and `ML/`.
- ML implementation: dataset, preprocessing, Logistic Regression training, evaluation, and saved model.
- Generative AI implementation: report input, text extraction, LLM call, and clear summary output.
- Clean zip: exclude `node_modules/`, `.env`, `.codex-run/`, `__pycache__/`, and local database/log files.

## Medical Safety

This project is an educational healthcare assistant. It does not replace professional medical diagnosis, emergency care, or treatment from a licensed clinician.
