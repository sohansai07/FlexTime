# FlexTime 🏋️

A full-stack web application that allows University of Michigan students to reserve gym timeslots, reducing overcrowding and optimizing facility usage.

## Problem
Campus gyms are consistently overcrowded during peak hours. With a new gym complex opening in the fall, congestion is expected to worsen. FlexTime solves this by letting students book timeslots in advance.

## Features
- **Timeslot Reservations** — Students can browse and book available gym timeslots
- **Capacity Management** — Real-time tracking of gym capacity per timeslot
- **Waitlist System** — Automatically queues students when a timeslot is full
- **User Authentication** — Secure account creation and login

## Tech Stack
- **Frontend:** React (JavaScript)
- **Backend:** Python (Flask)
- **Database:** SQLite (development) / PostgreSQL (production)

## Project Structure
```
flextime/
├── frontend/          # React app
│   └── src/
│       ├── components/    # Reusable UI components
│       └── pages/         # Page-level components
├── backend/           # Flask API
│   ├── routes/            # API endpoints
│   ├── models/            # Database models
│   └── app.py             # Entry point
└── README.md
```

## Getting Started

### Backend
```bash
cd backend
pip install -r requirements.txt
python app.py
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login and receive token |
| GET | `/slots` | Get all available timeslots |
| POST | `/reservations` | Book a timeslot |
| DELETE | `/reservations/:id` | Cancel a reservation |
| POST | `/waitlist` | Join waitlist for a full slot |

## Future Plans
- Mobile app (React Native)
- UMich SSO integration via university IT infrastructure
- Push notifications for waitlist availability

## Authors
- Sohan Aitharaju
- Nahuel Larroquette
