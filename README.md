# Dokploy Demo Project

A simple full-stack application with **Next.js**, **Node.js/Express**, and **MySQL** - ready for Dokploy deployment.

## Stack

- **Frontend**: Next.js 14 with Tailwind CSS
- **Backend**: Node.js + Express API
- **Database**: MySQL 8.0

## Project Structure

```
├── docker-compose.yml
├── .env.example
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── index.js
│   └── init.sql
└── frontend/
    ├── Dockerfile
    ├── package.json
    ├── next.config.js
    └── src/app/
        ├── layout.js
        ├── page.js
        └── globals.css
```

## Local Development

1. Copy environment file:
   ```bash
   cp .env.example .env
   ```

2. Start all services:
   ```bash
   docker-compose up --build
   ```

3. Access the app:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:4000
   - Health check: http://localhost:4000/health

## Dokploy Deployment

### Option 1: Docker Compose (Recommended)

1. In Dokploy, create a new **Compose** project
2. Connect your Git repository
3. Set the compose file path to `docker-compose.yml`
4. Add environment variables in Dokploy:
   - `MYSQL_ROOT_PASSWORD`
   - `MYSQL_DATABASE`
   - `MYSQL_USER`
   - `MYSQL_PASSWORD`
   - `NEXT_PUBLIC_API_URL` (set to your backend URL, e.g., `https://api.yourdomain.com`)
5. Deploy!

### Option 2: Separate Services

Deploy each service separately in Dokploy:

1. **MySQL**: Use Dokploy's built-in MySQL database service
2. **Backend**: Create an application pointing to `/backend` directory
3. **Frontend**: Create an application pointing to `/frontend` directory

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MYSQL_ROOT_PASSWORD` | MySQL root password | `rootpassword` |
| `MYSQL_DATABASE` | Database name | `appdb` |
| `MYSQL_USER` | Database user | `appuser` |
| `MYSQL_PASSWORD` | Database password | `apppassword` |
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:4000` |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/api/items` | List all items |
| GET | `/api/items/:id` | Get single item |
| POST | `/api/items` | Create item |
| PUT | `/api/items/:id` | Update item |
| DELETE | `/api/items/:id` | Delete item |

## Features

- ✅ Full CRUD operations
- ✅ Health check endpoint
- ✅ MySQL connection pooling
- ✅ Tailwind CSS styling
- ✅ Docker multi-stage builds
- ✅ Production-ready configuration
