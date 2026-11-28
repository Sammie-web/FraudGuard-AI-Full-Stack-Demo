# FraudGuard AI — Full-Stack Demo

This is a simulated AI-Driven Fraud Detection prototype built with React.js + Tailwind CSS and Laravel 12 API. 

## Features
- Dynamic 2FA challenges on 'High Risk' transactions.
- Recharts-powered interactive analytics and volume forecasting.
- Geographic anomaly detectors mapping home regions vs transaction routes.
- Simulated scheduled Model Retraining artisan command.
- Real-time live scrolling feed simulation (using 5s polling).
- PDF and CSV quick-exports tailored to currently viewed fraud alerts.

## Project Structure
- `backend/` — Laravel 12 REST API handling dummy data and core logic.
- `frontend-react/` — React/Vite SPA utilizing matching "Dark Glass" aesthetic.

## Setup Instructions

### 1. Backend (Laravel)
```bash
cd backend
composer install
copy .env.example .env
php artisan key:generate

# Provide the DB schema and seed the 200 custom transactions
php artisan migrate:fresh --seed

# Start the API server
php artisan serve
```

### 2. Frontend (React)
Open a new terminal window.
```bash
cd frontend-react
npm install
npm run dev
```

### 3. Usage Notes
- The default React app runs on `http://localhost:5173` (or `5174` if port bound). 
- **Demo Credentials:** Pre-filled in the Login screen (`alex.morgan@aegispay.io` / `password`).
- **2FA Challenge:** The OTP strictly validates against the hardcoded code `123456`.
- **Artisan Models:** Try out the retraining script manually by running `php artisan fraud:retrain-model` inside the backend directory.

## Sharing the Project

If you are sharing or transferring this project to someone else, they will need to tweak a few things locally to run it outside of Larvel Herd:

1. **Wait to send the .env File**
   Typically, `.env` files are ignored by zip archives. Tell them to copy `.env.example` to `.env` inside the `backend/` folder and ensure that `DB_CONNECTION=sqlite`. No other DB variables are necessary since Laravel defaults perfectly to SQLite.

2. **Update the API Endpoint in the Frontend**
   If they are using standard `localhost:8000` via Laravel (instead of a `.test` local domain like Herd), tell them to edit `frontend-react/src/api.js`:
   - Locate: `baseURL: 'http://backend.test/api',`
   - Change it to: `baseURL: 'http://localhost:8000/api',`

After these two steps, they can confidently execute the general commands mentioned in the **Setup Instructions**.
