# Finance Data Processing & Access Control Backend

A professional backend system built for managing financial records with robust **Role-Based Access Control (RBAC)**. Built with **Node.js, Express, and Prisma (SQLite)**.

---

## 🚀 How to Run the Project

Follow these simple steps to get the server running on your machine:

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment
Create a `.env` file in the root (if not already present):
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secure-secret-key"
PORT=4000
```

### 3. Database Sync
This project uses SQLite for simple, no-setup persistence. Sync the database schema:
```bash
npx prisma db push
npx prisma generate
```

### 4. Start Server
Run in development mode:
```bash
npm run dev
```
The API will be available at: `http://localhost:4000`

---

## 🔐 Role-Based Access (Summary)

The system enforces permissions strictly on the backend:

| Action             | Viewer | Analyst | Admin |
|--------------------|--------|---------|-------|
| View Summary       | ✅      | ✅       | ✅     |
| View Records       | ✅      | ✅       | ✅     |
| Create Records     | ❌      | ✅       | ✅     |
| Update/Delete      | ❌      | ❌       | ✅     |

---

## 🛠️ API Reference

### 👤 Authentication
- `POST /api/auth/register` - Create a new user with `role` (Admin/Analyst/Viewer).
- `POST /api/auth/login` - Returns JWT token for authorized requests.

### 💰 Financial Transactions
- `GET /api/transactions` - Fetch records (Filtered by category, type, date).
- `POST /api/transactions` - Add new record (Analyst/Admin only).
- `PATCH /api/transactions/:id` - Update existing record (Admin only).
- `DELETE /api/transactions/:id` - Remove record (Admin only).

### 📊 Aggregated Insights
- `GET /api/dashboard/summary` - Live Net Balance, Total Income/Expenses, and categorized totals.

---

## 📁 Technical Features
- **Modern JS**: Using ES Modules (`import/export`).
- **Validation**: Schema validation using `Zod` to prevent bad data.
- **Security**: Password hashing with `bcryptjs` and RBAC Middleware for route protection.
- **ORM**: Prisma for type-safe and efficient database queries.

Built by **Sonu Kumar Thakur** for the Backend Internship Assessment.
