<p align="center">
  <img src="frontend/public/logo.jpg" alt="EduPulse ERP Logo" width="96" />
</p>

<h1 align="center">EduPulse ERP</h1>

<p align="center">
  <strong>Unified Institutional Operating System · Multi-Tenant Cloud SaaS &amp; Windows Desktop Suite</strong><br />
  <em>From first admission inquiry to verified graduation transcript — one connected academic, financial, operational, and compliance backbone.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/API_Endpoints-427_Handlers_(73_Controllers)-065f46?style=for-the-badge" alt="427 API Endpoints" />
  <img src="https://img.shields.io/badge/Database-97_Flyway_Tables_|_131_Entities-047857?style=for-the-badge" alt="97 Database Tables" />
  <img src="https://img.shields.io/badge/Migrations-V1_to_V30_PostgreSQL_RLS-064e3b?style=for-the-badge" alt="Flyway V1-V30" />
  <img src="https://img.shields.io/badge/Tests-845_Cases_(Java_+_Vitest_+_Python)-0d9488?style=for-the-badge" alt="845 Tests" />
  <img src="https://img.shields.io/badge/Frontend-React_19_|_100%25_TypeScript-2563eb?style=for-the-badge" alt="React 19 + 100% TypeScript" />
  <img src="https://img.shields.io/badge/Backend-Spring_Boot_3.3_|_Java_21-15803d?style=for-the-badge" alt="Spring Boot 3.3 + Java 21" />
  <img src="https://img.shields.io/badge/Desktop-Tauri_v2_(Rust)_|_Windows_x64-b45309?style=for-the-badge" alt="Tauri v2 Windows Desktop" />
</p>

<p align="center">
  <img src="frontend/public/screenshots/erp-dashboard.png" alt="EduPulse ERP Institutional Dashboard" width="960" />
</p>

---

## Table of Contents

1. [Why EduPulse Exists](#1-why-edupulse-exists)
2. [The EduPulse Effect: Connected Campus Lifecycle](#2-the-edupulse-effect-connected-campus-lifecycle)
3. [Live Product Showcase](#3-live-product-showcase)
4. [Role-Based Portals & Workspaces](#4-role-based-portals--workspaces)
5. [Complete Module & Domain Catalog (28 Backend Packages · 75+ UI Pages)](#5-complete-module--domain-catalog)
6. [Live Integrations & Offline-First Resilience](#6-live-integrations--offline-first-resilience)
7. [Multi-Tenant SaaS, White-Labeling & Security Architecture](#7-multi-tenant-saas-white-labeling--security-architecture)
8. [Database Evolution: Flyway V1 to V30 (97 Tables · 131 Entities)](#8-database-evolution-flyway-v1-to-v30)
9. [Windows Desktop Edition (Tauri v2 + Bundled JRE 21)](#9-windows-desktop-edition-tauri-v2--bundled-jre-21)
10. [The Engineering Journey So Far](#10-the-engineering-journey-so-far)
11. [System Architecture & Tech Stack](#11-system-architecture--tech-stack)
12. [Quickstart: Desktop, Web Dev, & Production Docker](#12-quickstart-desktop-web-dev--production-docker)
13. [Demo Credentials](#13-demo-credentials)
14. [Testing, Linting & Operational Tooling](#14-testing-linting--operational-tooling)
15. [Project Directory Map](#15-project-directory-map)

---

## 1. Why EduPulse Exists

Most colleges, schools, and universities still operate on fragmented software:
- **Admissions** live in spreadsheets and Google Forms.
- **Attendance** is marked on paper registers and typed in weeks later.
- **Fees & Accounting** run on isolated desktop billing tools with manual bank reconciliation.
- **Live Classes** happen in external meeting links with no timetable or attendance linkage.
- **Accreditation (NAAC / NIRF)** requires weeks of manual data stitching across departments.

**EduPulse ERP** eliminates that fragmentation with a **single connected campus graph**. Every entity—applicant, student, guardian, faculty member, course offering, timetable slot, attendance mark, fee invoice, Razorpay webhook, exam result, hostel bed, library book, and transport pass—lives in one multi-tenant relational backbone.

And because Indian institutions operate across both cloud-connected campuses and low-connectivity administrative offices, EduPulse ships in **two synchronized form factors from one codebase**:
1. **Multi-Tenant Cloud SaaS** — isolated tenant partitions, custom `*.edupulseerp.in` subdomain branding, Stripe/Razorpay SaaS billing, and PostgreSQL Row-Level Security (RLS).
2. **Native Windows Desktop Edition (`EduPulse-ERP-Desktop-v2.exe`)** — a Tauri v2 (Rust) + WebView2 native shell bundling a self-contained Spring Boot JAR and modular Java 21 JRE for zero-dependency offline-capable campus deployments.

---

## 2. The EduPulse Effect: Connected Campus Lifecycle

In EduPulse, modules do not sit in silos—every operational action triggers downstream updates automatically:

```mermaid
flowchart LR
    A["1. Public Admissions & Inquiry"] --> B["2. Guided Onboarding & Student Dossier"]
    B --> C["3. Programs, Batches & Timetable"]
    C --> D["4. Live Classroom (Google Meet / Calendar / Jitsi)"]
    C --> E["5. Daily Attendance & WhatsApp Guardian Alerts"]
    B --> F["6. Fee Structures, Batch Invoices & Razorpay / Stripe"]
    D --> G["7. Exams, UGC CBCS Grading & QR Transcripts"]
    F --> H["8. NAAC / NIRF Compliance & Immutable Audit Ledger"]
    G --> H
```

1. **Inquiry → Verified Applicant → Enrolled Student:** Prospective students submit applications online (`/public-admissions`), track status in `/applicant-dashboard`, pass document verification, and convert via 1-click onboarding (`OnboardStudentDialog`) into active student profiles with auto-generated enrollment IDs, guardian links, and portal logins.
2. **Academic Curricula & Conflict-Free Timetables:** Departments, degree programs, batches, semesters, and course offerings connect faculty and student sections into collision-free timetables (`TimetableManager`).
3. **In-App Calendar & Live Virtual Classrooms:** Faculty schedule sessions in an integrated calendar (`VirtualClassroom`) with **Google Meet** link generation, **Google Calendar** sync, **Jitsi** embedded rooms, persistent Picture-in-Picture (PiP) call overlay (`ClassroomCallOverlay`), and pre-class browser notifications.
4. **Roll Call → Instant Guardian WhatsApp Alerts:** Marking a student `ABSENT` during morning roll call (`AttendanceTracker`, `FacultyAttendance`) automatically dispatches guardian alerts and records delivery telemetry in `CommunicationOutboxDrawer`.
5. **Fee Structures → Batch Invoicing → Bank Reconciliation:** Multi-head fee structures (`FeeManager`) generate batch invoices, collect payments via **Razorpay** or **Stripe** (with cryptographic **HMAC-SHA256** webhook verification and idempotency keys), queue offline cash/cheque collections (`offlineQueue.ts`), and print **58mm/80mm thermal POS receipts**.
6. **Exams → UGC CBCS Grading → QR-Verifiable Transcripts:** Marks entry (`ExamManager`) computes 10-point UGC CBCS letter grades (`O`, `A+`, `A`, `B+`, `B`, `C`, `P`, `F`), SGPA/CGPA, issues hall tickets (`StudentExamPortal`), and renders QR-verifiable transcripts (`TranscriptViewer`, `/verify`).
7. **Compliance & Governance:** Real-time **NAAC Criteria** & **NIRF** metrics (`ComplianceDashboard`), immutable mutation logs (`AuditLogs`), and high-throughput CSV data migration (`DataMigration`) keep institutional leadership audit-ready every day.

---

## 3. Live Product Showcase

<table>
  <tr>
    <td width="50%">
      <strong>Admissions &amp; Inquiry Pipeline</strong><br />
      <sub>Manage inquiries, document verification, merit decisions, and 1-click student onboarding.</sub><br /><br />
      <img src="frontend/public/screenshots/erp-admissions.png" alt="Admissions Pipeline" />
    </td>
    <td width="50%">
      <strong>Student Directory &amp; Registry</strong><br />
      <sub>Filterable campus roster with enrollment IDs, program tags, and instant profile drill-down.</sub><br /><br />
      <img src="frontend/public/screenshots/erp-students.png" alt="Student Directory" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>360° Student Dossier &amp; Digital ID</strong><br />
      <sub>Unified student view linking academics, guardian contacts, document vault, fees, and attendance.</sub><br /><br />
      <img src="frontend/public/screenshots/erp-student-profile.png" alt="Student Dossier" />
    </td>
    <td width="50%">
      <strong>Academics, Programs &amp; Course Offerings</strong><br />
      <sub>Departments, degree programs, batches, faculty allocations, and CBCS offerings.</sub><br /><br />
      <img src="frontend/public/screenshots/erp-academics.png" alt="Academics Management" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Daily Attendance &amp; Roster Analytics</strong><br />
      <sub>Slot-wise roll call, formula-safe CSV register export, and automatic guardian absence alerts.</sub><br /><br />
      <img src="frontend/public/screenshots/erp-attendance.png" alt="Attendance Tracker" />
    </td>
    <td width="50%">
      <strong>Bursar Finance &amp; Fee Ledger</strong><br />
      <sub>Multi-head fee structures, batch invoicing, Razorpay checkout, and 58mm/80mm thermal receipts.</sub><br /><br />
      <img src="frontend/public/screenshots/erp-finance.png" alt="Finance and Fee Ledger" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Examinations &amp; CBCS Gradebook</strong><br />
      <sub>Exam scheduling, marks entry, automated UGC 10-point grading, and verifiable transcripts.</sub><br /><br />
      <img src="frontend/public/screenshots/erp-exams.png" alt="Exam Manager" />
    </td>
    <td width="50%">
      <strong>Live Classroom &amp; Fleet Operations</strong><br />
      <sub>Integrated Google Meet / Jitsi classrooms alongside GPS campus transport &amp; RFID manifests.</sub><br /><br />
      <img src="frontend/public/integrations/live-class.jpg" alt="Live Classroom Integration" />
    </td>
  </tr>
</table>

---

## 4. Role-Based Portals & Workspaces

Every user signs in through a unified, white-label-aware portal (`/login`) with strict JWT + RBAC enforcement:

| Portal / Role | Entry Route | Key Capabilities |
| :--- | :--- | :--- |
| **SaaS Super Admin** | `/saas-admin`, `/super-admin` | Provision new tenant workspaces, inspect shared-pool vs. dedicated DB infrastructure, migrate enterprise tenants, suspend/restore access (`SaaSTenantDashboard`). |
| **Institution Admin** | `/dashboard` | Admissions funnel, student/guardian/faculty directories, academic setup, NAAC/NIRF compliance (`ComplianceDashboard`), immutable `AuditLogs`, `DataMigration`, white-label branding (`InstitutionProfile`). |
| **Finance / Bursar** | `/dashboard/finance` | Fee heads, fee structures, batch invoice generation (`FeeManager`), student fee ledgers (`StudentLedger`), Razorpay/Stripe settlement, scholarships & general ledger (`AccountingScholarshipsManager`). |
| **Faculty** | `/dashboard/faculty` | Assigned sections (`FacultySections`), daily roll call (`FacultyAttendance`), exam marks entry (`ExamManager`), live classes (`VirtualClassroom`), Notion study handouts (`AcademicMaterialView`), leave requests (`LeaveManager`). |
| **Student** | `/portal` | Student dashboard (`StudentDashboard`), exam portal & hall tickets (`StudentExamPortal`), grades & transcripts, personal timetable, online `FeeCenter` & `StudentFeeLedger`. |
| **Parent / Guardian** | `/portal` / `/parent` | Ward attendance & fee dues monitoring (`ParentDashboard`), direct online fee payments, WhatsApp alert history. |
| **Public & Onboarding** | `/`, `/register-institution`, `/onboard`, `/public-admissions`, `/verify` | Marketing website, 14-day trial workspace registration, guided tenant onboarding, public admissions portal, and QR transcript/credential verification. |

---

## 5. Complete Module & Domain Catalog

EduPulse spans **28 backend Java domain packages** (`73` controllers, `427` HTTP endpoint handlers) and **75+ frontend TypeScript pages**:

### A. Academic & Curricular Core
- **Backend packages:** `academic`, `department`, `faculty`, `examination`
- **Frontend pages:** `Academics.tsx`, `DepartmentsList.tsx`, `CourseManager.tsx`, `TimetableManager.tsx`, `ExamManager.tsx`, `ExamOpsManager.tsx`, `TranscriptViewer.tsx`, `FacultyDashboard.tsx`, `FacultySections.tsx`
- **Capabilities:** Departments, degree programs, academic years, batches, semesters, course catalog, course offerings, faculty allocations, weekly timetables, exam scheduling, marks entry, UGC CBCS 10-point GPA calculation, graduation clearances, and QR-verifiable transcripts.

### B. Student Information System (SIS) & Admissions
- **Backend packages:** `admission`, `student`, `guardian`, `parents`
- **Frontend pages:** `PublicAdmissions.tsx`, `ApplicantDashboard.tsx`, `Admissions.tsx`, `EnrollStudent.tsx`, `StudentsList.tsx`, `StudentProfile.tsx`, `GuardiansList.tsx`, `ParentDashboard.tsx`
- **Capabilities:** Public inquiry & application intake, document upload/verification (`TENTH_MARKSHEET`, `TWELFTH_MARKSHEET`, `PHOTOGRAPH`, etc.), merit decisions, automated credential disclosure, 360° student dossier, guardian linking, and student photo management.

### C. Finance, Accounting & SaaS Subscriptions
- **Backend packages:** `finance`, `subscription`
- **Frontend pages:** `FinanceDashboard.tsx`, `FinanceDashboardHome.tsx`, `FeeManager.tsx`, `StudentLedger.tsx`, `AccountingScholarshipsManager.tsx`, `FeeCenter.tsx`, `StudentFeeLedger.tsx`, `BillingDashboard.tsx`, `TenantBillingSettings.tsx`, `CheckoutSuccess.tsx`, `CheckoutCancel.tsx`, `PaymentSuccess.tsx`, `PaymentCancelled.tsx`, `SubscriptionLockout.tsx`
- **Capabilities:** Multi-head fee structures, concessions/scholarships, 1-click batch invoicing, JPA `@Version` optimistic locking (`V30`) preventing double-spend race conditions, Razorpay & Stripe checkout + webhooks, payment idempotency (`V5`), thermal POS receipt printing, and SaaS subscription lifecycle management.

### D. Campus Operations & Enterprise Suite
- **Backend packages:** `enterprise`, `library`, `campus`, `infrastructure`
- **Frontend pages:** `AttendanceTracker.tsx`, `Attendance.tsx`, `FacultyAttendance.tsx`, `LibraryManager.tsx`, `TransportManager.tsx`, `HostelManager.tsx`, `ProcurementManager.tsx`, `AssetManager.tsx`, `ResearchManager.tsx`, `PlacementManager.tsx`, `AlumniManager.tsx`, `GovernanceOpsManager.tsx`, `SecurityOpsManager.tsx`, `LeaveManager.tsx`, `PayrollDashboard.tsx`
- **Capabilities:** Daily attendance & cumulative detention tracking, ISBN library circulation & overdue fines, transport fleet & route/seat manifests, hostel room allocations, procurement & inventory, fixed assets, research grants, campus placements & alumni directory, HR leave approvals, payroll slips, and campus security/access ops.

### E. Platform, Communication & Compliance
- **Backend packages:** `auth`, `admin`, `communication`, `notification`, `report`, `multitenancy`, `institution`, `disaster_recovery`, `devjson`, `security`, `config`, `common`
- **Frontend pages:** `RegisterInstitution.tsx`, `RegistrationSuccess.tsx`, `OnboardingFlow.tsx`, `SaaSTenantDashboard.tsx`, `SuperAdminDashboard.tsx`, `AdminUsersList.tsx`, `InstitutionsList.tsx`, `CampusesList.tsx`, `InstitutionProfile.tsx`, `AuditLogs.tsx`, `ComplianceDashboard.tsx`, `DataMigration.tsx`, `PublicVerification.tsx`, `Login.tsx`, `ForgotPassword.tsx`, `ResetPassword.tsx`
- **Capabilities:** Self-service tenant provisioning, dynamic subdomain theming, WhatsApp/SMS trigger outbox, NAAC/NIRF statutory reports, RFC 4180 CSV bulk migration, immutable audit logs, and disaster recovery hooks.

---

## 6. Live Integrations & Offline-First Resilience

| Integration | Where It Lives | How It Works |
| :--- | :--- | :--- |
| **In-App Calendar + Google Meet + Jitsi** | `VirtualClassroom.tsx`, `ClassroomCallOverlay.tsx`, `VideoContext.tsx` | Faculty create class events in an in-app monthly/list calendar, auto-generate Google Meet links, sync to Google Calendar, or launch embedded Jitsi rooms with persistent Picture-in-Picture (PiP) across navigation and browser notification reminders. |
| **Razorpay & Stripe Gateways** | `FeeCenter.tsx`, `BillingDashboard.tsx`, `TenantBillingSettings.tsx`, backend webhook controllers | Bank-grade checkout modals with server-side **HMAC-SHA256** webhook verification (`payment.captured`, `order.paid`), idempotency keys (`V5`), and instant ledger settlement. |
| **Notion Study Handouts** | `AcademicMaterialView.tsx` | Synchronized faculty lecture notes and CBCS reading lists rendered as structured Notion blocks with search filtering and Markdown export. |
| **WhatsApp & SMS Triggers** | `CommunicationOutboxDrawer.tsx`, `AttendanceTracker.tsx`, `ExamManager.tsx` | Automated absence alerts, fee reminders, and hall ticket dispatches with `wa.me` links and delivery logs. |
| **AWS S3 / Local Document Vault** | `S3StorageService.java`, `StudentProfile.tsx` | Configurable cloud S3 bucket or local `/app/uploads` document storage for student dossiers and institution logos. |
| **Offline Mutation Queue** | `offlineQueue.ts`, `useOfflineQueue.ts`, `OfflineSyncBadge.tsx` | Queues offline mutations in `localStorage`, monitors backend health via `useConnectivity`, and replays mutations in strict FIFO order when connectivity returns. |

---

## 7. Multi-Tenant SaaS, White-Labeling & Security Architecture

### Multi-Tenancy & Isolation
- **Tenant Context Propagation:** Every API request carries JWT claims + `X-Tenant-ID`, resolved by `TenantFilter` / `TenantContextFilter` and enforced across Hibernate 6 queries.
- **PostgreSQL Row-Level Security (RLS):** `V15__enable_postgres_rls_tenant_tables.sql` enables database-level tenant isolation policies alongside `V10`–`V18` tenant registry and identity migrations.
- **Shared Pool vs. Dedicated DB:** Super Admins can inspect tenant infrastructure in `SaaSTenantDashboard` and trigger migration to dedicated infrastructure.

### Dynamic White-Label Branding
- Subdomain detection (`useTenantTheme`) resolves tenant branding on `/login` and across dashboards.
- Client-side color extraction (`colorExtractor.ts`) derives primary, secondary, and dark-background palettes directly from an institution's uploaded logo (`InstitutionProfile`).

### Security & Concurrency Hardening
- **Stateless JWT + RBAC:** Spring Security filter chain (`SecurityConfig`, `JwtAuthenticationFilter`) with role-gated endpoints and public allowlists strictly scoped to auth, admissions intake, verification, and SaaS onboarding.
- **HTTP Security Headers:** Configured on both Spring Security (`SecurityHeadersTest`) and Nginx (`frontend/nginx.conf`): `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and HSTS.
- **Optimistic Locking (`V30`):** JPA `@Version` columns on `StudentFee` and `Payment` prevent concurrent double-payments or stale invoice overwrites.
- **CSV Formula Injection Protection:** `sanitizeCsvCell` and `exportToCsv` (`formatters.ts`) neutralize leading `=`, `+`, `-`, `@`, `\t`, and `\r` characters across all tabular exports.

---

## 8. Database Evolution: Flyway V1 to V30

EduPulse manages **97 unique SQL tables** and **131 JPA `@Entity` classes** across **30 versioned Flyway migrations** (`backend/src/main/resources/db/migration/`):

| Migration Range | Milestone |
| :--- | :--- |
| `V1` – `V4` | Baseline ERP schema, persistent user management, faculty foreign keys, domain-entity user linking |
| `V5` – `V9` | Payment idempotency keys, guardian-user links, schema completions, notifications table, student photo storage |
| `V10` – `V15` | Tenant registry, `tenant_id` columns across core/auth/academic/student/admission/finance/attendance, **PostgreSQL RLS** |
| `V16` – `V20` | Subscription & billing tables, tenant branding, tenant identity fixes, performance indices, public leads table |
| `V21` – `V26` | Enterprise campus modules: Hostels, Procurement & Inventory, Assets, Research Grants, Placement & Alumni, Governance & Student Ops |
| `V27` – `V30` | Accounting & Scholarships, Exam Ops & Graduation, Security & Access Ops, **JPA `@Version` optimistic locking & composite tenant indexes** |

---

## 9. Windows Desktop Edition (Tauri v2 + Bundled JRE 21)

The native desktop edition (`EduPulse-ERP-Desktop-v2.exe`) provides a zero-configuration Windows 10/11 experience:
- **Rust + WebView2 Shell (`src-tauri/`):** Lightweight native executable with hardware-accelerated Chromium rendering and Windows DPAPI-backed credential vaulting.
- **Managed Spring Boot Sidecar:** Automatically locates `backend/institutional-erp-backend.jar` and launches it using the bundled modular Java 21 runtime (`jre/`, `59.38 MB` generated via `jlink`), terminating cleanly on window exit.
- **Portable & Installer Packaging (`installer/`):** `bundle-desktop-installer.ps1` compiles the release binary, assembles `dist-installer/EduPulse-ERP-v2.1.0-Windows-x64`, supports NSIS (`edupulse_installer.nsi`), and packages a portable zero-dependency `.zip` (`EduPulse-ERP-Desktop-v2.1.0-Windows-x64.zip`).

---

## 10. The Engineering Journey So Far

1. **Phase 1 — Unified Institutional Backbone:** Built the 28-domain Spring Boot 3.3 backend (`427` API handlers) and Flyway schema (`V1`–`V30`, `97` tables) with full role-based portals.
2. **Phase 2 — Multi-Tenant SaaS & White-Labeling:** Added tenant partitioning, PostgreSQL RLS, self-service tenant registration (`/register-institution`, `/onboard`), and dynamic logo-driven theming.
3. **Phase 3 — Live Classroom & Payment Integrations:** Integrated Google Meet / Google Calendar / Jitsi virtual classrooms, Razorpay & Stripe webhooks, Notion handouts, WhatsApp alerts, and the offline sync queue.
4. **Phase 4 — Windows Desktop Sidecar Edition:** Built the Tauri v2 + Rust native desktop wrapper with bundled JRE 21 and automated release packaging (`EduPulse-ERP-Desktop-v2.exe`).
5. **Phase 5 — 100-Commit Production Hardening Push:**
   - Migrated **100% of `frontend/src/`** from `.js`/`.jsx` to strict TypeScript (`.ts`/`.tsx`, `allowJs: false`).
   - Reduced `oxlint` warnings from `118` down to `15` (`0` errors), fixing React Compiler purity, hook dependency, and effect cascading warnings.
   - Added production multi-stage Dockerfiles (`backend/Dockerfile`, `frontend/Dockerfile`), `docker-compose.prod.yml` with healthchecks, Nginx security headers, Spring Security response headers, and JPA `@Version` optimistic locking.
   - Built zero-dependency Python 3 pre-flight tooling (`check_env.py`, `db_migration_audit.py`, `edupulse_health_check.py`) with GitHub Actions CI.
   - Expanded automated test coverage to **845 test cases** (`671` JUnit + `165` Vitest + `9` Python `unittest`) and redesigned `/register-institution` + `/register-success` with `ApiResponse` unwrapping.

---

## 11. System Architecture & Tech Stack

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
┌───────────────────▼───────────────────────────────────────────────────────┐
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

---

## 12. Quickstart: Desktop, Web Dev, & Production Docker

### Prerequisites
- **Java 21** (JDK for development; bundled JRE 21 included in desktop release)
- **Node.js 20+** and **npm**
- **Rust / Cargo** *(only when compiling `src-tauri`)*
- **Python 3.10+** *(optional, for pre-flight & migration audit scripts)*

### Option A: Launch the Pre-Built Windows Desktop App
Double-click **`EduPulse-ERP-Desktop-v2.exe`** in the repository root. It automatically boots `backend/institutional-erp-backend.jar` on `http://localhost:8081` and opens the native desktop window.

To rebuild the desktop executable & portable archive from the latest source:
```powershell
.\backend\mvnw.cmd -f backend/pom.xml package -DskipTests -B
npm --prefix frontend run build
powershell -ExecutionPolicy Bypass -File installer/bundle-desktop-installer.ps1
```

### Option B: Run Local Web Development Servers
```powershell
# Terminal 1 — Backend API (http://localhost:8081)
Set-Location backend
.\mvnw.cmd spring-boot:run

# Terminal 2 — Frontend Vite Dev Server (http://localhost:5173)
npm --prefix frontend run dev
```

### Option C: Production Stack (Docker Compose)
```bash
cp backend/.env.example .env
python scripts/check_env.py --strict
python scripts/db_migration_audit.py
docker compose -f docker-compose.prod.yml up -d --build
python scripts/edupulse_health_check.py --retries 3 --json
```

---

## 13. Demo Credentials

The sign-in page includes a 1-click **"Use Demo Login"** helper, or you can sign in with any of these pre-seeded role accounts:

| Portal Role | Username | Password | Core Workflows |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `superadmin` | `Admin@123` | Multi-tenant control plane, data migration, audit trails |
| **Admin** | `admin` | `Admin@123` | Admissions, student directory, departments, NAAC/NIRF compliance |
| **Finance Manager** | `finance` | `Finance@123` | Fee structures, batch invoicing, student ledgers, POS receipts |
| **Faculty** | `faculty` | `Faculty@123` | Attendance roll call, gradebook entry, live classrooms, leaves |
| **Student** | `student` | `Student@123` | Schedule, live classes, hall tickets, transcripts, online fee payment |
| **Parent** | `parent` | `Parent@123` | Ward attendance, WhatsApp alert logs, fee statements & payment |

---

## 14. Testing, Linting & Operational Tooling

```bash
# Frontend TypeScript check + production bundle
npm --prefix frontend run build

# Frontend linter (oxlint)
npm --prefix frontend run lint

# Frontend unit & component tests (Vitest: 165 tests)
npm --prefix frontend test -- --run

# Backend unit & integration tests (JUnit: 671 tests across 147 files)
cd backend && ./mvnw test

# Python operational script tests (unittest: 9 tests)
python -m unittest discover -s scripts -v

# Operational pre-flight scripts
python scripts/check_env.py --strict
python scripts/db_migration_audit.py
python scripts/edupulse_health_check.py --retries 3 --json
```

---

## 15. Project Directory Map

```text
Edupulse_ERP_desktop_v1.0-main/
├── backend/                          # Spring Boot 3.3 (Java 21) REST API
│   ├── src/main/java/com/erp/        # 28 domain packages, 73 controllers (427 handlers), 131 entities
│   ├── src/main/resources/db/        # Flyway SQL migrations V1..V30 (97 tables)
│   ├── src/test/java/                # 147 JUnit test files (671 test methods)
│   ├── Dockerfile                    # Multi-stage backend container
│   ├── .env.example                  # Production environment template
│   └── institutional-erp-backend.jar # Bundled desktop sidecar JAR
├── frontend/                         # React 19.2 + 100% TypeScript SPA
│   ├── src/pages/                    # 75+ pages across Admin, Finance, Faculty, Student, Parent & Marketing
│   ├── src/components/               # Shared UI primitives, modals, drawers, classroom & chart widgets
│   ├── src/hooks/                    # TanStack Query hooks, connectivity, tenant theming, offline queue
│   ├── src/api/                      # Typed Axios service clients
│   ├── src/test/                     # 43 Vitest files (165 tests)
│   ├── public/screenshots/           # Product showcase screenshots
│   ├── Dockerfile                    # Multi-stage Nginx frontend container
│   └── nginx.conf                    # SPA routing, /api proxy, 15MB upload limit & security headers
├── src-tauri/                        # Tauri v2 (Rust) Windows desktop shell & sidecar manager
├── installer/                        # Windows release packaging scripts & NSIS installer config
├── scripts/                          # Python 3 pre-flight, Flyway audit & health-check utilities
├── docker-compose.prod.yml           # Production PostgreSQL, Redis, Backend & Frontend stack
└── EduPulse-ERP-Desktop-v2.exe       # Pre-built Windows x64 desktop executable
```
