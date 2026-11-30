# Atelier Vance — Editorial Clinical Platform & 4-Step Booking System

Plataforma web editorial full-stack diseñada bajo principios de dirección de arte francesa/suiza (inspiración editorial **Violaine & Jérémy** + grilla Bento minimalista) con separación estricta de dos unidades clínicas (**Odontología Estética** y **Medicina Estética & Láser**), soporte multi-idioma (`DE | ES | IT`), base de datos relacional (**PostgreSQL en Render / SQLite nativo en local**) y cumplimiento de consentimiento de privacidad (**LPD Suiza / nFADP**).

> **Versión genérica de portafolio:** utiliza identidad ficticia (*Atelier Vance / Dra. Elena Vance*) y fotografía editorial generada para proteger la confidencialidad del proyecto original.

---

## Arquitectura & Stack

- **Frontend:** HTML5 semántico, CSS editorial con variables y hairlines (`Cormorant Garamond` + `Inter`), JavaScript vanilla con validación accesible sincronizada (`:user-invalid` + `aria-invalid` + región `aria-live="polite"`), selector real `DE / ES / IT`.
- **Backend:** Node.js 22+ & Express (`helmet`, `cors`, `dotenv`).
- **Base de Datos Dual:**
  - **Producción (Render):** PostgreSQL gestionado vía `DATABASE_URL` (`pg`).
  - **Desarrollo local:** SQLite nativo de Node 22 (`node:sqlite`) en `./data/atelier.db` (excluido por `.gitignore`).
- **Deploy:** Blueprint oficial en [`render.yaml`](./render.yaml) (Web Service + PostgreSQL Database).

---

## Endpoints API

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/health` | Healthcheck para Render y estado del motor de base de datos |
| `GET` | `/api/availability?unit=odontologia&date=YYYY-MM-DD` | Devuelve horarios disponibles en tiempo real descontando citas reservadas |
| `POST` | `/api/appointments` | Registra una reserva en 4 pasos con código de referencia único (`AV-YYYY-XXXX`) |
| `POST` | `/api/leads` | Registra consultas del formulario de contacto con consentimiento LPD |
| `GET` | `/api/admin/overview` | Panel JSON protegido por header `x-admin-token` |

---

## Instalación Local

```bash
cp .env.example .env
npm install
npm start
```

Abrir `http://localhost:3000`.

---

## Despliegue en Render (1-Click Blueprint)

Este repositorio incluye `render.yaml` configurado con:
1. Servicio Web Node (`atelier-vance-editorial`) con `healthCheckPath: /api/health`.
2. Base de datos PostgreSQL (`atelier-vance-db`) conectada automáticamente mediante `DATABASE_URL`.
3. `ADMIN_TOKEN` generado automáticamente de forma segura por Render.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/Zakd-D/atelier-vance-editorial)
