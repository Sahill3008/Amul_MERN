# Quick Start Guide

## Backend

```bash
cd backend
npm install
# Configure .env file
npm run dev
```

## Frontend

```bash
cd frontend
npm install
npm start
```

## Database

Run the SQL to create tables and seed data.

Windows PowerShell:

```powershell
cd D:\Amul\backend
Get-Content .\database.sql | mysql -u root -p
```

Command Prompt (CMD):

```bat
cd D:\Amul\backend
mysql -u root -p < database.sql
```

MySQL interactive shell:

```powershell
mysql -u root -p -e "SOURCE D:/Amul/backend/database.sql"
```

Verify tables:

```powershell
mysql -u root -p amul_ecommerce -e "SHOW TABLES;"
```

Note: If `mysql` isn't on PATH, use the full path, e.g.
"C:\\Program Files\\MySQL\\MySQL Server 8.0\\bin\\mysql.exe".
