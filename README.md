<p align="center">
  <img src="frontend/public/logo.jpg" alt="EduPulse ERP Logo" width="84" />
</p>

<h1 align="center">EduPulse ERP</h1>

<p align="center">
  <strong>Unified Institutional Operating System &amp; Multi-Tenant SaaS + Windows Desktop Suite</strong><br />
  <em>From first admission inquiry to verified graduation transcript — one connected academic, financial, and operational backbone.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/API_Endpoints-427_Handlers_(73_Controllers)-065f46?style=for-the-badge" alt="427 API Endpoints" />
  <img src="https://img.shields.io/badge/Database-97_Flyway_Tables_|_131_Entities-047857?style=for-the-badge" alt="97 Database Tables" />
  <img src="https://img.shields.io/badge/Tests-845_Cases_(Java_+_Vitest_+_Python)-0d9488?style=for-the-badge" alt="845 Tests" />
  <img src="https://img.shields.io/badge/Frontend-React_19_|_100%25_TypeScript-2563eb?style=for-the-badge" alt="React 19 + 100% TypeScript" />
  <img src="https://img.shields.io/badge/Backend-Spring_Boot_3.3_|_Java_21-15803d?style=for-the-badge" alt="Spring Boot 3.3 + Java 21" />
  <img src="https://img.shields.io/badge/Desktop-Tauri_v2_(Rust)_|_Windows_x64-b45309?style=for-the-badge" alt="Tauri v2 Windows Desktop" />
</p>

<p align="center">
  <img src="frontend/public/screenshots/erp-dashboard.png" alt="EduPulse ERP Institutional Dashboard" width="920" />
</p>

---

## Why EduPulse Exists

Most educational institutions run on disconnected spreadsheets, legacy fee counters, manual attendance registers, and separate video/messaging tools. When a student enrolls, data is re-typed across admissions, library, transport, finance, and exams.

**EduPulse ERP** replaces that fragmentation with **one connected campus graph** — available both as a **multi-tenant Cloud SaaS** (with white-label institutional subdomains) and as a **zero-dependency Windows Desktop application** (`EduPulse-ERP-Desktop-v2.exe`) powered by **Tauri v2**, **React 19**, and **Spring Boot 3.3**.

---

## The EduPulse Effect: Connected Campus Lifecycle

Every action in EduPulse ripples automatically across modules — zero duplicate data entry:

```mermaid
flowchart LR
    A["1. Public Admissions & Inquiry"] --> B["2. Guided Onboarding & Student Dossier"]
    B --> C["3. Programs, Batches & Timetable"]
    C --> D["4. Live Classroom (Google Meet / Calendar / Jitsi)"]
    C --> E["5. Attendance & WhatsApp Guardian Alerts"]
    B --> F["6. Fee Structures, Invoices & Razorpay / Stripe"]
    D --> G["7. Exams, UGC CBCS Grading & QR Transcripts"]
    F --> H["8. NAAC / NIRF Compliance & Audit Ledger"]
    G --> H
```

1. **Inquiry to Enrollment:** Prospective applicants submit documents online, get reviewed by admissions staff, and convert into enrolled students with auto-generated enrollment numbers, guardian links, and portal credentials.
2. **Academic & Schedule Core:** Departments, degree programs, batches, semesters, course offerings, and conflict-free timetables bind faculty, classrooms, and student rosters together.
3. **Live Virtual Classroom:** Faculty schedule classes directly into an integrated **in-app calendar** with **Google Meet** link generation, **Google Calendar** sync, **Jitsi** embedded rooms, PiP call overlay, and pre-class browser reminders.
4. **Attendance & Instant Guardian Rails:** Marking a student `ABSENT` in morning roll-call automatically dispatches WhatsApp/SMS alerts to linked guardians and logs every delivery in the Communication Outbox.
5. **Fee Ledger & Bank Reconciliation:** Multi-head fee structures (Tuition, Lab, Hostel, Transport) generate batch invoices, accept online **Razorpay** / **Stripe** payments with cryptographic **HMAC-SHA256** webhook verification, and print **58mm/80mm thermal POS receipts**.
6. **Exams, Transcripts & Accreditation:** Marks entry computes UGC CBCS 10-point SGPA/CGPA grades, generates QR-verifiable digital transcripts & hall tickets, and rolls up live **NAAC / NIRF** compliance metrics.

---

## Live Product Showcase

<table>
  <tr>
    <td width="50%">
      <strong>Admissions &amp; Inquiry Pipeline</strong><br />
      <sub>Track inquiries, document verification, merit decisions, and 1-click student onboarding.</sub><br /><br />
      <img src="frontend/public/screenshots/erp-admissions.png" alt="Admissions Pipeline" />
    </td>
    <td width="50%">
      <strong>360° Student Dossier &amp; Digital ID</strong><br />
      <sub>Unified profile linking academics, guardian contacts, documents, fees, and attendance.</sub><br /><br />
      <img src="frontend/public/screenshots/erp-student-profile.png" alt="Student Dossier" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Academics, Timetables &amp; Course Offerings</strong><br />
      <sub>Departments, programs, batches, faculty allocations, and collision-free scheduling.</sub><br /><br />
      <img src="frontend/public/screenshots/erp-academics.png" alt="Academics Management" />
    </td>
    <td width="50%">
      <strong>Daily Attendance &amp; Roster Analytics</strong><br />
      <sub>Slot-wise roll call, CSV register export, and automatic guardian absence triggers.</sub><br /><br />
      <img src="frontend/public/screenshots/erp-attendance.png" alt="Attendance Tracker" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Bursar Finance &amp; Fee Ledger</strong><br />
      <sub>Fee heads, batch invoicing, Razorpay checkout, offline payment queue, and thermal receipts.</sub><br /><br />
      <img src="frontend/public/screenshots/erp-finance.png" alt="Finance and Fee Ledger" />
    </td>
    <td width="50%">
      <strong>Examinations &amp; CBCS Gradebook</strong><br />
      <sub>Exam scheduling, marks entry, automated UGC 10-point grading, and verifiable transcripts.</sub><br /><br />
      <img src="frontend/public/screenshots/erp-exams.png" alt="Exam Manager" />
    </td>
  </tr>
</table>

---

## Portals & Role-Based Experience

EduPulse enforces strict role-based access control (RBAC) across every route and API controller:

| Role / Portal | Primary Workspace | What They Do |
| :--- | :--- | :--- |
| **SaaS Super Admin** | `/saas-admin` | Provision isolated tenant partitions, monitor shared vs. dedicated DB pools, suspend/restore tenants. |
| **Institution Admin** | `/dashboard` | Manage admissions, student directory, departments, compliance (NAAC/NIRF), audit logs, and white-label branding. |
| **Finance / Bursar** | `/dashboard/finance` | Configure fee structures, generate batch invoices, collect payments, reconcile Razorpay webhooks, and print POS receipts. |
| **Faculty** | `/dashboard/faculty` | Mark slot attendance, enter exam marks, launch Google Meet / Jitsi classrooms, sync Notion handouts, and apply for leave. |
| **Student** | `/portal` | View schedule, join live classes, download hall tickets & QR transcripts, check attendance %, and pay fees online. |
| **Parent / Guardian** | `/portal` | Monitor ward attendance, receive WhatsApp alerts, view fee statements, and pay dues directly. |

---

## The Journey So Far

EduPulse has evolved through deliberate, test-backed engineering milestones:

1. **Foundation — Unified Institutional Core:** Built the modular Spring Boot 3.3 backend (`73` controllers, `427` endpoints) and Flyway-managed relational schema (`97` tables, `131` JPA entities) covering Admissions, SIS, Academics, Attendance, Finance, HR/Payroll, Library, Transport, and Exams.
2. **Multi-Tenant SaaS & White-Label Branding:** Added tenant isolation (`TenantContext` / `TenantFilter`), self-service institution registration (`/register-institution`, `/onboard`), dynamic subdomain theme extraction (`useTenantTheme`), and dedicated DB migration controls.
3. **Connected Integrations:** Built live virtual classrooms with an integrated calendar, Google Calendar/Meet workflows & Jitsi PiP overlay, Razorpay + Stripe checkout with HMAC-SHA256 webhook verification, Notion study material reader, WhatsApp/SMS triggers, and an offline mutation sync queue (`offlineQueue.ts`) for unstable campus networks.
4. **Windows Desktop Edition (`Tauri v2`):** Wrapped the React frontend and Spring Boot JAR (`backend/institutional-erp-backend.jar`) into a native Windows x64 shell (`EduPulse-ERP-Desktop-v2.exe`) with bundled JRE 21, DPAPI-backed credential security, and zero-config sidecar startup.
5. **100-Commit Engineering Hardening Push:**
   - **100% TypeScript Migration:** Converted every `.js`/`.jsx` file in `frontend/src/` to strict `.ts`/`.tsx` (`allowJs: false`), eliminating `100+` lint warnings down to `14` warnings (`0` errors) in `oxlint`.
   - **Concurrency & Security Hardening:** Added JPA `@Version` optimistic locking (`V30` Flyway migration) on `StudentFee` and `Payment`, CSV formula-injection neutralization (`sanitizeCsvCell`), Spring Security + Nginx response headers (`X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS), and Hikari connection leak detection.
   - **Production DevOps & Pre-Flight Tooling:** Added multi-stage Dockerfiles, `docker-compose.prod.yml` with service healthchecks, GitHub Actions CI, and zero-dependency Python operational scripts (`check_env.py`, `db_migration_audit.py`, `edupulse_health_check.py`).
   - **845 Automated Tests:** `671` Java JUnit tests (`147` files), `165` Vitest tests (`42` runnable suites / `43` files), and `9` Python `unittest` cases (`3` files).

---

## Architecture & Tech Stack

```
┌───────────────────────────────────────────────────────────────────────────┐
│                         CLIENTS & DISTRIBUTION                            │
│  Web Browser (SPA / SaaS Subdomains)  │  Windows Desktop (Tauri v2 / Rust) │
└───────────────────┬───────────────────┴───────────────────┬───────────────┘
                    │ HTTPS / REST + JWT + X-Tenant-ID      │
┌───────────────────▼───────────────────────────────────────▼───────────────┐
│                 FRONTEND (React 19.2 · 100% TypeScript · Vite 8)          │
│  TanStack Query v5 · Zustand · Tailwind CSS · Radix UI · Recharts · Zod   │
│  Offline Mutation Queue · CSV Formula Protection · Dynamic Tenant Theming │
└───────────────────────────────────┬───────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼───────────────────────────────────────┐
│               BACKEND (Spring Boot 3.3.4 · Java 21 LTS · 73 Controllers)  │
│  Spring Security (JWT + RBAC) · Hibernate 6 Multi-Tenancy · JPA @Version  │
│  Flyway SQL Migrations (97 Tables) · Razorpay/Stripe · WhatsApp · S3      │
└───────────────────────────────────┬───────────────────────────────────────┘
                                    │
                    ┌───────────────┴───────────────┐
                    ▼                               ▼
          PostgreSQL 15+ (Prod)            H2 / Local File (Dev)
            + Redis 7 Cache                + Bundled JRE 21 (Desktop)
```

| Layer | Stack | Highlights |
| :--- | :--- | :--- |
| **Frontend** | React 19.2, TypeScript 6, Vite 8.3 | `100%` TypeScript (`allowJs: false`), TanStack Query v5, Zustand, Radix UI, Tailwind CSS, Recharts |
| **Desktop** | Tauri v2 (Rust), WebView2 | Native Windows x64 shell (`EduPulse-ERP-Desktop-v2.exe`), sidecar JAR lifecycle, bundled JRE 21 |
| **Backend** | Spring Boot 3.3.4, Java 21 LTS | `427` endpoint handlers across `73` controllers, JWT + RBAC, `@Version` optimistic locking |
| **Database** | PostgreSQL 15+ / H2 + Flyway | `97` Flyway-migrated tables, `131` JPA `@Entity` models, composite tenant indexes |
| **Integrations** | Razorpay, Stripe, Google Meet, Jitsi, Notion, WhatsApp, AWS S3 | HMAC-SHA256 webhooks, in-app calendar + live classroom PiP, offline sync queue |
| **DevOps & QA** | Docker Compose, Nginx, GitHub Actions, Python 3 | Multi-stage builds, `oxlint`, Vitest (`165`), JUnit (`671`), Python `unittest` (`9`) |

---

## Quickstart

### Prerequisites
- **Java 21** (JDK for development; bundled JRE 21 included in desktop release)
- **Node.js 20+** and **npm**
- **Rust / Cargo** *(only if rebuilding the Tauri `.exe`)*

### Option 1: Launch the Windows Desktop App
Double-click **`EduPulse-ERP-Desktop-v2.exe`** in the repository root. It automatically boots the bundled `backend/institutional-erp-backend.jar` sidecar on `http://localhost:8081` and opens the native desktop window.

To rebuild the desktop executable & portable archive from the latest source:
```powershell
.\backend\mvnw.cmd -f backend/pom.xml package -DskipTests -B
npm --prefix frontend run build
powershell -ExecutionPolicy Bypass -File installer/bundle-desktop-installer.ps1
```

### Option 2: Run Local Web Development Servers
```powershell
# Terminal 1 — Backend API (http://localhost:8081)
Set-Location backend
.\mvnw.cmd spring-boot:run

# Terminal 2 — Frontend Vite Dev Server (http://localhost:5173)
npm --prefix frontend run dev
```

### Option 3: Production Stack (Docker Compose)
```bash
python scripts/check_env.py --strict
python scripts/db_migration_audit.py
docker compose -f docker-compose.prod.yml up -d --build
python scripts/edupulse_health_check.py --retries 3 --json
```

---

## Demo Credentials

The sign-in page includes a 1-click **"Use Demo Login"** helper, or you can use these pre-seeded role accounts:

| Portal Role | Username | Password | Key Workflows |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `superadmin` | `Admin@123` | Multi-tenant control plane, data migration, audit trails |
| **Admin** | `admin` | `Admin@123` | Admissions, student directory, departments, NAAC/NIRF compliance |
| **Finance Manager** | `finance` | `Finance@123` | Fee structures, batch invoicing, student ledgers, POS receipts |
| **Faculty** | `faculty` | `Faculty@123` | Attendance roll call, gradebook entry, live classrooms, leaves |
| **Student** | `student` | `Student@123` | Schedule, live classes, hall tickets, transcripts, online fee payment |
| **Parent** | `parent` | `Parent@123` | Ward attendance, WhatsApp alert logs, fee statements & payment |

---

## Verification & Test Suites

```bash
# Frontend TypeScript check + production build
npm --prefix frontend run build

# Frontend linter (oxlint)
npm --prefix frontend run lint

# Frontend unit & component tests (Vitest: 165 tests)
npm --prefix frontend test -- --run

# Backend unit & integration tests (JUnit: 671 tests)
cd backend && ./mvnw test

# Python operational script tests (unittest: 9 tests)
python -m unittest discover -s scripts -v
```

---

## Project Structure

```text
Edupulse_ERP_desktop_v1.0-main/
├── backend/                     # Spring Boot 3.3 (Java 21) REST API & Flyway migrations
│   ├── src/main/java/           # 73 controllers, services, security, multi-tenancy, 131 entities
│   ├── src/main/resources/db/   # Flyway SQL migrations (97 tables)
│   ├── src/test/java/           # 147 test files (671 JUnit test methods)
│   ├── Dockerfile               # Multi-stage backend container
│   └── .env.example             # Production environment template
├── frontend/                    # React 19.2 + 100% TypeScript SPA
│   ├── src/                     # Pages, components, hooks, stores, API clients
│   ├── src/test/                # Vitest test suites (165 tests)
│   ├── public/screenshots/      # Product showcase screenshots
│   ├── Dockerfile               # Multi-stage Nginx frontend container
│   └── nginx.conf               # SPA routing, API proxy & security headers
├── src-tauri/                   # Tauri v2 (Rust) Windows desktop shell & sidecar manager
├── installer/                   # Windows release packaging scripts & NSIS installer config
├── scripts/                     # Python 3 pre-flight, Flyway audit & health-check utilities
├── docker-compose.prod.yml      # Production PostgreSQL, Redis, Backend & Frontend stack
└── EduPulse-ERP-Desktop-v2.exe  # Pre-built Windows x64 desktop executable
```
