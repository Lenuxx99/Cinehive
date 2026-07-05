# CineHive

CineHive is a full-stack movie and TV series discovery platform built with **Next.js**, **React**, **TypeScript**, and **PostgreSQL**.

The application uses the **TMDB API** to retrieve movie and TV show information and integrates **VidSrc** for video playback through an iframe.

Users can browse trending movies and TV series, search for content, view detailed information, manage favorites, write comments, and securely access protected features using JWT-based authentication with HTTP-only cookies and Next.js Middleware for protected API routes.

---

## Features

- User authentication with JWT
- Protected API routes using Next.js Middleware
- Browse trending movies and TV series
- Search movies and TV shows
- View detailed movie and TV series information
- Add and remove favorites
- Recently viewed movies and TV shows
- Comment system
- Video playback using VidSrc iframe integration
- Movie and TV data provided by the TMDB API
- Responsive user interface
- PostgreSQL database integration
- REST API built with Next.js Route Handlers

---

## Technologies

- Next.js
- React
- TypeScript
- Node.js
- PostgreSQL
- Tailwind CSS
- JWT Authentication
- Next.js Middleware
- TMDB API
- VidSrc

---

## Project Structure

```text
app/            Next.js App Router pages and API routes
components/     Reusable React components
hooks/          Custom React hooks
lib/            Authentication and database utilities
models/         Database models
repositories/   Database repositories
public/         Static assets
styles/         Global styles
```

---

## Requirements

Before running the project, make sure the following tools are installed:

- Node.js
- npm
- PostgreSQL
- psql command line tool

Check PostgreSQL installation:

```bash
psql --version
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Lenuxx99/Cinehive.git
cd Cinehive
```

### 2. Install dependencies

```bash
npm install
```

---

## Database Setup

### 1. Start PostgreSQL

Make sure the PostgreSQL server is running.

On Linux:

```bash
sudo systemctl status postgresql
```

On Windows, PostgreSQL usually runs as a service after installation.

---

### 2. Connect to PostgreSQL

```bash
psql -U postgres
```

If needed, enter the password you created during PostgreSQL installation.

---

### 3. Create the database

Inside the `psql` terminal:

```sql
CREATE DATABASE cinehive;
```

Then exit `psql`:

```sql
\q
```

---

### 4. Import the database schema

The project includes a SQL schema file:

```text
cinehive_schema.sql
```

Import it into the database:

```bash
psql -U postgres -d cinehive < cinehive_schema.sql
```

This command executes the SQL file and creates the required tables and database structure.

---

### 5. Optional: Check tables

Connect to the database:

```bash
psql -U postgres -d cinehive
```

Show all tables:

```sql
\dt
```

Exit:

```sql
\q
```

---

## Environment Variables

Create a `.env.local` file in the project root:

```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=your_postgres_password
DATABASE_NAME=cinehive

JWT_SECRET=your_long_secret_key

TMDB_API_KEY=your_tmdb_api_key
```

---

## Start the Development Server

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:3000
```

---

## Useful PostgreSQL Commands

Connect to PostgreSQL:

```bash
psql -U postgres
```

Connect directly to the project database:

```bash
psql -U postgres -d cinehive
```

List all databases:

```sql
\l
```

List all tables:

```sql
\dt
```

Show table structure:

```sql
\d table_name
```

Exit psql:

```sql
\q
```

---

## Database Backup and Restore

Create a database dump:

```bash
pg_dump -cC --inserts -U postgres cinehive > cinehive_schema.sql
```

Restore the database from the SQL file:

```bash
psql -U postgres -d cinehive < cinehive_schema.sql
```

---


## License

This project was developed for educational and portfolio purposes.