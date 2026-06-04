<div align="center">
  <h1>🛒 Om Services</h1>
  <h3>Shop Management & Billing System</h3>
  <br/>
  <p>
    <a href="#installation">
      <img src="https://img.shields.io/badge/📦-Installation-28a745?style=for-the-badge"/>
    </a>
    <a href="https://github.com/sudarshandev-llm/om-services/issues">
      <img src="https://img.shields.io/badge/🐛-Report%20Bug-d73a4a?style=for-the-badge"/>
    </a>
  </p>
  <p>
    <img src="https://img.shields.io/github/last-commit/sudarshandev-llm/om-services?style=flat-square&color=FF6B6B"/>
    <img src="https://img.shields.io/github/repo-size/sudarshandev-llm/om-services?style=flat-square&color=FF6B6B"/>
    <img src="https://img.shields.io/github/languages/top/sudarshandev-llm/om-services?style=flat-square&color=FF6B6B"/>
    <img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square"/>
    <img src="https://img.shields.io/badge/Express-4.21-000000?style=flat-square&logo=express"/>
    <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react"/>
  </p>
</div>

---

## 📋 Overview

**Om Services** is a complete billing and shop management application designed for small businesses. It provides invoice generation, customer management, real-time dashboard analytics, and WhatsApp integration for payment reminders and invoice sharing.

**Built for:** Sunil Sukhdev Hadmode's shop  
**Languages:** English & Marathi (bilingual support)

### 🎯 Features

| Feature | Description |
|---------|-------------|
| 📊 **Dashboard** | Today's revenue, pending amounts, customer/invoice counts, top customers |
| 🧾 **Billing Module** | Create invoices, add items (name/price/qty), mark paid/pending |
| 👥 **Customer Management** | Add/delete customers, track pending amounts |
| 📑 **Invoice Management** | View all invoices, mark status, share via WhatsApp |
| 📱 **WhatsApp Integration** | Auto-generated payment reminders & invoice sharing |
| 🌐 **Bilingual UI** | Toggle between English and Marathi |
| 🔄 **Auto-refresh** | Dashboard polls every 2 seconds for real-time updates |

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/sudarshandev-llm/om-services.git
cd om-services

# Install dependencies
npm install

# Start the server
npm start

# The server runs on http://localhost:3000
```

### Deploy on Render

This project includes a `render.yaml` for one-click deployment on [Render.com](https://render.com).

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

---

## 🏗️ Architecture

```
┌──────────────────────────────────────────────┐
│              Express Server                   │
│  ┌────────────────────────────────────────┐   │
│  │         index.js (API Routes)          │   │
│  │  - GET    /api/dashboard               │   │
│  │  - POST   /api/customers               │   │
│  │  - DELETE /api/customers/:id           │   │
│  │  - POST   /api/transactions            │   │
│  │  - GET    /api/transactions            │   │
│  │  - GET    /api/transactions/:id        │   │
│  │  - PATCH  /api/transactions/:id        │   │
│  │  - In-memory data store                │   │
│  └────────────────────────────────────────┘   │
│  ┌────────────────────────────────────────┐   │
│  │         Serve Static Frontend           │   │
│  │     public/index.html (React SPA)      │   │
│  └────────────────────────────────────────┘   │
└──────────────────────────────────────────────┘
```

---

## 📸 Screenshots

| Dashboard | Billing |
|-----------|---------|
| *Coming soon* | *Coming soon* |

| Customers | Invoices |
|-----------|----------|
| *Coming soon* | *Coming soon* |

---

## 🧪 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/dashboard` | Get dashboard stats |
| `POST` | `/api/customers` | Add a new customer |
| `DELETE` | `/api/customers/:id` | Remove a customer |
| `POST` | `/api/transactions` | Create an invoice |
| `GET` | `/api/transactions` | List all invoices |
| `GET` | `/api/transactions/:id` | Get invoice details |
| `PATCH` | `/api/transactions/:id` | Update invoice status |

---

## 🗺️ Roadmap

- [ ] **Persistent storage** — Replace in-memory with SQLite/MongoDB
- [ ] **Authentication** — Secure login for shop owners
- [ ] **PDF invoices** — Download invoices as PDF
- [ ] **Inventory management** — Track stock levels
- [ ] **Data export** — CSV/Excel reports
- [ ] **Dark mode** — Theme toggle

---

## 📄 License

Distributed under the **MIT License**.

---

<div align="center">
  <sub>Built with ❤️ by <strong>Team Alum</strong></sub>
  <br/>
  <sub>📧 sudarshan.deve@gmail.com</sub>
</div>
