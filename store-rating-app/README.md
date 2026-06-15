# RateStore – Full Stack Store Rating Platform

A complete web application built for the Roxiler Systems Full Stack Developer assignment. Users can register, browse stores, and submit ratings (1–5 stars). Admins manage users and stores; store owners track their ratings.

---

## Tech Stack

| Layer     | Technology         |
|-----------|--------------------|
| Backend   | Node.js + Express  |
| Database  | MySQL + Sequelize  |
| Frontend  | React 18           |
| Auth      | JWT (Bearer token) |

---

## Project Structure

```
store-rating-app/
├── backend/
│   └── src/
│       ├── config/         # Database connection
│       ├── controllers/    # Business logic per role
│       ├── middleware/     # Auth guards, validators
│       ├── models/         # Sequelize ORM models
│       └── routes/         # Express route definitions
├── frontend/
│   └── src/
│       ├── components/     # Reusable UI components
│       ├── context/        # Auth state (React Context)
│       ├── pages/          # Admin, User, Owner pages
│       ├── styles/         # Global CSS design tokens
│       └── utils/          # Axios API instance
└── schema.sql              # Database creation script
```

---

## User Roles

| Role          | What They Can Do |
|---------------|------------------|
| Admin         | Dashboard stats, manage all users & stores |
| Normal User   | Browse stores, submit/update ratings        |
| Store Owner   | View their store's ratings and raters       |

---

## Setup Instructions

### Prerequisites

- Node.js v18+
- MySQL 8+
- npm or yarn

---

### 1. Database Setup

Open your MySQL client and run:

```bash
mysql -u root -p < schema.sql
```

This creates the `store_rating_db` database, all tables, and a default admin user.

**Default admin login:**
- Email: `admin@ratestore.com`
- Password: `Admin@123`

---

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` with your database credentials:

```
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=store_rating_db
DB_USER=root
DB_PASS=yourpassword
JWT_SECRET=change_this_to_a_long_random_string
JWT_EXPIRES_IN=7d
```

Start the server:

```bash
npm run dev        # development (with nodemon)
# or
npm start          # production
```

The API will be live at `http://localhost:5000`

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm start
```

The app will open at `http://localhost:3000`

The React dev server proxies `/api` calls to `localhost:5000` automatically.

---

## Form Validation Rules

| Field    | Rule                                                              |
|----------|-------------------------------------------------------------------|
| Name     | 20 to 60 characters                                               |
| Email    | Standard email format                                             |
| Address  | Maximum 400 characters                                            |
| Password | 8–16 characters, at least one uppercase, one special character    |
| Rating   | Integer from 1 to 5                                               |

---

## API Endpoints

### Auth
| Method | Endpoint              | Description                      |
|--------|-----------------------|----------------------------------|
| POST   | /api/auth/register    | Register a normal user           |
| POST   | /api/auth/login       | Login (all roles)                |
| GET    | /api/auth/me          | Get current user info            |
| PATCH  | /api/auth/password    | Update password (authenticated)  |

### Admin (requires admin role)
| Method | Endpoint              | Description           |
|--------|-----------------------|-----------------------|
| GET    | /api/admin/dashboard  | Platform stats        |
| GET    | /api/admin/users      | List users (filterable, sortable) |
| GET    | /api/admin/users/:id  | User detail           |
| POST   | /api/admin/users      | Create user           |
| GET    | /api/admin/stores     | List stores           |
| POST   | /api/admin/stores     | Create store          |

### Stores (authenticated)
| Method | Endpoint          | Description                    |
|--------|-------------------|--------------------------------|
| GET    | /api/stores       | Browse stores (filterable)     |
| POST   | /api/stores/rate  | Submit or update a rating      |

### Owner (store_owner role)
| Method | Endpoint               | Description                   |
|--------|------------------------|-------------------------------|
| GET    | /api/owner/dashboard   | Store's raters and avg rating |

---

## Features

- Role-based access control (RBAC) with JWT
- Password hashing with bcrypt (salt rounds: 12)
- Sortable tables (click any column header)
- Filter/search on all listing pages
- Star rating widget with hover preview
- Upsert ratings (submit once, modify anytime)
- Toast notifications for all user actions
- Responsive sidebar navigation per role
- Dark theme with accessible color contrast

---

## GitHub Submission Checklist

- [ ] Push both `backend/` and `frontend/` folders
- [ ] Include `.env.example` (never commit real `.env`)
- [ ] Include `schema.sql`
- [ ] Add this `README.md`
- [ ] Submit the GitHub link via the Google Form

---

## License

Built for Roxiler Systems recruitment assessment, organized by VibrantMinds Technologies.
