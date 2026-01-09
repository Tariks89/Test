# Wizard Monorepo

Dieses Repo enthält ein kleines Monorepo mit Frontend-Wizard-UI und Backend-API für Berechnungen inkl. Speicherung.

## Struktur

```
apps/
  frontend/   # Wizard UI (Vite)
  backend/    # API (Express)
```

## Voraussetzungen

- Node.js >= 18

## Setup

```bash
cd apps/backend
npm install

cd ../frontend
npm install
```

## Entwicklung starten

### Backend (API)

```bash
cd apps/backend
npm run dev
```

Die API läuft standardmäßig auf `http://localhost:4000`.

### Frontend (Wizard UI)

```bash
cd apps/frontend
npm run dev
```

Vite zeigt die lokale URL (standardmäßig `http://localhost:5173`).

## Build

```bash
cd apps/frontend
npm run build
```

## API Endpoints

- `POST /api/calculate` – Berechnung durchführen und speichern
- `GET /api/history` – gespeicherte Berechnungen abrufen
- `GET /api/health` – Healthcheck
