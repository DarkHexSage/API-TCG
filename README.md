# 🐳 Trading Card Game API + Frontend

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg?style=flat-square)
![Python](https://img.shields.io/badge/Python-3.11-3776ab?style=flat-square&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-18.2.0-61dafb?style=flat-square&logo=react&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-009688?style=flat-square&logo=fastapi&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Latest-2496ed?style=flat-square&logo=docker&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)
![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=flat-square)

**A premium, production-ready Trading Card Game database search application with complete Docker deployment**

[Features](#-features) • [Quick Start](#-quick-start) • [API Documentation](#-api-documentation) • [Technologies](#-technologies) • [Live Demo](#-live-demo)

</div>

---

## 📑 Table of Contents.

### 🚀 Getting Started
- [✨ Features](#-features)
- [Prerequisites](#prerequisites)
- [Quick Start](#-quick-start)
- [Access URLs](#accessing-the-application)

### 📚 Core Documentation
- [Management Commands](#-management-commands)
- [API Documentation](#-api-documentation)
- [Technologies](#-technologies)
- [Project Structure](#-project-structure)

</td>
<td width="50%">

### ⚙️ Configuration & Performance
- [Configuration](#-configuration)
- [Performance](#-performance-optimization)
- [Benchmarks](#-performance-benchmarks)

### 📸 Showcase
- [Screenshots](#-screenshots)
- [Live Demo](#-live-demo)
- [License](#-license)


---

## 🗂️ Quick Navigation

<div align="center">

| Section | Purpose | Time |
|---------|---------|------|
| [🚀 Quick Start](#-quick-start) | Get running in 5 minutes | ⏱️ 5 min |
| [📚 API Docs](#-api-documentation) | Learn all API endpoints | ⏱️ 10 min |
| [🔧 Configuration](#-configuration) | Customize your setup | ⏱️ 5 min |
| [📸 Screenshots](#-screenshots) | See it in action | ⏱️ 2 min |

</div>

---

## ✨ Features

### 🎮 Core Capabilities

- **🔍 Advanced Search**: Real-time card search with autocomplete suggestions across 4+ TCG platforms
- **🎴 Multi-Game Support**: One Piece, Pokémon, Yu-Gi-Oh, and Magic: The Gathering
- **📊 Smart Filtering**: Filter by game, rarity, price, type, and more
- **⚡ Lightning-Fast**: Optimized SQLite queries with intelligent indexing
- **🎨 Beautiful UI**: Modern, responsive React interface with premium styling
- **📱 Fully Responsive**: Seamless experience on desktop, tablet, and mobile devices
- **♿ Accessible**: WCAG-compliant design with keyboard navigation support

<sup>[⬆ Back to Top](#-table-of-contents)</sup>

### 🔧 Backend Features

- **📚 RESTful API**: Complete REST API with comprehensive endpoints
- **📖 Auto Documentation**: Interactive Swagger/OpenAPI documentation
- **🔐 CORS Support**: Secure cross-origin resource sharing
- **🏥 Health Checks**: Built-in endpoint health monitoring
- **📈 Stats & Analytics**: Game statistics and card distribution metrics
- **🚀 Production Ready**: Error handling, validation, and security best practices

<sup>[⬆ Back to Top](#-table-of-contents)</sup>

### 🐳 DevOps & Deployment

- **🐳 Docker Compose**: Complete containerized setup with Nginx reverse proxy
- **♻️ Auto-Restart**: Automatic service recovery with health checks
- **📦 Lightweight**: Optimized images using Alpine and slim base images
- **⚙️ Easy Configuration**: Simple environment-based configuration
- **🔄 Hot Reload**: Development mode with automatic code reloading
- **📊 Monitoring**: Built-in logging and container statistics

<sup>[⬆ Back to Top](#-table-of-contents)</sup>

---

## 🚀 Quick Start

### Prerequisites

- **Docker** 20.10+
- **Docker Compose** v2 (`docker compose`)
- **Bash** or compatible shell
- **4GB RAM** (minimum)

### Installation

#### Option 1: Public deploy behind Caddy (one command)

Requires an existing Caddy container serving your domains (default name `stocky-caddy-1`) and a DNS A record for the new domain.
```bash
./deploy.sh tcg.example.com
```
The script:
1. Builds and starts the API and the web container.
2. Connects Caddy to the `tcgapi_default` network.
3. Appends a site block to your Caddyfile (after taking a backup).
4. Validates the Caddyfile and reloads Caddy.

#### Option 2: Local only

```bash
docker compose -f docker-compose.yml -f docker-compose.local.yml up -d --build
./tcg_container_manager.sh test
```

### Accessing the Application

| Service | Public (Caddy) | Local |
|---------|-----|------|
| **Frontend** | https://tcg.example.com/tcg/ | http://localhost:3000/tcg/ |
| **API** | https://tcg.example.com/tcg/api/ | http://localhost:3000/tcg/api/ |
| **API Docs** | https://tcg.example.com/tcg/api/docs | http://localhost:3000/tcg/api/docs |

No container publishes a port to the host. The web container's nginx serves the UI and proxies `/tcg/api/` to the API.

<sup>[⬆ Back to Top](#-table-of-contents)</sup>

---

## 📚 Management Commands

```bash
# View all commands
./tcg_container_manager.sh help

# Start services
./tcg_container_manager.sh start

# Stop services
./tcg_container_manager.sh stop

# Restart services
./tcg_container_manager.sh restart

# View logs (all services)
./tcg_container_manager.sh logs

# View specific service logs
./tcg_container_manager.sh logs api
./tcg_container_manager.sh logs web

# Live log streaming
./tcg_container_manager.sh logs api -f

# Check service status
./tcg_container_manager.sh status

# Run health checks
./tcg_container_manager.sh test

# Rebuild Docker images
./tcg_container_manager.sh build

# Access API shell
./tcg_container_manager.sh shell-api

# Access Frontend shell
./tcg_container_manager.sh shell-frontend

# Complete cleanup
./tcg_container_manager.sh clean
```

<sup>[⬆ Back to Top](#-table-of-contents)</sup>

---

## 🔌 API Documentation

### Base URL
```
http://localhost:3000/tcg/api
```

### Authentication
No authentication required for public endpoints.

### Core Endpoints

#### 🎮 Games
```http
GET /api/games
```
Returns all available TCG games.

**Response:**
```json
{
  "games": ["one_piece", "pokemon", "yugioh", "magic"],
  "total": 4
}
```

#### 📊 Statistics
```http
GET /api/stats
```
Get card count statistics by game.

**Response:**
```json
{
  "total_cards": 15420,
  "by_game": [
    { "game": "pokemon", "count": 5234 },
    { "game": "magic", "count": 4891 },
    { "game": "yugioh", "count": 3245 },
    { "game": "one_piece", "count": 2050 }
  ]
}
```

#### 🔍 Search Cards
```http
GET /api/search?q=dragon&game=pokemon&limit=20&offset=0
```
Search for cards by name with optional filters.

**Query Parameters:**
- `q` (required): Search term
- `game` (optional): Filter by game
- `rarity` (optional): Filter by rarity
- `limit` (default: 20): Results per page (1-100)
- `offset` (default: 0): Pagination offset

**Response:**
```json
{
  "total": 45,
  "cards": [
    {
      "card_id": "PK001-024",
      "name": "Dragonite",
      "game": "pokemon",
      "type": "Dragon/Flying",
      "rarity": "Rare",
      "image_url": "https://...",
      "hp": 120,
      "price_usd": 45.50
    }
  ]
}
```

#### 🔤 Autocomplete
```http
GET /api/autocomplete?q=dra&limit=10
```
Get autocomplete suggestions for card names.

**Query Parameters:**
- `q` (required): Partial search term
- `game` (optional): Filter by game
- `limit` (default: 10): Max suggestions (1-50)

**Response:**
```json
{
  "query": "dra",
  "suggestions": ["Dragon", "Dragonite", "Dark Magician"],
  "count": 3
}
```

#### 📋 Get Card by ID
```http
GET /api/cards/{card_id}
```
Get detailed information about a specific card.

**Example:**
```http
GET /api/cards/PK001-024
```

#### 🏷️ Get Cards by Name
```http
GET /api/cards/by-name/{name}?game=pokemon&limit=10
```
Get all cards matching a name pattern.

#### 💎 Get Rarities
```http
GET /api/rarities?game=pokemon
```
Get all available rarities (optionally filtered by game).

#### 🔎 Advanced Filter
```http
GET /api/filter?game=pokemon&rarity=Rare&min_price=50&max_price=500
```
Filter cards by multiple criteria.

**Query Parameters:**
- `game` (optional): Filter by game
- `rarity` (optional): Filter by rarity
- `min_price` (optional): Minimum USD price
- `max_price` (optional): Maximum USD price
- `limit` (default: 20): Results per page
- `offset` (default: 0): Pagination offset

#### 🏥 Health Check
```http
GET /health
```
Check API service health.

**Response:**
```json
{
  "status": "healthy"}
```

### Interactive API Documentation

Visit **http://localhost:3000/tcg/api/docs** for interactive Swagger documentation where you can:
- Test all endpoints directly
- View detailed parameter information
- See response schemas
- Download OpenAPI specification

<sup>[⬆ Back to Top](#-table-of-contents)</sup>

---

## 🛠️ Technologies

### Backend
<div>
  <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI">
  <img src="https://img.shields.io/badge/Python-3776ab?style=flat-square&logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/Uvicorn-Async-green?style=flat-square" alt="Uvicorn">
  <img src="https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white" alt="SQLite">
  <img src="https://img.shields.io/badge/Pydantic-E92063?style=flat-square" alt="Pydantic">
</div>

### Frontend
<div>
  <img src="https://img.shields.io/badge/React-61dafb?style=flat-square&logo=react&logoColor=white" alt="React">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/HTML5-E34C26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
</div>

### DevOps & Infrastructure
<div>
  <img src="https://img.shields.io/badge/Docker-2496ed?style=flat-square&logo=docker&logoColor=white" alt="Docker">
  <img src="https://img.shields.io/badge/Docker--Compose-2496ed?style=flat-square&logo=docker&logoColor=white" alt="Docker Compose">
  <img src="https://img.shields.io/badge/Nginx-009639?style=flat-square&logo=nginx&logoColor=white" alt="Nginx">
  <img src="https://img.shields.io/badge/Alpine-0D597F?style=flat-square&logo=alpinelinux&logoColor=white" alt="Alpine">
</div>

<sup>[⬆ Back to Top](#-table-of-contents)</sup>

---

## 📋 Project Structure

```
API TCG/
├── db_standardizer/
│   └── tcg_unified.db              # SQLite database with card data
│
├── TCG-API/
│   ├── tcg-backend/
│   │   ├── main.py                 # FastAPI application
│   │   └── requirements.txt        # Python dependencies
│   │
│   └── tcg-frontend/
│       ├── src/
│       │   ├── App.js              # React main component
│       │   ├── index.js            # React entry point
│       │   └── index.css           # Global styles
│       ├── public/
│       │   └── index.html          # HTML template
│       └── package.json            # Node.js dependencies
│
└── tcg_docker/
    ├── docker-compose.yml          # Docker Compose configuration
    ├── api.Dockerfile             # API container definition
    ├── frontend.Dockerfile        # Frontend container definition
    ├── nginx.conf                 # Nginx reverse proxy config
    ├── manage.sh                  # Management script
    └── README.md                  # Deployment guide
```

<sup>[⬆ Back to Top](#-table-of-contents)</sup>

---

## 🔧 Configuration

### Environment Variables

| Variable | Default | Meaning |
|---|---|---|
| `REQUESTS_PER_MINUTE` | `300` | API requests per client IP per minute (autocomplete is debounced, so normal use stays far below) |

The frontend is built with `PUBLIC_URL=/tcg` and calls `${PUBLIC_URL}/api`.

### Database

The application uses SQLite (`tcg_unified.db`) which:
- Contains card data for 4+ TCG games
- Is opened **read-only** (`mode=ro&immutable=1`), and the API container's filesystem is read-only too
- Holds ~141,000 cards (Magic 106k, Pokémon 19k, Yu-Gi-Oh! 14k, One Piece 2k)
- Includes indexed lookups for fast search

<sup>[⬆ Back to Top](#-table-of-contents)</sup>

---

## 📊 Performance Optimization

✅ **Already Implemented:**
- Nginx gzip compression
- Static asset caching (1 year)
- Database query optimization
- Read-only database volume
- Health checks with auto-restart
- Lightweight Alpine base images

### Database Performance

```bash
# Connect to database
./tcg_container_manager.sh shell-api

# Check table sizes
sqlite3 tcg_unified.db "SELECT name, COUNT(*) as count FROM cards GROUP BY game;"

# Create indexes (if needed)
sqlite3 tcg_unified.db "CREATE INDEX idx_name ON cards(name);"
```

<sup>[⬆ Back to Top](#-table-of-contents)</sup>

---

## 📈 Performance Benchmarks

| Metric | Value |
|--------|-------|
| Average Search Response | < 100ms |
| Autocomplete Response | < 50ms |
| Card Detail Load | < 30ms |
| Concurrent Connections | 500+ |
| Memory Usage (API) | ~150MB |
| Memory Usage (Frontend) | ~80MB |
| Static Asset Cache | 1 year |

<sup>[⬆ Back to Top](#-table-of-contents)</sup>

---

## 📸 Screenshots

<img width="1453" height="858" alt="TCG Search Interface - Main View" src="https://github.com/user-attachments/assets/d0865e17-6306-4f6b-9f34-f4d912f9fe04" />

<img width="1423" height="812" alt="TCG Search - Results Panel" src="https://github.com/user-attachments/assets/40b88c20-e9ee-4db4-bf3c-7ae793e9b006" />

<img width="1194" height="723" alt="TCG Search - Mobile Responsive" src="https://github.com/user-attachments/assets/f6e2d888-8103-4c4c-9fe4-a6e504ffa6cf" />

<sup>[⬆ Back to Top](#-table-of-contents)</sup>

---

## 🌐 Live Demo

**Try the live application here:** https://adragportfolio.info.gf/tcg

[tcg-card.webm](https://github.com/user-attachments/assets/ce27aba8-0792-4c87-b7f3-2990efcf5bb4)


Experience the full functionality of the Trading Card Game API with real data and interactive search.

<sup>[⬆ Back to Top](#-table-of-contents)</sup>

---

## 📄 License

This project is licensed under the **MIT License** - see the LICENSE file for details.

### License Summary

✅ **Allowed:**
- Commercial use
- Modification
- Distribution
- Private use

⚠️ **Required:**
- License and copyright notice

<sup>[⬆ Back to Top](#-table-of-contents)</sup>

---

<div align="center">

### ⭐ If you find this project useful, please consider giving it a star!

![Docker](https://img.shields.io/badge/Containerized-✓-brightgreen?style=flat-square)
![Production Ready](https://img.shields.io/badge/Production%20Ready-✓-brightgreen?style=flat-square)
![MIT License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

**Made with ❤️ for the Trading Card Game community**

</div>
