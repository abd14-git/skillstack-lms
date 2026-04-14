# Drug Traceability Platform

A full-stack pharmaceutical supply chain and verification platform focused on traceability, compliance visibility, and role-based operational dashboards.

## Overview

This project is designed to track medicine batches across the healthcare distribution lifecycle, from manufacturing to approval, shipment, delivery, dispensing, and patient verification. It includes multiple dashboard views and a structured API layer for managing batches, prescriptions, and network statistics.

## Features

- Batch creation and lifecycle tracking
- Approval and rejection workflows
- Shipment and delivery state updates
- Dispensing and prescription generation
- Patient-side medicine verification by batch ID
- Blockchain-style event history per batch
- Network statistics dashboard
- Role-specific dashboards for regulator, manufacturer, distributor, pharmacist, patient, and analytics views

## Tech Stack

- React
- TypeScript
- Vite
- Express.js
- Drizzle ORM
- PostgreSQL
- Tailwind CSS
- React Query
- Zod

## Key Modules

- SAHPRA regulator dashboard
- Manufacturer dashboard
- Distributor dashboard
- Pharmacist dashboard
- Patient dashboard
- Network analytics dashboard

## Local Setup

```bash
npm install
npm run dev
```

For production:

```bash
npm run client:build
npm start
```

## API Highlights

- `GET /api/batches`
- `POST /api/batches`
- `POST /api/batches/:batchId/approve`
- `PATCH /api/batches/:batchId/reject`
- `POST /api/batches/:batchId/ship`
- `PATCH /api/batches/:batchId/deliver`
- `PATCH /api/batches/:batchId/dispense`
- `GET /api/verify/:batchId`
- `GET /api/network-stats`

## Author

**Abdul Raheem**

- GitHub: https://github.com/abd14-git
- LinkedIn: https://www.linkedin.com/in/abdul-raheem-rcb18
