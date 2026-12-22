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

1. [Why EduPulse Exists & Product Philosophy](#1-why-edupulse-exists--product-philosophy)
2. [The EduPulse Effect: Connected Campus Lifecycle](#2-the-edupulse-effect-connected-campus-lifecycle)
3. [Live Product Showcase](#3-live-product-showcase)
4. [Role-Based Portals & Workspaces](#4-role-based-portals--workspaces)
5. [Codebase Scale & Verified Metrics](#5-codebase-scale--verified-metrics)
6. [The Engineering Journey So Far](#6-the-engineering-journey-so-far)
7. [System Architecture & Multi-Tenancy](#7-system-architecture--multi-tenancy)
8. [Live Integrations & Offline-First Resilience](#8-live-integrations--offline-first-resilience)
9. [Quickstart, Production Docker & Demo Credentials](#9-quickstart-production-docker--demo-credentials)
10. [Hierarchical Backend API & Controller Reference (73 Controllers · 427 Handlers)](#10-hierarchical-backend-api--controller-reference)
11. [Hierarchical Database Schema: Flyway V1–V30 (97 Tables)](#11-hierarchical-database-schema-flyway-v1v30)
12. [Hierarchical JPA Domain Entity Catalog (131 Entities)](#12-hierarchical-jpa-domain-entity-catalog)
13. [Hierarchical Frontend Architecture (78 Pages · 79 Components · Hooks · Services)](#13-hierarchical-frontend-architecture)
14. [Windows Desktop Shell (Tauri v2 / Rust) & Packaging](#14-windows-desktop-shell-tauri-v2--rust--packaging)
15. [Complete Automated Test Catalog (193 Files · 845 Test Cases)](#15-complete-automated-test-catalog)
16. [Hierarchical Backend Service & Business Logic Layer](#16-hierarchical-backend-service--business-logic-layer)
17. [Hierarchical JPA Repository & Data Access Layer](#17-hierarchical-jpa-repository--data-access-layer)
18. [Backend DTO & Contract Layer](#18-backend-dto--contract-layer)
19. [Frontend Route Map (`frontend/src/App.tsx`)](#19-frontend-route-map-frontendsrcapptsx)
20. [Complete SQL Table & Column Reference (Flyway V1–V30)](#20-complete-sql-table--column-reference-flyway-v1v30)

---

## 1. Why EduPulse Exists & Product Philosophy

Most educational institutions operate on fragmented tools: spreadsheets for admissions, paper registers for attendance, isolated desktop billing software for fees, external video links for classes, and weeks of manual data stitching for NAAC/NIRF accreditation.

**EduPulse ERP** replaces that fragmentation with **one connected campus graph**. Every entity — applicant, student, guardian, faculty member, department, degree program, batch, semester, course offering, timetable slot, attendance mark, fee invoice, Razorpay/Stripe transaction, exam result, hostel bed, library book, research grant, and transport seat — lives in one multi-tenant relational backbone.

EduPulse ships in **two synchronized form factors from a single codebase**:
- **Multi-Tenant Cloud SaaS:** Isolated tenant partitions, PostgreSQL Row-Level Security (`V15`), custom `*.edupulseerp.in` subdomain branding (`useTenantTheme`), and Razorpay/Stripe SaaS subscription billing.
- **Zero-Dependency Windows Desktop Edition (`EduPulse-ERP-Desktop-v2.exe`):** A native **Tauri v2 (Rust) + WebView2** desktop shell bundling a self-contained Spring Boot JAR (`backend/institutional-erp-backend.jar`) and modular **Java 21 JRE** (`jre/`), providing sub-50ms local responsiveness and Windows DPAPI-backed security.

---

## 2. The EduPulse Effect: Connected Campus Lifecycle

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

1. **Admissions Intake → Student Onboarding:** Applicants submit applications on `/public-admissions`, track status in `/applicant-dashboard`, pass document verification, and convert via 1-click onboarding (`OnboardStudentDialog`) into enrolled students with auto-generated enrollment numbers, guardian links, and portal logins.
2. **Academic Curricula & Conflict-Free Timetables:** Departments, degree programs, academic years, batches, semesters, and course offerings bind faculty and sections into collision-free schedules (`TimetableManager`).
3. **Integrated Calendar & Live Classrooms:** Faculty create lecture events in an integrated in-app calendar (`VirtualClassroom`), generate **Google Meet** links, sync to **Google Calendar**, or launch embedded **Jitsi** classrooms with persistent Picture-in-Picture (`ClassroomCallOverlay`) and pre-class notifications.
4. **Daily Attendance → Instant Guardian WhatsApp Alerts:** Marking a student `ABSENT` in `AttendanceTracker` or `FacultyAttendance` dispatches automated guardian alerts and logs every message in `CommunicationOutboxDrawer`.
5. **Fee Structures → Batch Invoicing → Bank Reconciliation:** Multi-head fee structures (`FeeManager`) generate batch invoices, collect online **Razorpay** / **Stripe** payments with cryptographic **HMAC-SHA256** webhook verification and idempotency keys (`V5`), queue offline mutations (`offlineQueue.ts`), and print **58mm/80mm thermal POS receipts**.
6. **Exams → UGC CBCS Grading → QR Transcripts:** Marks entry (`ExamManager`) computes 10-point UGC CBCS letter grades (`O`, `A+`, `A`, `B+`, `B`, `C`, `P`, `F`), SGPA/CGPA, issues hall tickets (`StudentExamPortal`), and renders QR-verifiable transcripts (`TranscriptViewer`, `/verify`).
7. **Statutory Compliance & Audit Ledger:** Real-time **NAAC** and **NIRF** metrics (`ComplianceDashboard`), immutable mutation audit trails (`AuditLogs`), and RFC 4180 CSV bulk migration (`DataMigration`) keep institutional leadership audit-ready.

---

## 3. Live Product Showcase

<table>
  <tr>
    <td width="50%"><strong>Admissions &amp; Inquiry Pipeline</strong><br /><sub>Track inquiries, document verification, merit decisions, and 1-click onboarding.</sub><br /><br /><img src="frontend/public/screenshots/erp-admissions.png" alt="Admissions Pipeline" /></td>
    <td width="50%"><strong>Student Directory &amp; Registry</strong><br /><sub>Filterable campus roster with enrollment IDs and instant profile drill-down.</sub><br /><br /><img src="frontend/public/screenshots/erp-students.png" alt="Student Directory" /></td>
  </tr>
  <tr>
    <td width="50%"><strong>360° Student Dossier &amp; Digital ID</strong><br /><sub>Unified student view linking academics, guardians, documents, fees, and attendance.</sub><br /><br /><img src="frontend/public/screenshots/erp-student-profile.png" alt="Student Dossier" /></td>
    <td width="50%"><strong>Academics, Programs &amp; Course Offerings</strong><br /><sub>Departments, degree programs, batches, faculty allocations, and CBCS offerings.</sub><br /><br /><img src="frontend/public/screenshots/erp-academics.png" alt="Academics Management" /></td>
  </tr>
  <tr>
    <td width="50%"><strong>Daily Attendance &amp; Roster Analytics</strong><br /><sub>Slot-wise roll call, formula-safe CSV export, and guardian absence triggers.</sub><br /><br /><img src="frontend/public/screenshots/erp-attendance.png" alt="Attendance Tracker" /></td>
    <td width="50%"><strong>Bursar Finance &amp; Fee Ledger</strong><br /><sub>Multi-head fee structures, batch invoicing, Razorpay checkout, and POS receipts.</sub><br /><br /><img src="frontend/public/screenshots/erp-finance.png" alt="Finance and Fee Ledger" /></td>
  </tr>
  <tr>
    <td width="50%"><strong>Examinations &amp; CBCS Gradebook</strong><br /><sub>Exam scheduling, marks entry, automated 10-point grading, and transcripts.</sub><br /><br /><img src="frontend/public/screenshots/erp-exams.png" alt="Exam Manager" /></td>
    <td width="50%"><strong>Live Classroom &amp; Campus Fleet Ops</strong><br /><sub>Google Meet / Jitsi classrooms alongside GPS fleet telemetry &amp; RFID manifests.</sub><br /><br /><img src="frontend/public/integrations/live-class.jpg" alt="Live Classroom Integration" /></td>
  </tr>
</table>

---

## 4. Role-Based Portals & Workspaces

| Role / Portal | Primary Route(s) | Core Capabilities |
| :--- | :--- | :--- |
| **SaaS Super Admin** | `/saas-admin`, `/super-admin` | Multi-tenant control plane, shared vs. dedicated DB monitoring, tenant suspension/restoration (`SaaSTenantDashboard`). |
| **Institution Admin** | `/dashboard` | Admissions pipeline, student/guardian/faculty directories, academic core, NAAC/NIRF compliance, audit logs, CSV migration, white-label branding. |
| **Finance / Bursar** | `/dashboard/finance` | Fee heads, fee structures, batch invoicing, student fee ledgers, Razorpay/Stripe reconciliation, scholarships, general ledger, thermal POS receipts. |
| **Faculty** | `/dashboard/faculty` | Assigned sections, daily attendance roll call, gradebook marks entry, live virtual classrooms, Notion study handouts, leave requests. |
| **Student** | `/portal` | Personalized dashboard, class schedule, live classrooms, exam hall tickets, CBCS transcripts, online `FeeCenter` & `StudentFeeLedger`. |
| **Parent / Guardian** | `/portal`, `/parent` | Ward attendance monitoring, WhatsApp alert history, fee statements & online fee payment. |
| **Public & Onboarding** | `/`, `/register-institution`, `/onboard`, `/public-admissions`, `/verify` | Marketing website, 14-day trial workspace registration, guided tenant onboarding, public admissions intake, and QR credential verification. |

---

## 5. Codebase Scale & Verified Metrics

| Layer / Language | Files | Lines of Code |
| :--- | ---: | ---: |
| **Java** | 884 | 76,530 |
| **TypeScript** | 58 | 5,708 |
| **TypeScript JSX** | 194 | 63,107 |
| **SQL** | 30 | 1,901 |
| **Rust** | 2 | 544 |
| **Python** | 6 | 374 |
| **PowerShell** | 2 | 307 |
| **CSS** | 2 | 497 |
| **Total First-Party Source (`backend/src`, `frontend/src`, `src-tauri/src`, `scripts`, `installer`)** | **1,178** | **148,968** |

- **Spring Controllers & API Handlers:** `73` controllers exposing `473` HTTP endpoint handlers
- **Database Schema:** `30` Flyway SQL migrations (`V1`–`V30`), `97` unique `CREATE TABLE` definitions, `131` JPA `@Entity` classes
- **Frontend Modules (`100% TypeScript`):** `78` pages, `79` components, `11` hooks, `14` API services, `2` Zustand stores, `7` utility libraries
- **Automated Tests:** `845` test cases across `193` files (`671` Java JUnit + `165` Vitest + `9` Python `unittest`)

---

## 6. The Engineering Journey So Far

1. **Phase 1 — Core Institutional ERP Monolith:** Designed and implemented the 28-domain Spring Boot 3.3 backend covering Admissions, SIS, Academics, Attendance, Finance, HR/Payroll, Library, Transport, Hostels, Procurement, Assets, Research, Placements, Alumni, Governance, and Exams.
2. **Phase 2 — Multi-Tenant SaaS & PostgreSQL RLS (`V10`–`V18`):** Introduced tenant registries, `tenant_id` partitioning across domain tables, `TenantFilter` / `TenantContextFilter`, PostgreSQL Row-Level Security policies (`V15`), and self-service tenant provisioning (`/register-institution`, `/onboard`).
3. **Phase 3 — White-Label Subdomain Branding & Live Integrations:** Built `useTenantTheme` + client-side logo palette extraction (`colorExtractor.ts`), integrated Google Calendar / Google Meet / Jitsi classrooms with PiP overlay, Razorpay + Stripe HMAC-SHA256 webhooks, Notion study materials, WhatsApp/SMS triggers, and an offline FIFO mutation queue.
4. **Phase 4 — Windows Desktop Edition (`Tauri v2`):** Wrapped the React SPA and Spring Boot sidecar JAR into `EduPulse-ERP-Desktop-v2.exe` with bundled JRE 21 (`jlink`), automated sidecar lifecycle management, and `bundle-desktop-installer.ps1` release packaging.
5. **Phase 5 — 100-Commit Production & Quality Hardening Push:**
   - Migrated **100% of `frontend/src/`** from `.js`/`.jsx` to strict TypeScript (`allowJs: false`).
   - Cut `oxlint` warnings from `118` down to `15` (`0` errors) by resolving React Compiler purity, hook dependency, and cascading effect issues.
   - Added JPA `@Version` optimistic locking (`V30`) on `StudentFee` & `Payment`, CSV formula-injection neutralization (`sanitizeCsvCell`), Spring Security + Nginx security headers, multi-stage Dockerfiles, `docker-compose.prod.yml` healthchecks, GitHub Actions CI, Python pre-flight scripts, and `845` automated tests.

---

## 7. System Architecture & Multi-Tenancy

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

- **HTTP Security Headers:** Spring Security (`SecurityConfig.java`) & Nginx (`frontend/nginx.conf`) enforce `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and HSTS.
- **Concurrency Safety:** `StudentFee` and `Payment` carry `@Version` optimistic locking (`V30__add_optimistic_locking_and_composite_indexes.sql`) alongside payment idempotency (`V5__payment_idempotency.sql`).

---

## 8. Live Integrations & Offline-First Resilience

| Integration | Key Files | Capabilities |
| :--- | :--- | :--- |
| **In-App Calendar + Google Meet + Jitsi** | `VirtualClassroom.tsx`, `ClassroomCallOverlay.tsx`, `VideoContext.tsx` | Monthly/list lecture calendar, Google Meet link generation, Google Calendar sync, embedded Jitsi rooms, persistent PiP overlay, pre-class reminders. |
| **Razorpay & Stripe Checkout** | `FeeCenter.tsx`, `BillingDashboard.tsx`, `TenantBillingSettings.tsx`, `razorpay.ts` | Checkout modals, HMAC-SHA256 webhook verification, idempotent payment capture, 58mm/80mm POS receipt printing. |
| **Notion Study Handouts** | `AcademicMaterialView.tsx` | Synchronized faculty lecture blocks with search filtering and Markdown handout export. |
| **WhatsApp & SMS Triggers** | `CommunicationOutboxDrawer.tsx`, `AttendanceTracker.tsx`, `ExamManager.tsx` | Guardian absence alerts, fee payment links, bulk hall ticket dispatch, delivery outbox log. |
| **Offline Mutation Queue** | `offlineQueue.ts`, `useOfflineQueue.ts`, `useConnectivity.ts` | `localStorage`-persisted FIFO mutation queue that pauses on network errors and auto-replays when backend `/api/health` recovers. |

---

## 9. Quickstart, Production Docker & Demo Credentials

### Option A: Windows Desktop Application
Double-click **`EduPulse-ERP-Desktop-v2.exe`** in the repository root. To rebuild the executable and portable archive:
```powershell
.\backend\mvnw.cmd -f backend/pom.xml package -DskipTests -B
npm --prefix frontend run build
powershell -ExecutionPolicy Bypass -File installer/bundle-desktop-installer.ps1
```

### Option B: Local Web Development Servers
```powershell
# Terminal 1 — Spring Boot API (http://localhost:8081)
Set-Location backend; .\mvnw.cmd spring-boot:run

# Terminal 2 — Vite Dev Server (http://localhost:5173)
npm --prefix frontend run dev
```

### Option C: Production Docker Stack
```bash
cp backend/.env.example .env
python scripts/check_env.py --strict
python scripts/db_migration_audit.py
docker compose -f docker-compose.prod.yml up -d --build
python scripts/edupulse_health_check.py --retries 3 --json
```

### Demo Credentials
| Portal Role | Username | Password | Scope |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `superadmin` | `Admin@123` | SaaS tenant control plane, audit trails, data migration |
| **Admin** | `admin` | `Admin@123` | Admissions, students, academics, NAAC/NIRF compliance |
| **Finance Manager** | `finance` | `Finance@123` | Fee structures, batch invoicing, ledgers, POS receipts |
| **Faculty** | `faculty` | `Faculty@123` | Roll call attendance, gradebook, live classes, leaves |
| **Student** | `student` | `Student@123` | Timetable, live classes, hall tickets, transcripts, fee center |
| **Parent** | `parent` | `Parent@123` | Ward attendance, fee dues payment, WhatsApp alerts |

---

## 10. Hierarchical Backend API & Controller Reference

Complete endpoint inventory across all **73 Spring controllers** and **473 HTTP handler methods**:

### Domain: `academic` (16 controller(s) · 93 endpoint(s))

#### `AcademicYearController`
- **Source:** `backend/src/main/java/com/erp/academic/academic_year/controller/AcademicYearController.java`
- **Base Mapping:** `/api/v1/academic-years`
- **Handlers:** `5`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/academic-years` | `create()` |
| `GET` | `/api/v1/academic-years` | `getAll()` |
| `GET` | `/api/v1/academic-years/{id}` | `getById()` |
| `PUT` | `/api/v1/academic-years/{id}` | `update()` |
| `DELETE` | `/api/v1/academic-years/{id}` | `delete()` |

#### `BatchController`
- **Source:** `backend/src/main/java/com/erp/academic/batch/controller/BatchController.java`
- **Base Mapping:** `/api/v1/batches`
- **Handlers:** `7`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/batches` | `create()` |
| `GET` | `/api/v1/batches` | `getAll()` |
| `GET` | `/api/v1/batches/{id}` | `getById()` |
| `PUT` | `/api/v1/batches/{id}` | `update()` |
| `PATCH` | `/api/v1/batches/{id}/deactivate` | `deactivate()` |
| `PATCH` | `/api/v1/batches/{id}/activate` | `activate()` |
| `DELETE` | `/api/v1/batches/{id}` | `delete()` |

#### `VirtualClassroomController`
- **Source:** `backend/src/main/java/com/erp/academic/classroom/controller/VirtualClassroomController.java`
- **Base Mapping:** `/api/v1/classrooms`
- **Handlers:** `4`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/classrooms/rooms` | `createOrGetRoom()` |
| `GET` | `/api/v1/classrooms/rooms/{roomName}` | `getRoomDetails()` |
| `GET` | `/api/v1/classrooms/active` | `getActiveClassrooms()` |
| `GET` | `/api/v1/classrooms/rooms/{roomName}/token` | `getJoinToken()` |

#### `CourseController`
- **Source:** `backend/src/main/java/com/erp/academic/course/controller/CourseController.java`
- **Base Mapping:** `/api/v1/courses`
- **Handlers:** `7`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/courses` | `create()` |
| `GET` | `/api/v1/courses` | `getAll()` |
| `GET` | `/api/v1/courses/{id}` | `getById()` |
| `PUT` | `/api/v1/courses/{id}` | `update()` |
| `PATCH` | `/api/v1/courses/{id}/deactivate` | `deactivate()` |
| `PATCH` | `/api/v1/courses/{id}/activate` | `activate()` |
| `DELETE` | `/api/v1/courses/{id}` | `delete()` |

#### `CoursePrerequisiteController`
- **Source:** `backend/src/main/java/com/erp/academic/course/controller/CoursePrerequisiteController.java`
- **Base Mapping:** `/api/v1/courses/{courseId}/prerequisites`
- **Handlers:** `3`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/courses/{courseId}/prerequisites` | `getPrerequisites()` |
| `POST` | `/api/v1/courses/{courseId}/prerequisites/{prerequisiteCourseId}` | `addPrerequisite()` |
| `DELETE` | `/api/v1/courses/{courseId}/prerequisites/{prerequisiteCourseId}` | `removePrerequisite()` |

#### `CourseOfferingController`
- **Source:** `backend/src/main/java/com/erp/academic/course_offering/controller/CourseOfferingController.java`
- **Base Mapping:** `/api/v1/course-offerings`
- **Handlers:** `5`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/course-offerings` | `create()` |
| `PATCH` | `/api/v1/course-offerings/{id}/publish` | `publish()` |
| `PUT` | `/api/v1/course-offerings/{id}` | `update()` |
| `DELETE` | `/api/v1/course-offerings/{id}` | `delete()` |
| `GET` | `/api/v1/course-offerings` | `getAll()` |

#### `CourseRegistrationController`
- **Source:** `backend/src/main/java/com/erp/academic/course_registration/controller/CourseRegistrationController.java`
- **Base Mapping:** `/api/v1/course-registrations`
- **Handlers:** `3`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/course-registrations` | `getRegistrations()` |
| `POST` | `/api/v1/course-registrations` | `registerStudent()` |
| `PATCH` | `/api/v1/course-registrations/{id}/drop` | `dropCourse()` |

#### `StudentCourseRegistrationController`
- **Source:** `backend/src/main/java/com/erp/academic/course_registration/controller/StudentCourseRegistrationController.java`
- **Base Mapping:** `/api/v1/students/me/course-registrations`
- **Handlers:** `3`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/students/me/course-registrations` | `getMyRegistrations()` |
| `POST` | `/api/v1/students/me/course-registrations` | `registerCourse()` |
| `DELETE` | `/api/v1/students/me/course-registrations/{registrationId}` | `withdrawRegistration()` |

#### `CurriculumController`
- **Source:** `backend/src/main/java/com/erp/academic/curriculum/controller/CurriculumController.java`
- **Base Mapping:** `/api/v1/curriculums`
- **Handlers:** `10`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/curriculums` | `create()` |
| `GET` | `/api/v1/curriculums` | `getAll()` |
| `GET` | `/api/v1/curriculums/{id}` | `getById()` |
| `PUT` | `/api/v1/curriculums/{id}` | `update()` |
| `PATCH` | `/api/v1/curriculums/{id}/deactivate` | `deactivate()` |
| `PATCH` | `/api/v1/curriculums/{id}/activate` | `activate()` |
| `DELETE` | `/api/v1/curriculums/{id}` | `delete()` |
| `POST` | `/api/v1/curriculums/{id}/courses` | `assignCourse()` |
| `GET` | `/api/v1/curriculums/{id}/courses` | `getCourses()` |
| `DELETE` | `/api/v1/curriculums/{id}/courses/{courseId}` | `removeCourse()` |

#### `NotionSyncController`
- **Source:** `backend/src/main/java/com/erp/academic/notion/controller/NotionSyncController.java`
- **Base Mapping:** `/api/v1/academic/notion`
- **Handlers:** `3`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/academic/notion/pages` | `getAvailablePages()` |
| `GET` | `/api/v1/academic/notion/pages/{pageId}` | `getPage()` |
| `POST` | `/api/v1/academic/notion/pages/{pageId}/sync` | `syncPage()` |

#### `ProgramController`
- **Source:** `backend/src/main/java/com/erp/academic/program/controller/ProgramController.java`
- **Base Mapping:** `/api/v1/programs`
- **Handlers:** `7`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/programs` | `create()` |
| `GET` | `/api/v1/programs` | `getAll()` |
| `GET` | `/api/v1/programs/{id}` | `getById()` |
| `PUT` | `/api/v1/programs/{id}` | `update()` |
| `PATCH` | `/api/v1/programs/{id}/deactivate` | `deactivate()` |
| `PATCH` | `/api/v1/programs/{id}/activate` | `activate()` |
| `DELETE` | `/api/v1/programs/{id}` | `delete()` |

#### `RoomController`
- **Source:** `backend/src/main/java/com/erp/academic/room/controller/RoomController.java`
- **Base Mapping:** `/api/v1/rooms`
- **Handlers:** `7`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/rooms` | `getAllRooms()` |
| `GET` | `/api/v1/rooms/{id}` | `getRoomById()` |
| `POST` | `/api/v1/rooms` | `createRoom()` |
| `PUT` | `/api/v1/rooms/{id}` | `updateRoom()` |
| `PATCH` | `/api/v1/rooms/{id}/deactivate` | `deactivateRoom()` |
| `PATCH` | `/api/v1/rooms/{id}/activate` | `activateRoom()` |
| `DELETE` | `/api/v1/rooms/{id}` | `deleteRoom()` |

#### `SectionController`
- **Source:** `backend/src/main/java/com/erp/academic/section/controller/SectionController.java`
- **Base Mapping:** `/api/v1/sections`
- **Handlers:** `13`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/sections` | `create()` |
| `GET` | `/api/v1/sections` | `getAll()` |
| `GET` | `/api/v1/sections/{id}` | `getById()` |
| `PUT` | `/api/v1/sections/{id}` | `update()` |
| `PATCH` | `/api/v1/sections/{id}/deactivate` | `deactivate()` |
| `PATCH` | `/api/v1/sections/{id}/activate` | `activate()` |
| `DELETE` | `/api/v1/sections/{id}` | `delete()` |
| `POST` | `/api/v1/sections/{id}/students` | `assignStudents()` |
| `GET` | `/api/v1/sections/{id}/students` | `getStudents()` |
| `DELETE` | `/api/v1/sections/{id}/students/{studentId}` | `removeStudent()` |
| `POST` | `/api/v1/sections/{id}/faculty` | `assignFaculty()` |
| `GET` | `/api/v1/sections/{id}/faculty` | `getFaculty()` |
| `DELETE` | `/api/v1/sections/{id}/faculty/{assignmentId}` | `removeFaculty()` |

#### `SemesterController`
- **Source:** `backend/src/main/java/com/erp/academic/semester/controller/SemesterController.java`
- **Base Mapping:** `/api/v1/semesters`
- **Handlers:** `7`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/semesters` | `create()` |
| `GET` | `/api/v1/semesters` | `getAll()` |
| `GET` | `/api/v1/semesters/{id}` | `getById()` |
| `PUT` | `/api/v1/semesters/{id}` | `update()` |
| `PATCH` | `/api/v1/semesters/{id}/deactivate` | `deactivate()` |
| `PATCH` | `/api/v1/semesters/{id}/activate` | `activate()` |
| `DELETE` | `/api/v1/semesters/{id}` | `delete()` |

#### `SubjectController`
- **Source:** `backend/src/main/java/com/erp/academic/subject/controller/SubjectController.java`
- **Base Mapping:** `/api/v1/subjects`
- **Handlers:** `7`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/subjects` | `create()` |
| `GET` | `/api/v1/subjects` | `getAll()` |
| `GET` | `/api/v1/subjects/{id}` | `getById()` |
| `PUT` | `/api/v1/subjects/{id}` | `update()` |
| `PATCH` | `/api/v1/subjects/{id}/deactivate` | `deactivate()` |
| `PATCH` | `/api/v1/subjects/{id}/activate` | `activate()` |
| `DELETE` | `/api/v1/subjects/{id}` | `delete()` |

#### `TimetableController`
- **Source:** `backend/src/main/java/com/erp/academic/timetable/controller/TimetableController.java`
- **Base Mapping:** `/api/v1/timetable`
- **Handlers:** `2`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/timetable/allocate` | `allocateSlot()` |
| `GET` | `/api/v1/timetable/section/{sectionId}` | `getSectionTimetable()` |

### Domain: `admin` (2 controller(s) · 8 endpoint(s))

#### `AdminFacultyController`
- **Source:** `backend/src/main/java/com/erp/admin/controller/AdminFacultyController.java`
- **Base Mapping:** `/api/v1/admin/faculty`
- **Handlers:** `5`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/admin/faculty` | `listFaculty()` |
| `GET` | `/api/v1/admin/faculty/unassigned` | `listUnassignedFaculty()` |
| `GET` | `/api/v1/admin/faculty/{id}` | `getFacultyById()` |
| `POST` | `/api/v1/admin/faculty` | `createFaculty()` |
| `PATCH` | `/api/v1/admin/faculty/{id}/department` | `assignDepartment()` |

#### `UserController`
- **Source:** `backend/src/main/java/com/erp/admin/controller/UserController.java`
- **Base Mapping:** `/api/v1/admin/users`
- **Handlers:** `3`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/admin/users` | `listUsers()` |
| `POST` | `/api/v1/admin/users` | `createUser()` |
| `POST` | `/api/v1/admin/users/{id}/reset-password` | `resetUserPassword()` |

### Domain: `admission` (5 controller(s) · 28 endpoint(s))

#### `ApplicantController`
- **Source:** `backend/src/main/java/com/erp/admission/applicant/controller/ApplicantController.java`
- **Base Mapping:** `/api/v1/applicants`
- **Handlers:** `3`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/applicants` | `registerApplicant()` |
| `GET` | `/api/v1/applicants` | `getAllApplicants()` |
| `GET` | `/api/v1/applicants/{id}` | `getApplicant()` |

#### `AdmissionApplicationController`
- **Source:** `backend/src/main/java/com/erp/admission/application/controller/AdmissionApplicationController.java`
- **Base Mapping:** `/api/v1/admission-applications`
- **Handlers:** `4`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/admission-applications/draft` | `createDraft()` |
| `GET` | `/api/v1/admission-applications` | `getAllApplications()` |
| `POST` | `/api/v1/admission-applications/{id}/submit` | `submitApplication()` |
| `PATCH` | `/api/v1/admission-applications/{id}/status` | `updateStatus()` |

#### `PublicAdmissionController`
- **Source:** `backend/src/main/java/com/erp/admission/controller/PublicAdmissionController.java`
- **Base Mapping:** `/api/v1/admissions/public`
- **Handlers:** `13`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/admissions/public/programs` | `getPublicPrograms()` |
| `GET` | `/api/v1/admissions/public/academic-years` | `getPublicAcademicYears()` |
| `POST` | `/api/v1/admissions/public/inquiries` | `submitInquiry()` |
| `POST` | `/api/v1/admissions/public/applications` | `submitApplication()` |
| `POST` | `/api/v1/admissions/public/applications/{applicationId}/documents` | `uploadApplicationDocument()` |
| `POST` | `/api/v1/admissions/public/register` | `registerApplicant()` |
| `GET` | `/api/v1/admissions/public/applicant/dashboard` | `getApplicantDashboard()` |
| `GET` | `/api/v1/admissions/public/applicant-dashboard` | `getApplicantDashboard()` |
| `GET` | `/api/v1/admissions/public/my-dashboard` | `getApplicantDashboard()` |
| `GET` | `/api/v1/admissions/public/applicant/applications/{id}/account-access` | `getApplicationAccountAccess()` |
| `POST` | `/api/v1/admissions/public/applicant/applications/{id}/disclose-credentials` | `discloseApplicationCredentials()` |
| `POST` | `/api/v1/admissions/public/applicant/inquiries` | `submitAuthenticatedInquiry()` |
| `POST` | `/api/v1/admissions/public/applicant/applications` | `submitAuthenticatedApplication()` |

#### `ApplicantDocumentController`
- **Source:** `backend/src/main/java/com/erp/admission/document/controller/ApplicantDocumentController.java`
- **Base Mapping:** `/api/v1/applicant-documents`
- **Handlers:** `4`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/applicant-documents/upload` | `uploadDocument()` |
| `PATCH` | `/api/v1/applicant-documents/{id}/verify` | `verifyDocument()` |
| `GET` | `/api/v1/applicant-documents/applicant/{applicantId}` | `getApplicantDocuments()` |
| `GET` | `/api/v1/applicant-documents/file/{filename:.+}` | `downloadFile()` |

#### `AdmissionWorkflowController`
- **Source:** `backend/src/main/java/com/erp/admission/workflow/controller/AdmissionWorkflowController.java`
- **Base Mapping:** `/api/v1/admission-workflows`
- **Handlers:** `4`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/admission-workflows/applications/{id}/onboard` | `onboardStudent()` |
| `PATCH` | `/api/v1/admission-workflows/applications/{id}/process` | `processWorkflow()` |
| `GET` | `/api/v1/admission-workflows/applications/{id}/eligibility` | `checkEligibility()` |
| `GET` | `/api/v1/admission-workflows/programs/{programId}/merit-list` | `generateMeritList()` |

### Domain: `attendance` (1 controller(s) · 5 endpoint(s))

#### `AttendanceController`
- **Source:** `backend/src/main/java/com/erp/attendance/controller/AttendanceController.java`
- **Base Mapping:** `/api/v1/attendance`
- **Handlers:** `5`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/attendance/bulk` | `recordBulkAttendance()` |
| `GET` | `/api/v1/attendance/section/{sectionId}` | `getSectionAttendance()` |
| `POST` | `/api/v1/attendance` | `takeAttendance()` |
| `GET` | `/api/v1/attendance/student/{studentId}` | `getStudentAttendance()` |
| `GET` | `/api/v1/attendance` | `getAllAttendance()` |

### Domain: `auth` (1 controller(s) · 22 endpoint(s))

#### `AuthController`
- **Source:** `backend/src/main/java/com/erp/auth/controller/AuthController.java`
- **Base Mapping:** `/auth`, `/api/auth`
- **Handlers:** `22`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/auth/login` | `login()` |
| `POST` | `/api/auth/login` | `login()` |
| `POST` | `/auth/refresh` | `refresh()` |
| `POST` | `/api/auth/refresh` | `refresh()` |
| `POST` | `/auth/logout` | `logout()` |
| `POST` | `/api/auth/logout` | `logout()` |
| `GET` | `/auth/session` | `validateSession()` |
| `GET` | `/api/auth/session` | `validateSession()` |
| `GET` | `/auth/me` | `getCurrentUser()` |
| `GET` | `/api/auth/me` | `getCurrentUser()` |
| `POST` | `/auth/change-password` | `changePassword()` |
| `POST` | `/auth/api/v1/auth/change-password` | `changePassword()` |
| `POST` | `/api/auth/change-password` | `changePassword()` |
| `POST` | `/api/auth/api/v1/auth/change-password` | `changePassword()` |
| `POST` | `/auth/forgot-password` | `forgotPassword()` |
| `POST` | `/auth/api/v1/auth/forgot-password` | `forgotPassword()` |
| `POST` | `/api/auth/forgot-password` | `forgotPassword()` |
| `POST` | `/api/auth/api/v1/auth/forgot-password` | `forgotPassword()` |
| `POST` | `/auth/reset-password` | `resetPassword()` |
| `POST` | `/auth/api/v1/auth/reset-password` | `resetPassword()` |
| `POST` | `/api/auth/reset-password` | `resetPassword()` |
| `POST` | `/api/auth/api/v1/auth/reset-password` | `resetPassword()` |

### Domain: `campus` (1 controller(s) · 5 endpoint(s))

#### `CampusController`
- **Source:** `backend/src/main/java/com/erp/campus/controller/CampusController.java`
- **Base Mapping:** `/api/v1/campuses`
- **Handlers:** `5`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/campuses` | `create()` |
| `GET` | `/api/v1/campuses` | `getAll()` |
| `GET` | `/api/v1/campuses/{id}` | `getById()` |
| `PUT` | `/api/v1/campuses/{id}` | `update()` |
| `DELETE` | `/api/v1/campuses/{id}` | `delete()` |

### Domain: `common` (2 controller(s) · 3 endpoint(s))

#### `HealthController`
- **Source:** `backend/src/main/java/com/erp/common/controller/HealthController.java`
- **Base Mapping:** `/`
- **Handlers:** `3`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/health` | `getHealth()` |
| `GET` | `/api/v1/health` | `getHealth()` |
| `GET` | `/actuator/health` | `getHealth()` |

#### `GlobalExceptionHandler`
- **Source:** `backend/src/main/java/com/erp/common/exception/GlobalExceptionHandler.java`
- **Base Mapping:** `/`
- **Handlers:** `0`

### Domain: `core.core` (15 controller(s) · 101 endpoint(s))

#### `AcademicController`
- **Source:** `backend/src/main/java/com/edupulse/core/api/rest/AcademicController.java`
- **Base Mapping:** `/api/v1/academic`
- **Handlers:** `6`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/academic/faculty` | `createFaculty()` |
| `GET` | `/api/v1/academic/faculty` | `getAllFaculty()` |
| `POST` | `/api/v1/academic/courses` | `createCourse()` |
| `GET` | `/api/v1/academic/courses` | `getAllCourses()` |
| `POST` | `/api/v1/academic/offerings` | `assignFacultyToCourse()` |
| `GET` | `/api/v1/academic/offerings` | `getAllCourseOfferings()` |

#### `AcademicExamController`
- **Source:** `backend/src/main/java/com/edupulse/core/api/rest/AcademicExamController.java`
- **Base Mapping:** `/api/exams`, `/api/v1/exams`
- **Handlers:** `16`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/exams` | `createExam()` |
| `POST` | `/api/v1/exams` | `createExam()` |
| `GET` | `/api/exams` | `getExams()` |
| `GET` | `/api/v1/exams` | `getExams()` |
| `GET` | `/api/exams/{id}` | `getExamById()` |
| `GET` | `/api/v1/exams/{id}` | `getExamById()` |
| `PUT` | `/api/exams/{id}/publish` | `publishExam()` |
| `PUT` | `/api/v1/exams/{id}/publish` | `publishExam()` |
| `POST` | `/api/exams/{id}/start` | `startExam()` |
| `POST` | `/api/v1/exams/{id}/start` | `startExam()` |
| `GET` | `/api/exams/{id}/seb-config` | `getSebConfiguration()` |
| `GET` | `/api/exams/application/x-seb` | `getSebConfiguration()` |
| `GET` | `/api/v1/exams/{id}/seb-config` | `getSebConfiguration()` |
| `GET` | `/api/v1/exams/application/x-seb` | `getSebConfiguration()` |
| `POST` | `/api/exams/{id}/submit` | `submitExam()` |
| `POST` | `/api/v1/exams/{id}/submit` | `submitExam()` |

#### `AuditController`
- **Source:** `backend/src/main/java/com/edupulse/core/api/rest/AuditController.java`
- **Base Mapping:** `/api/v1/audit`
- **Handlers:** `1`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/audit/logs` | `getAuditLogs()` |

#### `CommunicationController`
- **Source:** `backend/src/main/java/com/edupulse/core/api/rest/CommunicationController.java`
- **Base Mapping:** `/api/v1/communication`
- **Handlers:** `6`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/communication/status` | `getStatus()` |
| `GET` | `/api/v1/communication/outbox` | `getOutbox()` |
| `POST` | `/api/v1/communication/triggers/absence` | `triggerAbsenceAlerts()` |
| `POST` | `/api/v1/communication/triggers/fee-notice` | `triggerFeeNotice()` |
| `POST` | `/api/v1/communication/triggers/fee-receipt` | `triggerFeeReceipt()` |
| `POST` | `/api/v1/communication/triggers/hall-tickets` | `triggerHallTickets()` |

#### `ComplianceController`
- **Source:** `backend/src/main/java/com/edupulse/core/api/rest/ComplianceController.java`
- **Base Mapping:** `/api/v1/compliance`
- **Handlers:** `2`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/compliance/naac` | `getNaacMetrics()` |
| `GET` | `/api/v1/compliance/nirf` | `getNirfSummary()` |

#### `DataMigrationController`
- **Source:** `backend/src/main/java/com/edupulse/core/api/rest/DataMigrationController.java`
- **Base Mapping:** `/api/v1/migration`
- **Handlers:** `6`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/migration/students/validate` | `validateStudents()` |
| `POST` | `/api/v1/migration/students/commit` | `commitStudents()` |
| `POST` | `/api/v1/migration/invoices/validate` | `validateInvoices()` |
| `POST` | `/api/v1/migration/invoices/commit` | `commitInvoices()` |
| `GET` | `/api/v1/migration/templates/{type}` | `downloadTemplate()` |
| `GET` | `/api/v1/migration/text/csv` | `downloadTemplate()` |

#### `EnterpriseOpsController`
- **Source:** `backend/src/main/java/com/edupulse/core/api/rest/EnterpriseOpsController.java`
- **Base Mapping:** `/api/v1/enterprise-ops`
- **Handlers:** `13`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/enterprise-ops/library/books` | `addBook()` |
| `GET` | `/api/v1/enterprise-ops/library/books` | `getAllBooks()` |
| `GET` | `/api/v1/enterprise-ops/library/books/{bookId}` | `getBookById()` |
| `POST` | `/api/v1/enterprise-ops/library/issues` | `issueBook()` |
| `POST` | `/api/v1/enterprise-ops/library/issues/{issueId}/return` | `returnBook()` |
| `GET` | `/api/v1/enterprise-ops/library/issues/active` | `getActiveIssues()` |
| `POST` | `/api/v1/enterprise-ops/transport/vehicles` | `createVehicle()` |
| `GET` | `/api/v1/enterprise-ops/transport/vehicles` | `getAllVehicles()` |
| `POST` | `/api/v1/enterprise-ops/transport/routes` | `createRoute()` |
| `GET` | `/api/v1/enterprise-ops/transport/routes` | `getAllRoutes()` |
| `POST` | `/api/v1/enterprise-ops/transport/assignments` | `assignStudent()` |
| `GET` | `/api/v1/enterprise-ops/transport/routes/{routeId}/assignments` | `getRouteAssignments()` |
| `GET` | `/api/v1/enterprise-ops/transport/assignments` | `getAllAssignments()` |

#### `ExamController`
- **Source:** `backend/src/main/java/com/edupulse/core/api/rest/ExamController.java`
- **Base Mapping:** `/api/v1/academic`
- **Handlers:** `11`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/academic/exams` | `createExam()` |
| `GET` | `/api/v1/academic/exams` | `getExams()` |
| `GET` | `/api/v1/academic/exams/{id}` | `getExamById()` |
| `GET` | `/api/v1/academic/exams/offering/{offeringId}` | `getExamsByCourseOffering()` |
| `POST` | `/api/v1/academic/grade-scales` | `defineGradeScale()` |
| `GET` | `/api/v1/academic/grade-scales` | `getGradeScales()` |
| `POST` | `/api/v1/academic/exams/{examId}/results` | `recordStudentResults()` |
| `GET` | `/api/v1/academic/exams/{examId}/results` | `getResultsByExam()` |
| `GET` | `/api/v1/academic/exams/{examId}/students` | `getStudentsForExam()` |
| `GET` | `/api/v1/academic/students/{studentId}/results` | `getResultsByStudent()` |
| `GET` | `/api/v1/academic/transcripts/{enrollmentNumber}` | `getStudentTranscript()` |

#### `FinanceController`
- **Source:** `backend/src/main/java/com/edupulse/core/api/rest/FinanceController.java`
- **Base Mapping:** `/api/v1/finance`
- **Handlers:** `15`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/finance/heads` | `createFeeHead()` |
| `GET` | `/api/v1/finance/heads` | `getFeeHeads()` |
| `POST` | `/api/v1/finance/structures` | `createFeeStructure()` |
| `GET` | `/api/v1/finance/structures` | `getFeeStructures()` |
| `GET` | `/api/v1/finance/structures/batch/{batchId}` | `getFeeStructuresByBatch()` |
| `POST` | `/api/v1/finance/invoices/batch` | `generateInvoicesForBatch()` |
| `POST` | `/api/v1/finance/payments` | `recordPayment()` |
| `GET` | `/api/v1/finance/ledger/student/{enrollmentNumber}` | `getStudentLedger()` |
| `GET` | `/api/v1/finance/invoices` | `getInvoices()` |
| `GET` | `/api/v1/finance/invoices/student/{studentId}` | `getInvoicesByStudent()` |
| `GET` | `/api/v1/finance/invoices/{invoiceId}/document` | `getInvoiceDocument()` |
| `GET` | `/api/v1/finance/invoices/{invoiceId}/html` | `getInvoiceDocumentHtml()` |
| `GET` | `/api/v1/finance/payments/{paymentId}/receipt` | `getPaymentReceiptDocument()` |
| `GET` | `/api/v1/finance/payments/{paymentId}/receipt/html` | `getPaymentReceiptHtml()` |
| `POST` | `/api/v1/finance/documents/watermark/remove` | `removeDocumentWatermark()` |

#### `HRController`
- **Source:** `backend/src/main/java/com/edupulse/core/api/rest/HRController.java`
- **Base Mapping:** `/api/v1/hr`
- **Handlers:** `9`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/hr/leaves` | `applyForLeave()` |
| `PUT` | `/api/v1/hr/leaves/{leaveId}/review` | `reviewLeave()` |
| `GET` | `/api/v1/hr/leaves/pending` | `getPendingLeaves()` |
| `GET` | `/api/v1/hr/leaves/faculty/{facultyId}` | `getLeavesByFaculty()` |
| `GET` | `/api/v1/hr/leaves` | `getAllLeaves()` |
| `POST` | `/api/v1/hr/payroll/generate` | `generatePayroll()` |
| `GET` | `/api/v1/hr/payroll` | `getMonthlyPayroll()` |
| `PUT` | `/api/v1/hr/payroll/{payrollId}/pay` | `markPayrollAsPaid()` |
| `GET` | `/api/v1/hr/payroll/faculty/{facultyId}` | `getPayrollByFaculty()` |

#### `OperationsController`
- **Source:** `backend/src/main/java/com/edupulse/core/api/rest/OperationsController.java`
- **Base Mapping:** `/api/v1/operations`
- **Handlers:** `5`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/operations/timetable` | `scheduleClass()` |
| `GET` | `/api/v1/operations/timetable/batch/{batchId}` | `getTimetableByBatch()` |
| `POST` | `/api/v1/operations/attendance` | `markAttendance()` |
| `GET` | `/api/v1/operations/attendance/timetable/{timetableEntryId}` | `getAttendanceByTimetableAndDate()` |
| `GET` | `/api/v1/operations/students/batch/{batchId}` | `getStudentsForBatch()` |

#### `StudentController`
- **Source:** `backend/src/main/java/com/edupulse/core/api/rest/StudentController.java`
- **Base Mapping:** `/api/v1/students`
- **Handlers:** `3`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/students` | `enrollStudent()` |
| `GET` | `/api/v1/students/{id}` | `getStudentById()` |
| `GET` | `/api/v1/students/enrollment/{enrollmentNumber}` | `getStudentByEnrollmentNumber()` |

#### `StudentPortalController`
- **Source:** `backend/src/main/java/com/edupulse/core/api/rest/StudentPortalController.java`
- **Base Mapping:** `/api/v1/portal`
- **Handlers:** `3`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/portal/dashboard/me` | `getMyDashboard()` |
| `GET` | `/api/v1/portal/fees/invoices` | `getMyInvoices()` |
| `POST` | `/api/v1/portal/fees/{invoiceId}/checkout` | `createFeeCheckoutOrder()` |

#### `VerificationController`
- **Source:** `backend/src/main/java/com/edupulse/core/api/rest/VerificationController.java`
- **Base Mapping:** `/api/v1/verify`
- **Handlers:** `3`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/verify/{identifier}` | `verify()` |
| `GET` | `/api/v1/verify/lookup` | `lookup()` |
| `GET` | `/api/v1/verify/portal/{identifier}` | `renderPublicPortal()` |

#### `RazorpayWebhookController`
- **Source:** `backend/src/main/java/com/edupulse/core/api/rest/webhook/RazorpayWebhookController.java`
- **Base Mapping:** `/api/v1/billing`
- **Handlers:** `2`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/billing/razorpay-webhook` | `handleRazorpayWebhook()` |
| `POST` | `/api/v1/billing/razorpay-subscription` | `createRazorpaySubscription()` |

### Domain: `department` (1 controller(s) · 6 endpoint(s))

#### `DepartmentController`
- **Source:** `backend/src/main/java/com/erp/department/controller/DepartmentController.java`
- **Base Mapping:** `/api/v1/departments`
- **Handlers:** `6`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/departments` | `create()` |
| `GET` | `/api/v1/departments` | `getAll()` |
| `GET` | `/api/v1/departments/{id}` | `getById()` |
| `GET` | `/api/v1/departments/{id}/faculty` | `getDepartmentFaculty()` |
| `PUT` | `/api/v1/departments/{id}` | `update()` |
| `DELETE` | `/api/v1/departments/{id}` | `delete()` |

### Domain: `enterprise` (10 controller(s) · 101 endpoint(s))

#### `AccountingController`
- **Source:** `backend/src/main/java/com/erp/enterprise/accounting/controller/AccountingController.java`
- **Base Mapping:** `/api/v1/enterprise/accounting`
- **Handlers:** `15`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/enterprise/accounting/accounts` | `listAccounts()` |
| `POST` | `/api/v1/enterprise/accounting/accounts` | `createAccount()` |
| `GET` | `/api/v1/enterprise/accounting/journals` | `listJournals()` |
| `POST` | `/api/v1/enterprise/accounting/journals` | `postJournal()` |
| `GET` | `/api/v1/enterprise/accounting/budgets` | `listBudgets()` |
| `POST` | `/api/v1/enterprise/accounting/budgets` | `saveBudget()` |
| `POST` | `/api/v1/enterprise/accounting/budgets/{id}/spend` | `recordSpend()` |
| `GET` | `/api/v1/enterprise/accounting/payables` | `listPayables()` |
| `POST` | `/api/v1/enterprise/accounting/payables` | `createPayable()` |
| `POST` | `/api/v1/enterprise/accounting/payables/{id}/pay` | `markPaid()` |
| `GET` | `/api/v1/enterprise/accounting/scholarships` | `listScholarships()` |
| `POST` | `/api/v1/enterprise/accounting/scholarships` | `createScholarship()` |
| `GET` | `/api/v1/enterprise/accounting/awards` | `listAwards()` |
| `POST` | `/api/v1/enterprise/accounting/awards` | `awardScholarship()` |
| `GET` | `/api/v1/enterprise/accounting/analytics` | `analytics()` |

#### `AlumniController`
- **Source:** `backend/src/main/java/com/erp/enterprise/alumni/controller/AlumniController.java`
- **Base Mapping:** `/api/v1/enterprise/alumni`
- **Handlers:** `7`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/enterprise/alumni/profiles` | `listProfiles()` |
| `POST` | `/api/v1/enterprise/alumni/profiles` | `register()` |
| `GET` | `/api/v1/enterprise/alumni/events` | `listEvents()` |
| `POST` | `/api/v1/enterprise/alumni/events` | `createEvent()` |
| `GET` | `/api/v1/enterprise/alumni/donations` | `listDonations()` |
| `POST` | `/api/v1/enterprise/alumni/donations` | `recordDonation()` |
| `GET` | `/api/v1/enterprise/alumni/analytics` | `analytics()` |

#### `AssetController`
- **Source:** `backend/src/main/java/com/erp/enterprise/assets/controller/AssetController.java`
- **Base Mapping:** `/api/v1/enterprise/assets`
- **Handlers:** `8`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/enterprise/assets` | `listAssets()` |
| `POST` | `/api/v1/enterprise/assets` | `registerAsset()` |
| `POST` | `/api/v1/enterprise/assets/{id}/allocate` | `allocate()` |
| `POST` | `/api/v1/enterprise/assets/{id}/depreciate` | `depreciate()` |
| `POST` | `/api/v1/enterprise/assets/{id}/audit` | `audit()` |
| `GET` | `/api/v1/enterprise/assets/maintenance` | `listMaintenance()` |
| `POST` | `/api/v1/enterprise/assets/maintenance` | `logMaintenance()` |
| `GET` | `/api/v1/enterprise/assets/analytics` | `analytics()` |

#### `ExamOpsController`
- **Source:** `backend/src/main/java/com/erp/enterprise/examops/controller/ExamOpsController.java`
- **Base Mapping:** `/api/v1/enterprise/exam-ops`
- **Handlers:** `10`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/enterprise/exam-ops/hall-tickets` | `listTickets()` |
| `POST` | `/api/v1/enterprise/exam-ops/hall-tickets` | `issueTicket()` |
| `GET` | `/api/v1/enterprise/exam-ops/invigilators` | `listInvigilators()` |
| `POST` | `/api/v1/enterprise/exam-ops/invigilators` | `assignInvigilator()` |
| `GET` | `/api/v1/enterprise/exam-ops/revaluations` | `listRevaluations()` |
| `POST` | `/api/v1/enterprise/exam-ops/revaluations` | `requestRevaluation()` |
| `PATCH` | `/api/v1/enterprise/exam-ops/revaluations/{id}` | `resolveRevaluation()` |
| `GET` | `/api/v1/enterprise/exam-ops/graduation-audits` | `listAudits()` |
| `POST` | `/api/v1/enterprise/exam-ops/graduation-audits` | `runAudit()` |
| `GET` | `/api/v1/enterprise/exam-ops/analytics` | `analytics()` |

#### `HostelController`
- **Source:** `backend/src/main/java/com/erp/enterprise/hostel/controller/HostelController.java`
- **Base Mapping:** `/api/v1/enterprise/hostels`
- **Handlers:** `14`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/enterprise/hostels` | `listHostels()` |
| `POST` | `/api/v1/enterprise/hostels` | `createHostel()` |
| `GET` | `/api/v1/enterprise/hostels/rooms` | `listRooms()` |
| `POST` | `/api/v1/enterprise/hostels/rooms` | `createRoom()` |
| `GET` | `/api/v1/enterprise/hostels/allocations` | `listAllocations()` |
| `POST` | `/api/v1/enterprise/hostels/allocations` | `allocateBed()` |
| `POST` | `/api/v1/enterprise/hostels/allocations/{id}/checkout` | `checkoutAllocation()` |
| `GET` | `/api/v1/enterprise/hostels/visitors` | `listVisitors()` |
| `POST` | `/api/v1/enterprise/hostels/visitors` | `logVisitor()` |
| `POST` | `/api/v1/enterprise/hostels/visitors/{id}/checkout` | `checkoutVisitor()` |
| `GET` | `/api/v1/enterprise/hostels/maintenance` | `listMaintenance()` |
| `POST` | `/api/v1/enterprise/hostels/maintenance` | `createMaintenance()` |
| `PATCH` | `/api/v1/enterprise/hostels/maintenance/{id}/status` | `updateMaintenance()` |
| `GET` | `/api/v1/enterprise/hostels/analytics` | `getAnalytics()` |

#### `InstitutionalOpsController`
- **Source:** `backend/src/main/java/com/erp/enterprise/ops/controller/InstitutionalOpsController.java`
- **Base Mapping:** `/api/v1/enterprise/ops`
- **Handlers:** `16`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/enterprise/ops/governance` | `listGovernance()` |
| `POST` | `/api/v1/enterprise/ops/governance` | `saveGovernance()` |
| `GET` | `/api/v1/enterprise/ops/holds` | `listHolds()` |
| `POST` | `/api/v1/enterprise/ops/holds` | `placeHold()` |
| `POST` | `/api/v1/enterprise/ops/holds/{id}/release` | `releaseHold()` |
| `GET` | `/api/v1/enterprise/ops/health-records` | `listHealth()` |
| `POST` | `/api/v1/enterprise/ops/health-records` | `upsertHealth()` |
| `GET` | `/api/v1/enterprise/ops/question-bank` | `listQuestions()` |
| `POST` | `/api/v1/enterprise/ops/question-bank` | `addQuestion()` |
| `GET` | `/api/v1/enterprise/ops/installments` | `listInstallments()` |
| `POST` | `/api/v1/enterprise/ops/installments/generate` | `generateInstallments()` |
| `POST` | `/api/v1/enterprise/ops/installments/{id}/late-fine` | `applyLateFine()` |
| `GET` | `/api/v1/enterprise/ops/hr/openings` | `listOpenings()` |
| `POST` | `/api/v1/enterprise/ops/hr/openings` | `createOpening()` |
| `GET` | `/api/v1/enterprise/ops/hr/appraisals` | `listAppraisals()` |
| `POST` | `/api/v1/enterprise/ops/hr/appraisals` | `createAppraisal()` |

#### `PlacementController`
- **Source:** `backend/src/main/java/com/erp/enterprise/placement/controller/PlacementController.java`
- **Base Mapping:** `/api/v1/enterprise/placements`
- **Handlers:** `8`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/enterprise/placements/companies` | `listCompanies()` |
| `POST` | `/api/v1/enterprise/placements/companies` | `createCompany()` |
| `GET` | `/api/v1/enterprise/placements/jobs` | `listJobs()` |
| `POST` | `/api/v1/enterprise/placements/jobs` | `createJob()` |
| `GET` | `/api/v1/enterprise/placements/applications` | `listApplications()` |
| `POST` | `/api/v1/enterprise/placements/applications` | `apply()` |
| `PATCH` | `/api/v1/enterprise/placements/applications/{id}` | `updateStatus()` |
| `GET` | `/api/v1/enterprise/placements/analytics` | `analytics()` |

#### `ProcurementController`
- **Source:** `backend/src/main/java/com/erp/enterprise/procurement/controller/ProcurementController.java`
- **Base Mapping:** `/api/v1/enterprise/procurement`
- **Handlers:** `9`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/enterprise/procurement/vendors` | `listVendors()` |
| `POST` | `/api/v1/enterprise/procurement/vendors` | `createVendor()` |
| `GET` | `/api/v1/enterprise/procurement/inventory` | `listInventory()` |
| `POST` | `/api/v1/enterprise/procurement/inventory` | `createItem()` |
| `GET` | `/api/v1/enterprise/procurement/orders` | `listOrders()` |
| `POST` | `/api/v1/enterprise/procurement/orders` | `createOrder()` |
| `POST` | `/api/v1/enterprise/procurement/orders/{id}/approve` | `approveOrder()` |
| `POST` | `/api/v1/enterprise/procurement/orders/{id}/receive` | `receiveGoods()` |
| `GET` | `/api/v1/enterprise/procurement/analytics` | `analytics()` |

#### `ResearchController`
- **Source:** `backend/src/main/java/com/erp/enterprise/research/controller/ResearchController.java`
- **Base Mapping:** `/api/v1/enterprise/research`
- **Handlers:** `6`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/enterprise/research/projects` | `listProjects()` |
| `POST` | `/api/v1/enterprise/research/projects` | `createProject()` |
| `PATCH` | `/api/v1/enterprise/research/projects/{id}` | `updateGrant()` |
| `GET` | `/api/v1/enterprise/research/outputs` | `listOutputs()` |
| `POST` | `/api/v1/enterprise/research/outputs` | `recordOutput()` |
| `GET` | `/api/v1/enterprise/research/analytics` | `analytics()` |

#### `SecurityOpsController`
- **Source:** `backend/src/main/java/com/erp/enterprise/securityops/controller/SecurityOpsController.java`
- **Base Mapping:** `/api/v1/enterprise/security-ops`
- **Handlers:** `8`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/enterprise/security-ops/api-keys` | `listKeys()` |
| `POST` | `/api/v1/enterprise/security-ops/api-keys` | `generateKey()` |
| `POST` | `/api/v1/enterprise/security-ops/api-keys/{id}/revoke` | `revokeKey()` |
| `GET` | `/api/v1/enterprise/security-ops/login-activity` | `listActivity()` |
| `POST` | `/api/v1/enterprise/security-ops/login-activity` | `recordActivity()` |
| `GET` | `/api/v1/enterprise/security-ops/delegations` | `listGrants()` |
| `POST` | `/api/v1/enterprise/security-ops/delegations` | `createGrant()` |
| `POST` | `/api/v1/enterprise/security-ops/delegations/{id}/revoke` | `revokeGrant()` |

### Domain: `faculty` (1 controller(s) · 3 endpoint(s))

#### `FacultyController`
- **Source:** `backend/src/main/java/com/erp/faculty/controller/FacultyController.java`
- **Base Mapping:** `/api/v1/faculty`
- **Handlers:** `3`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/faculty/me` | `getMyProfile()` |
| `GET` | `/api/v1/faculty/me/sections` | `getMySections()` |
| `GET` | `/api/v1/faculty/me/timetable` | `getMyTimetable()` |

### Domain: `finance` (6 controller(s) · 23 endpoint(s))

#### `FeeCollectionController`
- **Source:** `backend/src/main/java/com/erp/finance/controller/FeeCollectionController.java`
- **Base Mapping:** `/api/v1/fees`
- **Handlers:** `4`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/fees/ledger` | `getLedgerInvoices()` |
| `POST` | `/api/v1/fees/orders/create` | `createFeeOrder()` |
| `POST` | `/api/v1/fees/verify` | `verifyPayment()` |
| `POST` | `/api/v1/fees/webhooks/razorpay` | `handleRazorpayWebhook()` |

#### `FeeHeadController`
- **Source:** `backend/src/main/java/com/erp/finance/controller/FeeHeadController.java`
- **Base Mapping:** `/api/v1/finance/fee-heads`
- **Handlers:** `2`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/finance/fee-heads` | `getAll()` |
| `POST` | `/api/v1/finance/fee-heads` | `createFeeHead()` |

#### `FeeStructureController`
- **Source:** `backend/src/main/java/com/erp/finance/controller/FeeStructureController.java`
- **Base Mapping:** `/api/v1/finance/fee-structures`
- **Handlers:** `6`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/finance/fee-structures` | `createFeeStructure()` |
| `GET` | `/api/v1/finance/fee-structures` | `getAll()` |
| `GET` | `/api/v1/finance/fee-structures/{id}` | `getById()` |
| `PUT` | `/api/v1/finance/fee-structures/{id}` | `updateFeeStructure()` |
| `PATCH` | `/api/v1/finance/fee-structures/{id}/approve` | `approveFeeStructure()` |
| `POST` | `/api/v1/finance/fee-structures/{id}/components` | `addComponent()` |

#### `FinanceReportController`
- **Source:** `backend/src/main/java/com/erp/finance/controller/FinanceReportController.java`
- **Base Mapping:** `/api/v1/finance/reports`
- **Handlers:** `1`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/finance/reports/summary` | `getSummary()` |

#### `PaymentController`
- **Source:** `backend/src/main/java/com/erp/finance/controller/PaymentController.java`
- **Base Mapping:** `/api/v1/finance/payments`
- **Handlers:** `6`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/finance/payments/direct` | `recordPaymentDirect()` |
| `POST` | `/api/v1/finance/payments/student-fee/{studentFeeId}` | `recordPayment()` |
| `GET` | `/api/v1/finance/payments/receipts/{id}` | `getReceiptById()` |
| `GET` | `/api/v1/finance/payments/receipts/number/{receiptNumber}` | `getReceiptByNumber()` |
| `GET` | `/api/v1/finance/payments/student/{studentId}/receipts` | `getReceiptsByStudentId()` |
| `GET` | `/api/v1/finance/payments/student-fee/{studentFeeId}/receipts` | `getReceiptsByStudentFeeId()` |

#### `StudentFeeController`
- **Source:** `backend/src/main/java/com/erp/finance/controller/StudentFeeController.java`
- **Base Mapping:** `/api/v1/finance/student-fees`
- **Handlers:** `4`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/finance/student-fees/assign` | `assignFee()` |
| `GET` | `/api/v1/finance/student-fees/{id}` | `getById()` |
| `GET` | `/api/v1/finance/student-fees` | `getAllStudentFees()` |
| `GET` | `/api/v1/finance/student-fees/student/{studentId}` | `getStudentFees()` |

### Domain: `guardian` (1 controller(s) · 20 endpoint(s))

#### `GuardianController`
- **Source:** `backend/src/main/java/com/erp/guardian/controller/GuardianController.java`
- **Base Mapping:** `/`
- **Handlers:** `20`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/guardians/me` | `getMyGuardians()` |
| `GET` | `/api/v1/guardians/me` | `getMyGuardians()` |
| `GET` | `/guardians` | `getAllGuardians()` |
| `GET` | `/api/v1/guardians` | `getAllGuardians()` |
| `GET` | `/guardians/{id}` | `getGuardianById()` |
| `GET` | `/api/v1/guardians/{id}` | `getGuardianById()` |
| `POST` | `/guardians` | `createGuardian()` |
| `POST` | `/api/v1/guardians` | `createGuardian()` |
| `PUT` | `/guardians/{id}` | `updateGuardian()` |
| `PUT` | `/api/v1/guardians/{id}` | `updateGuardian()` |
| `DELETE` | `/guardians/{id}` | `deleteGuardian()` |
| `DELETE` | `/api/v1/guardians/{id}` | `deleteGuardian()` |
| `GET` | `/api/v1/students/{studentId}/guardians` | `getGuardiansByStudent()` |
| `POST` | `/api/v1/students/{studentId}/guardians` | `addGuardianToStudent()` |
| `POST` | `/api/v1/students/{studentId}/guardians/{guardianId}/link` | `linkGuardianToStudent()` |
| `POST` | `/guardians/{id}/students/{studentId}` | `linkStudentToGuardian()` |
| `POST` | `/api/v1/guardians/{id}/students/{studentId}` | `linkStudentToGuardian()` |
| `GET` | `/guardians/{id}/students` | `getGuardianWards()` |
| `GET` | `/api/v1/guardians/{id}/students` | `getGuardianWards()` |
| `DELETE` | `/api/v1/students/{studentId}/guardians/{guardianId}` | `unlinkGuardianFromStudent()` |

### Domain: `institution` (1 controller(s) · 5 endpoint(s))

#### `InstitutionController`
- **Source:** `backend/src/main/java/com/erp/institution/controller/InstitutionController.java`
- **Base Mapping:** `/api/v1/institutions`
- **Handlers:** `5`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/institutions` | `create()` |
| `GET` | `/api/v1/institutions` | `getAll()` |
| `GET` | `/api/v1/institutions/{id}` | `getById()` |
| `PUT` | `/api/v1/institutions/{id}` | `update()` |
| `DELETE` | `/api/v1/institutions/{id}` | `delete()` |

### Domain: `multitenancy` (4 controller(s) · 16 endpoint(s))

#### `PublicBrandingController`
- **Source:** `backend/src/main/java/com/erp/multitenancy/controller/PublicBrandingController.java`
- **Base Mapping:** `/api/public/branding`, `/api/v1/public/branding`
- **Handlers:** `2`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/public/branding/{subdomain}` | `getBrandingBySubdomain()` |
| `GET` | `/api/v1/public/branding/{subdomain}` | `getBrandingBySubdomain()` |

#### `PublicLeadController`
- **Source:** `backend/src/main/java/com/erp/multitenancy/controller/PublicLeadController.java`
- **Base Mapping:** `/api/v1/public/leads`
- **Handlers:** `1`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/public/leads` | `submitLead()` |

#### `SaaSOnboardingController`
- **Source:** `backend/src/main/java/com/erp/multitenancy/controller/SaaSOnboardingController.java`
- **Base Mapping:** `/api/v1/saas`
- **Handlers:** `3`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/saas/register` | `registerTenant()` |
| `POST` | `/api/v1/saas/public/onboard` | `registerTenant()` |
| `POST` | `/api/v1/saas/onboard` | `registerTenant()` |

#### `SuperAdminController`
- **Source:** `backend/src/main/java/com/erp/multitenancy/controller/SuperAdminController.java`
- **Base Mapping:** `/api/v1/saas/admin`, `/api/saas/admin`
- **Handlers:** `10`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/saas/admin/tenants` | `getAllTenants()` |
| `GET` | `/api/saas/admin/tenants` | `getAllTenants()` |
| `POST` | `/api/v1/saas/admin/tenants/provision` | `provisionInstitution()` |
| `POST` | `/api/saas/admin/tenants/provision` | `provisionInstitution()` |
| `PATCH` | `/api/v1/saas/admin/tenants/{tenantId}/status` | `updateTenantStatus()` |
| `PATCH` | `/api/saas/admin/tenants/{tenantId}/status` | `updateTenantStatus()` |
| `POST` | `/api/v1/saas/admin/tenants/{tenantId}/upgrade-database` | `upgradeTenantDatabase()` |
| `POST` | `/api/saas/admin/tenants/{tenantId}/upgrade-database` | `upgradeTenantDatabase()` |
| `POST` | `/api/v1/saas/admin/tenants/{tenantId}/migrate` | `migrateTenantToDedicated()` |
| `POST` | `/api/saas/admin/tenants/{tenantId}/migrate` | `migrateTenantToDedicated()` |

### Domain: `notification` (1 controller(s) · 5 endpoint(s))

#### `NotificationController`
- **Source:** `backend/src/main/java/com/erp/notification/controller/NotificationController.java`
- **Base Mapping:** `/api/v1/notifications`
- **Handlers:** `5`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/notifications` | `getMyNotifications()` |
| `GET` | `/api/v1/notifications/unread-count` | `getUnreadCount()` |
| `PATCH` | `/api/v1/notifications/{id}/read` | `markAsRead()` |
| `PATCH` | `/api/v1/notifications/mark-all-read` | `markAllAsRead()` |
| `POST` | `/api/v1/notifications` | `createNotification()` |

### Domain: `student` (2 controller(s) · 21 endpoint(s))

#### `StudentController`
- **Source:** `backend/src/main/java/com/erp/student/controller/StudentController.java`
- **Base Mapping:** `/api/v1/students`
- **Handlers:** `10`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/students` | `createStudent()` |
| `GET` | `/api/v1/students` | `getAllStudents()` |
| `GET` | `/api/v1/students/me` | `getCurrentStudentProfile()` |
| `GET` | `/api/v1/students/{id}` | `getStudentById()` |
| `GET` | `/api/v1/students/roll/{rollNumber}` | `getStudentByRollNumber()` |
| `GET` | `/api/v1/students/enrollment/{enrollmentNumber}` | `getStudentByEnrollmentNumber()` |
| `PUT` | `/api/v1/students/{id}` | `updateStudent()` |
| `DELETE` | `/api/v1/students/{id}` | `deleteStudent()` |
| `PATCH` | `/api/v1/students/{id}/status` | `updateStudentStatus()` |
| `GET` | `/api/v1/students/{id}/status-history` | `getStatusHistory()` |

#### `StudentDocumentController`
- **Source:** `backend/src/main/java/com/erp/student/controller/StudentDocumentController.java`
- **Base Mapping:** `/`
- **Handlers:** `11`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/students/{studentId}/photo` | `getStudentPhoto()` |
| `POST` | `/api/v1/students/{studentId}/photo` | `uploadPhoto()` |
| `DELETE` | `/api/v1/students/{studentId}/photo` | `deletePhoto()` |
| `POST` | `/api/v1/students/{studentId}/documents` | `uploadDocument()` |
| `GET` | `/api/v1/students/{studentId}/documents` | `getDocumentsByStudent()` |
| `GET` | `/api/v1/documents/{id}/metadata` | `getDocumentMetadata()` |
| `GET` | `/api/v1/documents/{id}/download` | `downloadDocument()` |
| `GET` | `/api/v1/documents/{id}/view` | `viewDocument()` |
| `DELETE` | `/api/v1/documents/{id}` | `deleteDocument()` |
| `GET` | `/api/v1/students/{studentId}/id-card` | `getIdCard()` |
| `GET` | `/api/v1/students/{studentId}/transcript` | `getTranscript()` |

### Domain: `subscription` (3 controller(s) · 8 endpoint(s))

#### `RazorpayB2BWebhookController`
- **Source:** `backend/src/main/java/com/erp/subscription/controller/RazorpayB2BWebhookController.java`
- **Base Mapping:** `/api/v1/saas/webhooks`
- **Handlers:** `3`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/saas/webhooks/razorpay` | `handleWebhook()` |
| `POST` | `/api/v1/saas/webhooks/stripe` | `handleWebhook()` |
| `POST` | `/api/v1/saas/webhooks/application/json` | `handleWebhook()` |

#### `SaaSPlansController`
- **Source:** `backend/src/main/java/com/erp/subscription/controller/SaaSPlansController.java`
- **Base Mapping:** `/api/v1/subscription/plans`
- **Handlers:** `1`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `GET` | `/api/v1/subscription/plans` | `getPlans()` |

#### `SubscriptionController`
- **Source:** `backend/src/main/java/com/erp/subscription/controller/SubscriptionController.java`
- **Base Mapping:** `/api/v1/saas/billing`
- **Handlers:** `4`

| HTTP Method | Route Path | Java Handler |
| :--- | :--- | :--- |
| `POST` | `/api/v1/saas/billing/checkout` | `createCheckoutSession()` |
| `GET` | `/api/v1/saas/billing/subscription` | `getSubscriptionDetails()` |
| `POST` | `/api/v1/saas/billing/razorpay-subscription` | `createRazorpaySubscription()` |
| `POST` | `/api/v1/saas/billing/stripe-checkout` | `createStripeCheckout()` |

---

## 11. Hierarchical Database Schema: Flyway V1–V30

Complete chronological schema ledger across all **30 Flyway SQL migrations** (`backend/src/main/resources/db/migration/`):

### `V1__baseline_erp_schema.sql` (146 lines)
- **Tables Created (51):** `academic_year`, `add_drop_request`, `admission_application`, `admission_inquiry`, `applicant`, `applicant_document`, `attendance_alert`, `attendance_correction`, `batch`, `campus`, `class_schedule`, `course`, `course_offering`, `course_prerequisite`, `course_registration`, `credit_rule`, `curriculum`, `curriculum_course`, `department`, `fee_head`, `fee_structure`, `fee_structure_component`, `finance_concession`, `finance_payment`, `finance_payment_allocation`, `finance_receipt`, `finance_scholarship`, `finance_student_scholarship`, `guardians`, `institution`, `leave_request`, `program`, `room`, `section`, `section_faculty`, `section_student`, `semester`, `student_academic_records`, `student_attendance_record`, `student_categories`, `student_documents`, `student_enrollments`, `student_fee`, `student_fee_component`, `student_history`, `student_status_history`, `students`, `subject`, `time_slot`, `timetable_slot`, `faculty`
- **Tables Altered (20):** `admission_application`, `applicant_document`, `class_schedule`, `course_offering`, `course_prerequisite`, `course_registration`, `credit_rule`, `fee_structure_component`, `finance_concession`, `finance_payment`, `finance_payment_allocation`, `finance_receipt`, `finance_student_scholarship`, `guardians`, `section`, `student_academic_records`, `student_documents`, `student_enrollments`, `student_fee_component`, `student_status_history`

### `V2__persistent_user_management.sql` (10 lines)
- **Tables Created (1):** `users`

### `V3__enforce_faculty_fk.sql` (5 lines)
- **Tables Altered (1):** `section_faculty`

### `V4__link_users_to_domain_entities.sql` (42 lines)
- **Tables Altered (2):** `faculty`, `students`

### `V5__payment_idempotency.sql` (4 lines)
- **Tables Altered (1):** `finance_payment`

### `V6__link_guardians_to_users.sql` (21 lines)
- **Tables Altered (1):** `guardians`

### `V7__add_missing_schema_columns.sql` (10 lines)
- **Tables Altered (2):** `applicant`, `students`

### `V8__create_notifications_table.sql` (17 lines)
- **Tables Created (1):** `notifications`
- **Indexes Created (3):** `idx_notifications_user_id`, `idx_notifications_user_read`, `idx_notifications_created_at`

### `V9__create_student_photos_table.sql` (15 lines)
- **Tables Created (1):** `student_photos`
- **Indexes Created (1):** `idx_student_photos_student_id`

### `V10__create_tenant_registry.sql` (13 lines)
- **Tables Created (1):** `tenant_registry`
- **Indexes Created (2):** `idx_tenant_registry_status`, `idx_tenant_registry_institution`

### `V11__add_tenant_id_to_core_and_auth.sql` (16 lines)
- **Tables Altered (2):** `campus`, `users`
- **Indexes Created (2):** `idx_users_tenant_id`, `idx_campus_tenant_id`

### `V12__add_tenant_id_to_academic.sql` (120 lines)
- **Tables Altered (22):** `academic_year`, `add_drop_request`, `batch`, `class_schedule`, `course`, `course_offering`, `course_prerequisite`, `course_registration`, `credit_rule`, `curriculum`, `curriculum_course`, `department`, `faculty`, `program`, `room`, `section`, `section_faculty`, `section_student`, `semester`, `subject`, `time_slot`, `timetable_slot`
- **Indexes Created (22):** `idx_academic_year_tenant_id`, `idx_batch_tenant_id`, `idx_department_tenant_id`, `idx_program_tenant_id`, `idx_course_tenant_id`, `idx_subject_tenant_id`, `idx_room_tenant_id`, `idx_semester_tenant_id`, `idx_curriculum_tenant_id`, `idx_curriculum_course_tenant_id`, `idx_course_offering_tenant_id`, `idx_course_prerequisite_tenant_id`, `idx_course_registration_tenant_id`, `idx_credit_rule_tenant_id`, `idx_section_tenant_id`, `idx_section_faculty_tenant_id`, `idx_section_student_tenant_id`, `idx_class_schedule_tenant_id`, `idx_time_slot_tenant_id`, `idx_timetable_slot_tenant_id`, `idx_add_drop_request_tenant_id`, `idx_faculty_tenant_id`

### `V13__add_tenant_id_to_student_and_admission.sql` (79 lines)
- **Tables Altered (13):** `admission_application`, `admission_inquiry`, `applicant`, `applicant_document`, `guardians`, `student_academic_records`, `student_categories`, `student_documents`, `student_enrollments`, `student_history`, `student_photos`, `student_status_history`, `students`
- **Indexes Created (13):** `idx_admission_application_tenant_id`, `idx_admission_inquiry_tenant_id`, `idx_applicant_tenant_id`, `idx_applicant_document_tenant_id`, `idx_guardians_tenant_id`, `idx_student_academic_records_tenant_id`, `idx_student_categories_tenant_id`, `idx_student_documents_tenant_id`, `idx_student_enrollments_tenant_id`, `idx_student_history_tenant_id`, `idx_student_photos_tenant_id`, `idx_student_status_history_tenant_id`, `idx_students_tenant_id`

### `V14__add_tenant_id_to_finance_and_attendance.sql` (89 lines)
- **Tables Altered (16):** `attendance_alert`, `attendance_correction`, `fee_head`, `fee_structure`, `fee_structure_component`, `finance_concession`, `finance_payment`, `finance_payment_allocation`, `finance_receipt`, `finance_scholarship`, `finance_student_scholarship`, `leave_request`, `notifications`, `student_attendance_record`, `student_fee`, `student_fee_component`
- **Indexes Created (16):** `idx_attendance_alert_tenant_id`, `idx_attendance_correction_tenant_id`, `idx_student_attendance_record_tenant_id`, `idx_leave_request_tenant_id`, `idx_fee_head_tenant_id`, `idx_fee_structure_tenant_id`, `idx_fee_structure_component_tenant_id`, `idx_finance_concession_tenant_id`, `idx_finance_payment_tenant_id`, `idx_finance_payment_allocation_tenant_id`, `idx_finance_receipt_tenant_id`, `idx_finance_scholarship_tenant_id`, `idx_finance_student_scholarship_tenant_id`, `idx_student_fee_tenant_id`, `idx_student_fee_component_tenant_id`, `idx_notifications_tenant_id`

### `V15__enable_postgres_rls_tenant_tables.sql` (426 lines)
- **Tables Altered (53):** `academic_year`, `add_drop_request`, `admission_application`, `admission_inquiry`, `applicant`, `applicant_document`, `attendance_alert`, `attendance_correction`, `batch`, `campus`, `class_schedule`, `course`, `course_offering`, `course_prerequisite`, `course_registration`, `credit_rule`, `curriculum`, `curriculum_course`, `department`, `faculty`, `fee_head`, `fee_structure`, `fee_structure_component`, `finance_concession`, `finance_payment`, `finance_payment_allocation`, `finance_receipt`, `finance_scholarship`, `finance_student_scholarship`, `guardians`, `leave_request`, `notifications`, `program`, `room`, `section`, `section_faculty`, `section_student`, `semester`, `student_academic_records`, `student_attendance_record`, `student_categories`, `student_documents`, `student_enrollments`, `student_fee`, `student_fee_component`, `student_history`, `student_photos`, `student_status_history`, `students`, `subject`, `time_slot`, `timetable_slot`, `users`
- **RLS Policies Created (53):** `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`

### `V16__create_subscription_tables.sql` (35 lines)
- **Tables Created (2):** `subscription_plans`, `tenant_subscriptions`
- **Indexes Created (2):** `idx_tenant_subscriptions_tenant_id`, `idx_tenant_subscriptions_is_active`

### `V17__complete_tenant_registry_and_branding.sql` (33 lines)
- **Tables Created (1):** `tenant_branding`
- **Tables Altered (1):** `tenant_registry`
- **Indexes Created (5):** `idx_tenant_registry_subdomain`, `idx_tenant_registry_account_status`, `idx_tenant_registry_stripe_customer`, `idx_tenant_registry_razorpay_customer`, `idx_tenant_registry_razorpay_subscription`

### `V18__fix_tenant_identity.sql` (17 lines)
- **Tables Altered (1):** `users`
- **Indexes Created (1):** `idx_users_tenant_email`

### `V19__add_performance_indices.sql` (16 lines)
- **Indexes Created (4):** `CONCURRENTLY`, `CONCURRENTLY`, `CONCURRENTLY`, `CONCURRENTLY`

### `V20__create_public_leads_table.sql` (17 lines)
- **Tables Created (1):** `public_leads`
- **Indexes Created (2):** `idx_public_leads_email`, `idx_public_leads_created_at`

### `V21__create_hostel_tables.sql` (101 lines)
- **Tables Created (5):** `hostels`, `hostel_rooms`, `hostel_allocations`, `hostel_visitors`, `hostel_maintenance_requests`
- **Tables Altered (5):** `hostel_allocations`, `hostel_maintenance_requests`, `hostel_rooms`, `hostel_visitors`, `hostels`
- **Indexes Created (5):** `idx_hostels_tenant`, `idx_hostel_rooms_tenant`, `idx_hostel_allocations_tenant`, `idx_hostel_visitors_tenant`, `idx_hostel_maintenance_tenant`
- **RLS Policies Created (5):** `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`

### `V22__create_procurement_inventory_tables.sql` (66 lines)
- **Tables Created (3):** `vendors`, `inventory_items`, `purchase_orders`
- **Tables Altered (3):** `inventory_items`, `purchase_orders`, `vendors`
- **Indexes Created (3):** `idx_vendors_tenant`, `idx_inventory_items_tenant`, `idx_purchase_orders_tenant`
- **RLS Policies Created (3):** `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`

### `V23__create_asset_management_tables.sql` (43 lines)
- **Tables Created (2):** `institutional_assets`, `asset_maintenance_logs`
- **Tables Altered (2):** `asset_maintenance_logs`, `institutional_assets`
- **Indexes Created (2):** `idx_institutional_assets_tenant`, `idx_asset_maintenance_tenant`
- **RLS Policies Created (2):** `tenant_isolation_policy`, `tenant_isolation_policy`

### `V24__create_research_grants_tables.sql` (43 lines)
- **Tables Created (2):** `research_projects`, `research_outputs`
- **Tables Altered (2):** `research_outputs`, `research_projects`
- **Indexes Created (2):** `idx_research_projects_tenant`, `idx_research_outputs_tenant`
- **RLS Policies Created (2):** `tenant_isolation_policy`, `tenant_isolation_policy`

### `V25__create_placement_alumni_tables.sql` (116 lines)
- **Tables Created (6):** `placement_companies`, `placement_jobs`, `placement_applications`, `alumni_profiles`, `alumni_events`, `alumni_donations`
- **Tables Altered (6):** `alumni_donations`, `alumni_events`, `alumni_profiles`, `placement_applications`, `placement_companies`, `placement_jobs`
- **Indexes Created (6):** `idx_placement_companies_tenant`, `idx_placement_jobs_tenant`, `idx_placement_applications_tenant`, `idx_alumni_profiles_tenant`, `idx_alumni_events_tenant`, `idx_alumni_donations_tenant`
- **RLS Policies Created (6):** `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`

### `V26__create_governance_and_student_ops_tables.sql` (129 lines)
- **Tables Created (7):** `org_governance_bodies`, `student_holds`, `student_health_records`, `exam_question_bank`, `fee_installment_plans`, `hr_job_openings`, `hr_appraisals`
- **Tables Altered (7):** `exam_question_bank`, `fee_installment_plans`, `hr_appraisals`, `hr_job_openings`, `org_governance_bodies`, `student_health_records`, `student_holds`
- **Indexes Created (7):** `idx_org_governance_tenant`, `idx_student_holds_tenant`, `idx_student_health_tenant`, `idx_exam_qbank_tenant`, `idx_fee_installments_tenant`, `idx_hr_openings_tenant`, `idx_hr_appraisals_tenant`
- **RLS Policies Created (7):** `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`

### `V27__create_accounting_and_scholarships.sql` (117 lines)
- **Tables Created (6):** `gl_accounts`, `gl_journal_entries`, `department_budgets`, `accounts_payable_bills`, `scholarship_programs`, `student_scholarship_awards`
- **Tables Altered (6):** `accounts_payable_bills`, `department_budgets`, `gl_accounts`, `gl_journal_entries`, `scholarship_programs`, `student_scholarship_awards`
- **Indexes Created (6):** `idx_gl_accounts_tenant`, `idx_gl_journal_tenant`, `idx_dept_budgets_tenant`, `idx_ap_bills_tenant`, `idx_scholarships_tenant`, `idx_scholarship_awards_tenant`
- **RLS Policies Created (6):** `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`

### `V28__create_exam_ops_and_graduation.sql` (83 lines)
- **Tables Created (4):** `exam_hall_tickets`, `exam_invigilators`, `exam_revaluations`, `graduation_audits`
- **Tables Altered (4):** `exam_hall_tickets`, `exam_invigilators`, `exam_revaluations`, `graduation_audits`
- **Indexes Created (4):** `idx_hall_tickets_tenant`, `idx_exam_invigilators_tenant`, `idx_exam_reval_tenant`, `idx_grad_audits_tenant`
- **RLS Policies Created (4):** `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`

### `V29__create_security_and_access_ops.sql` (56 lines)
- **Tables Created (3):** `api_access_keys`, `user_login_activities`, `delegated_access_grants`
- **Tables Altered (3):** `api_access_keys`, `delegated_access_grants`, `user_login_activities`
- **Indexes Created (3):** `idx_api_keys_tenant`, `idx_login_activity_tenant`, `idx_delegated_access_tenant`
- **RLS Policies Created (3):** `tenant_isolation_policy`, `tenant_isolation_policy`, `tenant_isolation_policy`

### `V30__add_optimistic_locking_and_composite_indexes.sql` (16 lines)
- **Tables Altered (2):** `finance_payment`, `student_fee`
- **Indexes Created (3):** `idx_student_fee_tenant_student`, `idx_finance_payment_tenant_student`, `idx_student_attendance_tenant_date`

---

## 12. Hierarchical JPA Domain Entity Catalog

All **131 JPA `@Entity` models** grouped by backend domain:

### Entity Domain: `ERPApplication.java` (1 entity class(es))

#### `ERPApplication` → Table `erpapplication`
- **Source:** `backend/src/main/java/com/erp/ERPApplication.java`

### Entity Domain: `academic` (22 entity class(es))

#### `AcademicYear` → Table `academic_year`
- **Source:** `backend/src/main/java/com/erp/academic/academic_year/entity/AcademicYear.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `isActive` | `Boolean` |
| `createdAt` | `Instant` |
| `updatedAt` | `Instant` |

#### `Batch` → Table `batch`
- **Source:** `backend/src/main/java/com/erp/academic/batch/entity/Batch.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `code` | `String` |
| `programId` | `Long` |
| `admissionYear` | `Integer` |
| `graduationYear` | `Integer` |
| `academicYearId` | `Long` |
| `isActive` | `Boolean` |
| `createdAt` | `Instant` |
| `updatedAt` | `Instant` |

#### `Course` → Table `course`
- **Source:** `backend/src/main/java/com/erp/academic/course/entity/Course.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `code` | `String` |
| `name` | `String` |
| `courseType` | `String` |
| `credits` | `Integer` |
| `departmentId` | `Long` |
| `programId` | `Long` |
| `isActive` | `Boolean` |
| `createdAt` | `Instant` |
| `updatedAt` | `Instant` |

#### `CoursePrerequisite` → Table `course_prerequisite`
- **Source:** `backend/src/main/java/com/erp/academic/course/entity/CoursePrerequisite.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `course` | `Course` |
| `prerequisiteCourse` | `Course` |

#### `CourseOffering` → Table `course_offering`
- **Source:** `backend/src/main/java/com/erp/academic/course_offering/entity/CourseOffering.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `course` | `Course` |
| `semester` | `Semester` |
| `maxCapacity` | `Integer` |
| `isPublished` | `Boolean` |

#### `CourseOfferingRepository` → Table `courseofferingrepository`
- **Source:** `backend/src/main/java/com/erp/academic/course_offering/repository/CourseOfferingRepository.java`

#### `AddDropRequest` → Table `add_drop_request`
- **Source:** `backend/src/main/java/com/erp/academic/course_registration/entity/AddDropRequest.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `studentId` | `Long` |
| `courseOfferingId` | `Long` |
| `requestType` | `String` |
| `status` | `String` |
| `reason` | `String` |
| `processedBy` | `Long` |
| `createdAt` | `Instant` |

#### `CourseRegistration` → Table `course_registration`
- **Source:** `backend/src/main/java/com/erp/academic/course_registration/entity/CourseRegistration.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `student` | `Student` |
| `courseOffering` | `CourseOffering` |
| `section` | `Section` |
| `status` | `RegistrationStatus` |
| `registeredAt` | `Instant` |
| `droppedAt` | `Instant` |

#### `CourseRegistrationRepository` → Table `courseregistrationrepository`
- **Source:** `backend/src/main/java/com/erp/academic/course_registration/repository/CourseRegistrationRepository.java`

#### `CreditRule` → Table `credit_rule`
- **Source:** `backend/src/main/java/com/erp/academic/credit/entity/CreditRule.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `semester` | `Semester` |
| `maxCreditsLimit` | `Integer` |
| `minCreditsRequired` | `Integer` |

#### `Curriculum` → Table `curriculum`
- **Source:** `backend/src/main/java/com/erp/academic/curriculum/entity/Curriculum.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `version` | `String` |
| `programId` | `Long` |
| `semesterId` | `Long` |
| `effectiveAcademicYearId` | `Long` |
| `totalCredits` | `Integer` |
| `isActive` | `Boolean` |
| `createdAt` | `Instant` |
| `updatedAt` | `Instant` |

#### `CurriculumCourse` → Table `curriculum_course`
- **Source:** `backend/src/main/java/com/erp/academic/curriculum/entity/CurriculumCourse.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `curriculumId` | `Long` |
| `courseId` | `Long` |
| `courseCode` | `String` |
| `courseName` | `String` |
| `classification` | `String` |
| `credits` | `Integer` |
| `createdAt` | `Instant` |

#### `Program` → Table `program`
- **Source:** `backend/src/main/java/com/erp/academic/program/entity/Program.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `code` | `String` |
| `degree` | `String` |
| `duration` | `Integer` |
| `departmentId` | `Long` |
| `isActive` | `Boolean` |
| `createdAt` | `Instant` |
| `updatedAt` | `Instant` |

#### `Room` → Table `room`
- **Source:** `backend/src/main/java/com/erp/academic/room/entity/Room.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `capacity` | `Integer` |
| `isActive` | `Boolean` |

#### `Section` → Table `section`
- **Source:** `backend/src/main/java/com/erp/academic/section/entity/Section.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `capacity` | `Integer` |
| `currentEnrollment` | `Integer` |
| `isActive` | `Boolean` |
| `createdAt` | `Instant` |
| `updatedAt` | `Instant` |

#### `SectionFaculty` → Table `section_faculty`
- **Source:** `backend/src/main/java/com/erp/academic/section/entity/SectionFaculty.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `sectionId` | `Long` |
| `facultyId` | `Long` |
| `subjectId` | `Long` |
| `role` | `String` |
| `assignedAt` | `Instant` |

#### `SectionStudent` → Table `section_student`
- **Source:** `backend/src/main/java/com/erp/academic/section/entity/SectionStudent.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `sectionId` | `Long` |
| `studentId` | `Long` |
| `assignedAt` | `Instant` |
| `isActive` | `Boolean` |

#### `Semester` → Table `semester`
- **Source:** `backend/src/main/java/com/erp/academic/semester/entity/Semester.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `semesterNumber` | `Integer` |
| `academicYearId` | `Long` |
| `isActive` | `Boolean` |
| `createdAt` | `Instant` |
| `updatedAt` | `Instant` |

#### `Subject` → Table `subject`
- **Source:** `backend/src/main/java/com/erp/academic/subject/entity/Subject.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `code` | `String` |
| `name` | `String` |
| `subjectType` | `String` |
| `credits` | `Integer` |
| `isPractical` | `Boolean` |
| `departmentId` | `Long` |
| `courseId` | `Long` |
| `programId` | `Long` |
| `isActive` | `Boolean` |
| `createdAt` | `Instant` |
| `updatedAt` | `Instant` |

#### `ClassSchedule` → Table `class_schedule`
- **Source:** `backend/src/main/java/com/erp/academic/timetable/entity/ClassSchedule.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `section` | `Section` |
| `room` | `Room` |
| `timeSlot` | `TimeSlot` |
| `facultyId` | `Long` |

#### `TimeSlot` → Table `time_slot`
- **Source:** `backend/src/main/java/com/erp/academic/timetable/entity/TimeSlot.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `dayOfWeek` | `DayOfWeek` |
| `startTime` | `LocalTime` |
| `endTime` | `LocalTime` |

#### `TimetableSlot` → Table `timetable_slot`
- **Source:** `backend/src/main/java/com/erp/academic/timetable/entity/TimetableSlot.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `sectionId` | `Long` |
| `facultyId` | `Long` |
| `roomId` | `Long` |
| `dayOfWeek` | `DayOfWeek` |
| `startTime` | `LocalTime` |
| `endTime` | `LocalTime` |
| `isActive` | `Boolean` |

### Entity Domain: `admission` (4 entity class(es))

#### `Applicant` → Table `applicant`
- **Source:** `backend/src/main/java/com/erp/admission/applicant/entity/Applicant.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `firstName` | `String` |
| `lastName` | `String` |
| `email` | `String` |
| `phone` | `String` |
| `dateOfBirth` | `LocalDate` |
| `gender` | `String` |
| `address` | `String` |
| `userId` | `Long` |
| `createdAt` | `Instant` |
| `updatedAt` | `Instant` |

#### `AdmissionApplication` → Table `admission_application`
- **Source:** `backend/src/main/java/com/erp/admission/application/entity/AdmissionApplication.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `applicationNumber` | `String` |
| `applicant` | `Applicant` |
| `program` | `Program` |
| `academicYear` | `AcademicYear` |
| `status` | `ApplicationStatus` |
| `meritScore` | `Double` |
| `reviewerRemarks` | `String` |
| `submittedAt` | `Instant` |
| `createdAt` | `Instant` |
| `updatedAt` | `Instant` |

#### `ApplicantDocument` → Table `applicant_document`
- **Source:** `backend/src/main/java/com/erp/admission/document/entity/ApplicantDocument.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `applicant` | `Applicant` |
| `documentType` | `String` |
| `fileUrl` | `String` |
| `verificationStatus` | `String` |
| `remarks` | `String` |
| `uploadedAt` | `Instant` |
| `verifiedAt` | `Instant` |

#### `AdmissionInquiry` → Table `admission_inquiry`
- **Source:** `backend/src/main/java/com/erp/admission/inquiry/entity/AdmissionInquiry.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `prospectName` | `String` |
| `email` | `String` |
| `phone` | `String` |
| `programOfInterest` | `String` |
| `status` | `String` |
| `notes` | `String` |
| `createdAt` | `Instant` |

### Entity Domain: `attendance` (4 entity class(es))

#### `AttendanceCorrection` → Table `attendance_correction`
- **Source:** `backend/src/main/java/com/erp/attendance/correction/entity/AttendanceCorrection.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `attendanceRecordId` | `Long` |
| `oldStatus` | `String` |
| `newStatus` | `String` |
| `reason` | `String` |
| `requestedBy` | `Long` |
| `approvedBy` | `Long` |
| `status` | `String` |
| `requestedAt` | `Instant` |

#### `StudentAttendanceRecord` → Table `uq_student_schedule_attendance`
- **Source:** `backend/src/main/java/com/erp/attendance/entity/StudentAttendanceRecord.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `studentId` | `Long` |
| `scheduleId` | `Long` |
| `attendanceDate` | `LocalDate` |
| `status` | `String` |
| `markedByFacultyId` | `Long` |
| `remarks` | `String` |
| `createdAt` | `Instant` |
| `updatedAt` | `Instant` |
| `isActive` | `Boolean` |

#### `LeaveRequest` → Table `leave_request`
- **Source:** `backend/src/main/java/com/erp/attendance/leave/entity/LeaveRequest.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `studentId` | `Long` |
| `startDate` | `LocalDate` |
| `endDate` | `LocalDate` |
| `reason` | `String` |
| `status` | `String` |
| `createdAt` | `Instant` |

#### `AttendanceAlert` → Table `attendance_alert`
- **Source:** `backend/src/main/java/com/erp/attendance/policy/entity/AttendanceAlert.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `studentId` | `Long` |
| `courseOfferingId` | `Long` |
| `alertType` | `String` |
| `message` | `String` |
| `status` | `String` |
| `createdAt` | `Instant` |

### Entity Domain: `auth` (3 entity class(es))

#### `AppUser` → Table `uk_users_tenant_email`
- **Source:** `backend/src/main/java/com/erp/auth/entity/AppUser.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `username` | `String` |
| `password` | `String` |
| `email` | `String` |
| `role` | `Role` |
| `enabled` | `boolean` |
| `createdAt` | `LocalDateTime` |
| `updatedAt` | `LocalDateTime` |

#### `PasswordResetToken` → Table `password_reset_tokens`
- **Source:** `backend/src/main/java/com/erp/auth/entity/PasswordResetToken.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `token` | `String` |
| `expiryDate` | `Instant` |
| `user` | `AppUser` |

#### `RefreshToken` → Table `refresh_tokens`
- **Source:** `backend/src/main/java/com/erp/auth/entity/RefreshToken.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `token` | `String` |
| `expiryDate` | `Instant` |
| `user` | `AppUser` |

### Entity Domain: `campus` (1 entity class(es))

#### `Campus` → Table `campus`
- **Source:** `backend/src/main/java/com/erp/campus/entity/Campus.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `address` | `String` |
| `institutionId` | `Long` |
| `createdAt` | `Instant` |
| `updatedAt` | `Instant` |

### Entity Domain: `core.core` (30 entity class(es))

#### `Batch` → Table `academic_batches`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/academic/Batch.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `academicYear` | `String` |
| `currentSemester` | `Integer` |
| `department` | `Department` |

#### `Course` → Table `uk_academic_course_code_tenant`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/academic/Course.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `code` | `String` |
| `name` | `String` |
| `credits` | `Integer` |
| `department` | `Department` |

#### `CourseOffering` → Table `academic_course_offerings`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/academic/CourseOffering.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `course` | `Course` |
| `faculty` | `Faculty` |
| `batch` | `Batch` |
| `semester` | `String` |

#### `Department` → Table `uk_academic_dept_code_tenant`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/academic/Department.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `name` | `String` |
| `code` | `String` |

#### `Exam` → Table `academic_exams`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/academic/Exam.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `name` | `String` |
| `title` | `String` |
| `examDate` | `LocalDate` |
| `scheduledStartTime` | `LocalDateTime` |
| `durationMinutes` | `Integer` |
| `totalMarks` | `BigDecimal` |
| `maxMarks` | `BigDecimal` |
| `passingMarks` | `BigDecimal` |
| `status` | `ExamStatus` |
| `courseOffering` | `CourseOffering` |
| `courseId` | `Long` |
| `examPin` | `String` |
| `allowedIpSubnet` | `String` |
| `sebConfigKey` | `String` |
| `questions` | `List<ExamQuestion>` |

#### `ExamQuestion` → Table `academic_exam_questions`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/academic/ExamQuestion.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `exam` | `Exam` |
| `questionText` | `String` |
| `questionType` | `String` |
| `optionsJson` | `String` |
| `correctAnswer` | `String` |
| `marks` | `BigDecimal` |
| `orderIndex` | `Integer` |

#### `ExamSubmission` → Table `academic_exam_submissions`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/academic/ExamSubmission.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `exam` | `Exam` |
| `student` | `Student` |
| `startedAt` | `LocalDateTime` |
| `submittedAt` | `LocalDateTime` |
| `score` | `BigDecimal` |
| `status` | `String` |
| `answersJson` | `String` |
| `clientIp` | `String` |
| `sebRequestHash` | `String` |

#### `Faculty` → Table `uk_academic_faculty_emp_tenant`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/academic/Faculty.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `employeeId` | `String` |
| `firstName` | `String` |
| `lastName` | `String` |
| `email` | `String` |
| `designation` | `String` |
| `department` | `Department` |

#### `GradeScale` → Table `academic_grade_scales`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/academic/GradeScale.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `grade` | `String` |
| `minMarks` | `BigDecimal` |
| `maxMarks` | `BigDecimal` |
| `gradePoint` | `BigDecimal` |

#### `StudentResult` → Table `uk_core_student_result_exam_student_tenant`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/academic/StudentResult.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `student` | `Student` |
| `exam` | `Exam` |
| `marksObtained` | `BigDecimal` |
| `gradeLabel` | `String` |
| `gradePoint` | `BigDecimal` |
| `remarks` | `String` |

#### `AuditLog` → Table `system_audit_logs`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/audit/AuditLog.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `actionType` | `String` |
| `entityType` | `String` |
| `entityId` | `String` |
| `actorUsername` | `String` |
| `actorRole` | `String` |
| `ipAddress` | `String` |
| `description` | `String` |
| `oldValue` | `String` |
| `newValue` | `String` |
| `timestamp` | `LocalDateTime` |

#### `BaseTenantEntity` → Table `basetenantentity`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/base/BaseTenantEntity.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `tenantId` | `String` |
| `createdAt` | `LocalDateTime` |
| `updatedAt` | `LocalDateTime` |

#### `SubscriptionPlan` → Table `core_subscription_plans`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/billing/SubscriptionPlan.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `stripePriceId` | `String` |
| `maxStudents` | `Integer` |

#### `TenantSubscription` → Table `core_tenant_subscriptions`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/billing/TenantSubscription.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `tenantId` | `String` |
| `razorpaySubscriptionId` | `String` |
| `stripeCustomerId` | `String` |
| `stripeSubscriptionId` | `String` |
| `status` | `String` |
| `currentPeriodEnd` | `LocalDateTime` |
| `plan` | `SubscriptionPlan` |

#### `CommunicationLog` → Table `academic_core_communication_logs`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/communication/CommunicationLog.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `channel` | `CommunicationChannel` |
| `triggerType` | `TriggerType` |
| `recipientPhone` | `String` |
| `recipientName` | `String` |
| `studentEnrollment` | `String` |
| `studentName` | `String` |
| `subject` | `String` |
| `messageContent` | `String` |
| `deliveryStatus` | `DeliveryStatus` |
| `gatewayReferenceId` | `String` |
| `directChatLink` | `String` |
| `sentAt` | `LocalDateTime` |

#### `FeeHead` → Table `uk_core_fee_head_name_tenant`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/finance/FeeHead.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `name` | `String` |
| `description` | `String` |
| `active` | `Boolean` |

#### `FeePayment` → Table `finance_fee_payments`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/finance/FeePayment.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `studentInvoice` | `StudentInvoice` |
| `amount` | `BigDecimal` |
| `paymentMethod` | `String` |
| `referenceNumber` | `String` |
| `paymentDate` | `LocalDateTime` |
| `notes` | `String` |

#### `FeeStructure` → Table `finance_fee_structures`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/finance/FeeStructure.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `name` | `String` |
| `totalAmount` | `BigDecimal` |
| `batch` | `Batch` |
| `items` | `List<FeeStructureItem>` |

#### `FeeStructureItem` → Table `finance_fee_structure_items`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/finance/FeeStructureItem.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `feeStructure` | `FeeStructure` |
| `feeHead` | `FeeHead` |
| `amount` | `BigDecimal` |

#### `StudentInvoice` → Table `uk_core_invoice_number_tenant`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/finance/StudentInvoice.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `invoiceNumber` | `String` |
| `student` | `Student` |
| `feeStructure` | `FeeStructure` |
| `grossAmount` | `BigDecimal` |
| `discount` | `BigDecimal` |
| `netAmount` | `BigDecimal` |
| `amountPaid` | `BigDecimal` |
| `dueDate` | `LocalDate` |
| `status` | `InvoiceStatus` |
| `payments` | `List<FeePayment>` |

#### `LeaveRequest` → Table `hr_leave_requests`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/hr/LeaveRequest.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `faculty` | `Faculty` |
| `startDate` | `LocalDate` |
| `endDate` | `LocalDate` |
| `reason` | `String` |
| `status` | `LeaveStatus` |
| `reviewedBy` | `String` |
| `reviewNotes` | `String` |
| `reviewedAt` | `LocalDateTime` |

#### `PayrollRecord` → Table `uk_core_payroll_faculty_period_tenant`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/hr/PayrollRecord.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `faculty` | `Faculty` |
| `month` | `Integer` |
| `year` | `Integer` |
| `baseSalary` | `BigDecimal` |
| `deductions` | `BigDecimal` |
| `netSalary` | `BigDecimal` |
| `paymentDate` | `LocalDate` |
| `status` | `PayrollStatus` |

#### `BookAsset` → Table `uk_library_book_isbn_tenant`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/library/BookAsset.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `title` | `String` |
| `author` | `String` |
| `isbn` | `String` |
| `totalCopies` | `Integer` |
| `availableCopies` | `Integer` |

#### `LibraryIssue` → Table `library_issues`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/library/LibraryIssue.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `bookAsset` | `BookAsset` |
| `student` | `Student` |
| `issueDate` | `LocalDate` |
| `dueDate` | `LocalDate` |
| `returnDate` | `LocalDate` |
| `status` | `IssueStatus` |

#### `AttendanceRecord` → Table `core_attendance_records`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/operations/AttendanceRecord.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `student` | `Student` |
| `timetableEntry` | `TimetableEntry` |
| `date` | `LocalDate` |
| `status` | `AttendanceStatus` |

#### `TimetableEntry` → Table `core_timetable_entries`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/operations/TimetableEntry.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `courseOffering` | `CourseOffering` |
| `dayOfWeek` | `String` |
| `startTime` | `LocalTime` |
| `endTime` | `LocalTime` |
| `roomNumber` | `String` |

#### `Student` → Table `uk_core_student_enrollment_tenant`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/student/Student.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `enrollmentNumber` | `String` |
| `firstName` | `String` |
| `lastName` | `String` |
| `email` | `String` |
| `department` | `Department` |
| `batch` | `Batch` |
| `status` | `EnrollmentStatus` |

#### `RouteAssignment` → Table `transport_route_assignments`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/transport/RouteAssignment.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `student` | `Student` |
| `route` | `TransportRoute` |
| `pickupStop` | `String` |
| `assignedDate` | `LocalDate` |
| `active` | `Boolean` |

#### `TransportRoute` → Table `transport_routes`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/transport/TransportRoute.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `routeName` | `String` |
| `stops` | `String` |
| `vehicle` | `Vehicle` |
| `monthlyFee` | `BigDecimal` |

#### `Vehicle` → Table `uk_transport_vehicle_reg_tenant`
- **Source:** `backend/src/main/java/com/edupulse/core/domain/transport/Vehicle.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `registrationNumber` | `String` |
| `capacity` | `Integer` |
| `driverName` | `String` |

### Entity Domain: `department` (1 entity class(es))

#### `Department` → Table `department`
- **Source:** `backend/src/main/java/com/erp/department/entity/Department.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `code` | `String` |
| `campusId` | `Long` |
| `createdAt` | `Instant` |
| `updatedAt` | `Instant` |

### Entity Domain: `disaster_recovery` (1 entity class(es))

#### `DisasterRecoveryLog` → Table `idx_dr_log_status`
- **Source:** `backend/src/main/java/com/erp/disaster_recovery/entity/DisasterRecoveryLog.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `timestamp` | `LocalDateTime` |
| `s3Url` | `String` |
| `status` | `BackupStatus` |
| `backupSizeBytes` | `Long` |
| `durationMs` | `Long` |
| `errorMessage` | `String` |

### Entity Domain: `enterprise` (38 entity class(es))

#### `AccountsPayableBill` → Table `accounts_payable_bills`
- **Source:** `backend/src/main/java/com/erp/enterprise/accounting/entity/AccountsPayableBill.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `vendorName` | `String` |
| `billNumber` | `String` |
| `billDate` | `LocalDate` |
| `dueDate` | `LocalDate` |
| `amount` | `BigDecimal` |
| `status` | `String` |
| `paidAt` | `LocalDateTime` |

#### `DepartmentBudget` → Table `department_budgets`
- **Source:** `backend/src/main/java/com/erp/enterprise/accounting/entity/DepartmentBudget.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `departmentName` | `String` |
| `fiscalYear` | `String` |
| `allocatedAmount` | `BigDecimal` |
| `spentAmount` | `BigDecimal` |
| `status` | `String` |
| `createdAt` | `LocalDateTime` |

#### `GlAccount` → Table `gl_accounts`
- **Source:** `backend/src/main/java/com/erp/enterprise/accounting/entity/GlAccount.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `accountCode` | `String` |
| `accountName` | `String` |
| `accountType` | `String` |
| `currentBalance` | `BigDecimal` |
| `isActive` | `Boolean` |
| `createdAt` | `LocalDateTime` |

#### `GlJournalEntry` → Table `gl_journal_entries`
- **Source:** `backend/src/main/java/com/erp/enterprise/accounting/entity/GlJournalEntry.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `entryNumber` | `String` |
| `entryDate` | `LocalDate` |
| `description` | `String` |
| `debitAccountId` | `Long` |
| `creditAccountId` | `Long` |
| `amount` | `BigDecimal` |
| `referenceType` | `String` |
| `status` | `String` |
| `createdAt` | `LocalDateTime` |

#### `ScholarshipProgram` → Table `scholarship_programs`
- **Source:** `backend/src/main/java/com/erp/enterprise/accounting/entity/ScholarshipProgram.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `code` | `String` |
| `discountType` | `String` |
| `discountValue` | `BigDecimal` |
| `eligibilityCriteria` | `String` |
| `maxAwards` | `Integer` |
| `awardedCount` | `Integer` |
| `isActive` | `Boolean` |
| `createdAt` | `LocalDateTime` |

#### `StudentScholarshipAward` → Table `student_scholarship_awards`
- **Source:** `backend/src/main/java/com/erp/enterprise/accounting/entity/StudentScholarshipAward.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `scholarshipId` | `Long` |
| `studentId` | `Long` |
| `studentName` | `String` |
| `awardedAmount` | `BigDecimal` |
| `academicYear` | `String` |
| `status` | `String` |
| `awardedAt` | `LocalDateTime` |

#### `AlumniDonation` → Table `alumni_donations`
- **Source:** `backend/src/main/java/com/erp/enterprise/alumni/entity/AlumniDonation.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `alumniId` | `Long` |
| `donorName` | `String` |
| `campaignName` | `String` |
| `amount` | `BigDecimal` |
| `donatedAt` | `LocalDate` |

#### `AlumniEvent` → Table `alumni_events`
- **Source:** `backend/src/main/java/com/erp/enterprise/alumni/entity/AlumniEvent.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `title` | `String` |
| `eventDate` | `LocalDate` |
| `location` | `String` |
| `description` | `String` |
| `createdAt` | `LocalDateTime` |

#### `AlumniProfile` → Table `alumni_profiles`
- **Source:** `backend/src/main/java/com/erp/enterprise/alumni/entity/AlumniProfile.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `fullName` | `String` |
| `graduationYear` | `Integer` |
| `programName` | `String` |
| `email` | `String` |
| `phone` | `String` |
| `currentCompany` | `String` |
| `designation` | `String` |
| `city` | `String` |
| `createdAt` | `LocalDateTime` |

#### `AssetMaintenanceLog` → Table `asset_maintenance_logs`
- **Source:** `backend/src/main/java/com/erp/enterprise/assets/entity/AssetMaintenanceLog.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `assetId` | `Long` |
| `maintenanceType` | `String` |
| `notes` | `String` |
| `cost` | `BigDecimal` |
| `performedAt` | `LocalDate` |

#### `InstitutionalAsset` → Table `institutional_assets`
- **Source:** `backend/src/main/java/com/erp/enterprise/assets/entity/InstitutionalAsset.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `assetTag` | `String` |
| `name` | `String` |
| `category` | `String` |
| `location` | `String` |
| `assignedTo` | `String` |
| `purchaseDate` | `LocalDate` |
| `purchaseCost` | `BigDecimal` |
| `depreciationRatePct` | `BigDecimal` |
| `currentBookValue` | `BigDecimal` |
| `conditionStatus` | `String` |
| `lifecycleStatus` | `String` |
| `lastAuditDate` | `LocalDate` |
| `createdAt` | `LocalDateTime` |

#### `ExamHallTicket` → Table `exam_hall_tickets`
- **Source:** `backend/src/main/java/com/erp/enterprise/examops/entity/ExamHallTicket.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `examName` | `String` |
| `studentId` | `Long` |
| `studentName` | `String` |
| `rollNumber` | `String` |
| `examCenter` | `String` |
| `roomNumber` | `String` |
| `seatNumber` | `String` |
| `ticketCode` | `String` |
| `isEligible` | `Boolean` |
| `issuedAt` | `LocalDateTime` |

#### `ExamInvigilator` → Table `exam_invigilators`
- **Source:** `backend/src/main/java/com/erp/enterprise/examops/entity/ExamInvigilator.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `examName` | `String` |
| `facultyName` | `String` |
| `roomNumber` | `String` |
| `examDate` | `LocalDate` |
| `sessionSlot` | `String` |
| `status` | `String` |

#### `ExamRevaluation` → Table `exam_revaluations`
- **Source:** `backend/src/main/java/com/erp/enterprise/examops/entity/ExamRevaluation.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `studentId` | `Long` |
| `studentName` | `String` |
| `courseCode` | `String` |
| `originalMarks` | `Integer` |
| `revisedMarks` | `Integer` |
| `graceMarks` | `Integer` |
| `reason` | `String` |
| `status` | `String` |
| `requestedAt` | `LocalDateTime` |

#### `GraduationAudit` → Table `graduation_audits`
- **Source:** `backend/src/main/java/com/erp/enterprise/examops/entity/GraduationAudit.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `studentId` | `Long` |
| `studentName` | `String` |
| `programName` | `String` |
| `requiredCredits` | `Integer` |
| `completedCredits` | `Integer` |
| `cgpa` | `BigDecimal` |
| `hasActiveHolds` | `Boolean` |
| `eligibilityStatus` | `String` |
| `auditedAt` | `LocalDateTime` |

#### `Hostel` → Table `hostels`
- **Source:** `backend/src/main/java/com/erp/enterprise/hostel/entity/Hostel.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `code` | `String` |
| `hostelType` | `String` |
| `wardenName` | `String` |
| `wardenPhone` | `String` |
| `totalCapacity` | `Integer` |
| `isActive` | `Boolean` |
| `createdAt` | `LocalDateTime` |

#### `HostelAllocation` → Table `hostel_allocations`
- **Source:** `backend/src/main/java/com/erp/enterprise/hostel/entity/HostelAllocation.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `roomId` | `Long` |
| `studentId` | `Long` |
| `studentName` | `String` |
| `bedNumber` | `String` |
| `messPlan` | `String` |
| `monthlyMessFee` | `BigDecimal` |
| `checkInDate` | `LocalDate` |
| `checkOutDate` | `LocalDate` |
| `status` | `String` |

#### `HostelMaintenanceRequest` → Table `hostel_maintenance_requests`
- **Source:** `backend/src/main/java/com/erp/enterprise/hostel/entity/HostelMaintenanceRequest.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `hostelId` | `Long` |
| `roomNumber` | `String` |
| `category` | `String` |
| `description` | `String` |
| `priority` | `String` |
| `status` | `String` |
| `createdAt` | `LocalDateTime` |

#### `HostelRoom` → Table `hostel_rooms`
- **Source:** `backend/src/main/java/com/erp/enterprise/hostel/entity/HostelRoom.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `hostelId` | `Long` |
| `buildingName` | `String` |
| `floorNumber` | `Integer` |
| `roomNumber` | `String` |
| `roomType` | `String` |
| `bedCapacity` | `Integer` |
| `occupiedBeds` | `Integer` |
| `monthlyFee` | `BigDecimal` |
| `status` | `String` |

#### `HostelVisitor` → Table `hostel_visitors`
- **Source:** `backend/src/main/java/com/erp/enterprise/hostel/entity/HostelVisitor.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `hostelId` | `Long` |
| `visitorName` | `String` |
| `visitorPhone` | `String` |
| `studentName` | `String` |
| `purpose` | `String` |
| `checkInAt` | `LocalDateTime` |
| `checkOutAt` | `LocalDateTime` |

#### `ExamQuestion` → Table `exam_question_bank`
- **Source:** `backend/src/main/java/com/erp/enterprise/ops/entity/ExamQuestion.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `courseCode` | `String` |
| `questionText` | `String` |
| `questionType` | `String` |
| `difficulty` | `String` |
| `maxMarks` | `Integer` |
| `correctAnswer` | `String` |
| `createdAt` | `LocalDateTime` |

#### `FeeInstallmentPlan` → Table `fee_installment_plans`
- **Source:** `backend/src/main/java/com/erp/enterprise/ops/entity/FeeInstallmentPlan.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `studentFeeId` | `Long` |
| `installmentNumber` | `Integer` |
| `dueDate` | `LocalDate` |
| `amount` | `BigDecimal` |
| `lateFine` | `BigDecimal` |
| `status` | `String` |

#### `HrAppraisal` → Table `hr_appraisals`
- **Source:** `backend/src/main/java/com/erp/enterprise/ops/entity/HrAppraisal.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `employeeName` | `String` |
| `reviewCycle` | `String` |
| `rating` | `Integer` |
| `reviewerNotes` | `String` |
| `reviewedAt` | `LocalDate` |

#### `HrJobOpening` → Table `hr_job_openings`
- **Source:** `backend/src/main/java/com/erp/enterprise/ops/entity/HrJobOpening.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `title` | `String` |
| `departmentName` | `String` |
| `employmentType` | `String` |
| `openingsCount` | `Integer` |
| `status` | `String` |
| `createdAt` | `LocalDateTime` |

#### `OrgGovernanceBody` → Table `org_governance_bodies`
- **Source:** `backend/src/main/java/com/erp/enterprise/ops/entity/OrgGovernanceBody.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `bodyType` | `String` |
| `chairperson` | `String` |
| `memberCount` | `Integer` |
| `policySummary` | `String` |
| `isActive` | `Boolean` |
| `createdAt` | `LocalDateTime` |

#### `StudentHealthRecord` → Table `student_health_records`
- **Source:** `backend/src/main/java/com/erp/enterprise/ops/entity/StudentHealthRecord.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `studentId` | `Long` |
| `bloodGroup` | `String` |
| `allergies` | `String` |
| `medicalConditions` | `String` |
| `emergencyContactName` | `String` |
| `emergencyContactPhone` | `String` |
| `updatedAt` | `LocalDateTime` |

#### `StudentHold` → Table `student_holds`
- **Source:** `backend/src/main/java/com/erp/enterprise/ops/entity/StudentHold.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `studentId` | `Long` |
| `holdType` | `String` |
| `reason` | `String` |
| `isActive` | `Boolean` |
| `placedAt` | `LocalDateTime` |
| `releasedAt` | `LocalDateTime` |

#### `PlacementApplication` → Table `placement_applications`
- **Source:** `backend/src/main/java/com/erp/enterprise/placement/entity/PlacementApplication.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `jobId` | `Long` |
| `studentId` | `Long` |
| `studentName` | `String` |
| `studentCgpa` | `BigDecimal` |
| `resumeUrl` | `String` |
| `interviewAt` | `LocalDateTime` |
| `status` | `String` |
| `offeredCtcLpa` | `BigDecimal` |
| `appliedAt` | `LocalDateTime` |

#### `PlacementCompany` → Table `placement_companies`
- **Source:** `backend/src/main/java/com/erp/enterprise/placement/entity/PlacementCompany.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `industry` | `String` |
| `hrContactName` | `String` |
| `hrEmail` | `String` |
| `website` | `String` |
| `isActive` | `Boolean` |
| `createdAt` | `LocalDateTime` |

#### `PlacementJob` → Table `placement_jobs`
- **Source:** `backend/src/main/java/com/erp/enterprise/placement/entity/PlacementJob.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `companyId` | `Long` |
| `roleTitle` | `String` |
| `jobType` | `String` |
| `ctcLpa` | `BigDecimal` |
| `minCgpa` | `BigDecimal` |
| `driveDate` | `LocalDate` |
| `location` | `String` |
| `status` | `String` |

#### `InventoryItem` → Table `inventory_items`
- **Source:** `backend/src/main/java/com/erp/enterprise/procurement/entity/InventoryItem.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `sku` | `String` |
| `name` | `String` |
| `category` | `String` |
| `warehouseLocation` | `String` |
| `unit` | `String` |
| `quantityOnHand` | `Integer` |
| `reorderLevel` | `Integer` |
| `unitCost` | `BigDecimal` |
| `updatedAt` | `LocalDateTime` |

#### `PurchaseOrder` → Table `purchase_orders`
- **Source:** `backend/src/main/java/com/erp/enterprise/procurement/entity/PurchaseOrder.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `poNumber` | `String` |
| `vendorId` | `Long` |
| `itemId` | `Long` |
| `itemName` | `String` |
| `quantity` | `Integer` |
| `unitPrice` | `BigDecimal` |
| `totalAmount` | `BigDecimal` |
| `status` | `String` |
| `requestedBy` | `String` |
| `approvedBy` | `String` |
| `receivedAt` | `LocalDateTime` |
| `createdAt` | `LocalDateTime` |

#### `Vendor` → Table `vendors`
- **Source:** `backend/src/main/java/com/erp/enterprise/procurement/entity/Vendor.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `gstin` | `String` |
| `contactPerson` | `String` |
| `phone` | `String` |
| `email` | `String` |
| `category` | `String` |
| `isActive` | `Boolean` |
| `createdAt` | `LocalDateTime` |

#### `ResearchOutput` → Table `research_outputs`
- **Source:** `backend/src/main/java/com/erp/enterprise/research/entity/ResearchOutput.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `projectId` | `Long` |
| `outputType` | `String` |
| `title` | `String` |
| `authors` | `String` |
| `venueOrPatentNo` | `String` |
| `publishedYear` | `Integer` |
| `doiOrRef` | `String` |
| `createdAt` | `LocalDateTime` |

#### `ResearchProject` → Table `research_projects`
- **Source:** `backend/src/main/java/com/erp/enterprise/research/entity/ResearchProject.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `title` | `String` |
| `principalInvestigator` | `String` |
| `departmentName` | `String` |
| `fundingAgency` | `String` |
| `grantAmount` | `BigDecimal` |
| `utilizedAmount` | `BigDecimal` |
| `status` | `String` |
| `startDate` | `LocalDate` |
| `endDate` | `LocalDate` |
| `createdAt` | `LocalDateTime` |

#### `ApiAccessKey` → Table `api_access_keys`
- **Source:** `backend/src/main/java/com/erp/enterprise/securityops/entity/ApiAccessKey.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `keyName` | `String` |
| `keyPrefix` | `String` |
| `keyHash` | `String` |
| `scopes` | `String` |
| `isActive` | `Boolean` |
| `expiresAt` | `LocalDateTime` |
| `createdAt` | `LocalDateTime` |

#### `DelegatedAccessGrant` → Table `delegated_access_grants`
- **Source:** `backend/src/main/java/com/erp/enterprise/securityops/entity/DelegatedAccessGrant.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `grantorUsername` | `String` |
| `delegateUsername` | `String` |
| `delegatedRole` | `String` |
| `reason` | `String` |
| `validUntil` | `LocalDateTime` |
| `isActive` | `Boolean` |
| `createdAt` | `LocalDateTime` |

#### `UserLoginActivity` → Table `user_login_activities`
- **Source:** `backend/src/main/java/com/erp/enterprise/securityops/entity/UserLoginActivity.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `username` | `String` |
| `ipAddress` | `String` |
| `deviceLabel` | `String` |
| `status` | `String` |
| `occurredAt` | `LocalDateTime` |

### Entity Domain: `faculty` (1 entity class(es))

#### `Faculty` → Table `faculty`
- **Source:** `backend/src/main/java/com/erp/faculty/entity/Faculty.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `firstName` | `String` |
| `lastName` | `String` |
| `officialEmail` | `String` |
| `departmentId` | `Long` |
| `userId` | `Long` |
| `isActive` | `Boolean` |
| `createdAt` | `Instant` |
| `updatedAt` | `Instant` |

### Entity Domain: `finance` (10 entity class(es))

#### `FeeHead` → Table `fee_head`
- **Source:** `backend/src/main/java/com/erp/finance/fee_structure/entity/FeeHead.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `description` | `String` |
| `active` | `Boolean` |

#### `FeeStructure` → Table `fee_structure`
- **Source:** `backend/src/main/java/com/erp/finance/fee_structure/entity/FeeStructure.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `academicYearId` | `Long` |
| `programId` | `Long` |
| `active` | `Boolean` |
| `components` | `List<FeeStructureComponent>` |

#### `FeeStructureComponent` → Table `fee_structure_component`
- **Source:** `backend/src/main/java/com/erp/finance/fee_structure/entity/FeeStructureComponent.java`

#### `FeeStructureRepository` → Table `feestructurerepository`
- **Source:** `backend/src/main/java/com/erp/finance/fee_structure/repository/FeeStructureRepository.java`

#### `Receipt` → Table `finance_receipt`
- **Source:** `backend/src/main/java/com/erp/finance/invoice/entity/Receipt.java`

#### `Payment` → Table `finance_payment`
- **Source:** `backend/src/main/java/com/erp/finance/payment/entity/Payment.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `remarks` | `String` |
| `createdBy` | `String` |
| `idempotencyKey` | `String` |
| `requestHash` | `String` |
| `allocations` | `List<PaymentAllocation>` |

#### `PaymentAllocation` → Table `finance_payment_allocation`
- **Source:** `backend/src/main/java/com/erp/finance/payment/entity/PaymentAllocation.java`

#### `StudentFee` → Table `student_fee`
- **Source:** `backend/src/main/java/com/erp/finance/student_fee/entity/StudentFee.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `components` | `List<StudentFeeComponent>` |

#### `StudentFeeComponent` → Table `student_fee_component`
- **Source:** `backend/src/main/java/com/erp/finance/student_fee/entity/StudentFeeComponent.java`

#### `StudentFeeRepository` → Table `studentfeerepository`
- **Source:** `backend/src/main/java/com/erp/finance/student_fee/repository/StudentFeeRepository.java`

### Entity Domain: `guardian` (1 entity class(es))

#### `Guardian` → Table `guardians`
- **Source:** `backend/src/main/java/com/erp/guardian/entity/Guardian.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `firstName` | `String` |
| `lastName` | `String` |
| `relation` | `String` |
| `phone` | `String` |
| `email` | `String` |
| `occupation` | `String` |
| `address` | `String` |
| `isEmergencyContact` | `Boolean` |
| `userId` | `Long` |
| `temporaryPassword` | `String` |
| `username` | `String` |
| `student` | `Student` |
| `createdAt` | `LocalDateTime` |
| `updatedAt` | `LocalDateTime` |

### Entity Domain: `institution` (1 entity class(es))

#### `Institution` → Table `institution`
- **Source:** `backend/src/main/java/com/erp/institution/entity/Institution.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `code` | `String` |
| `createdAt` | `Instant` |
| `updatedAt` | `Instant` |

### Entity Domain: `multitenancy` (2 entity class(es))

#### `TenantBranding` → Table `tenant_branding`
- **Source:** `backend/src/main/java/com/erp/multitenancy/entity/TenantBranding.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `tenant` | `TenantRegistry` |
| `customSubdomain` | `String` |
| `institutionName` | `String` |
| `logoUrl` | `String` |
| `faviconUrl` | `String` |
| `primaryColorHex` | `String` |
| `secondaryColorHex` | `String` |
| `createdAt` | `LocalDateTime` |
| `updatedAt` | `LocalDateTime` |

#### `TenantRegistry` → Table `idx_tenant_registry_subdomain`
- **Source:** `backend/src/main/java/com/erp/multitenancy/entity/TenantRegistry.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `tenantId` | `String` |
| `institutionName` | `String` |
| `subdomain` | `String` |
| `subscriptionTier` | `String` |
| `accountStatus` | `AccountStatus` |
| `trialEndDate` | `LocalDateTime` |
| `currentPeriodEnd` | `LocalDateTime` |
| `razorpayCustomerId` | `String` |
| `razorpaySubscriptionId` | `String` |
| `stripeCustomerId` | `String` |
| `stripeSubscriptionId` | `String` |
| `databaseRoutingKey` | `String` |
| `adminEmail` | `String` |
| `status` | `TenantStatus` |
| `databaseMode` | `String` |
| `createdAt` | `LocalDateTime` |
| `updatedAt` | `LocalDateTime` |
| `branding` | `TenantBranding` |

### Entity Domain: `notification` (1 entity class(es))

#### `Notification` → Table `notifications`
- **Source:** `backend/src/main/java/com/erp/notification/entity/Notification.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `userId` | `Long` |
| `title` | `String` |
| `message` | `String` |
| `type` | `String` |
| `link` | `String` |
| `read` | `Boolean` |
| `createdAt` | `LocalDateTime` |

### Entity Domain: `student` (8 entity class(es))

#### `Student` → Table `students`
- **Source:** `backend/src/main/java/com/erp/student/entity/Student.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `rollNumber` | `String` |
| `enrollmentNumber` | `String` |
| `firstName` | `String` |
| `lastName` | `String` |
| `email` | `String` |
| `phone` | `String` |
| `dateOfBirth` | `LocalDate` |
| `gender` | `String` |
| `bloodGroup` | `String` |
| `address` | `String` |
| `city` | `String` |
| `state` | `String` |
| `pincode` | `String` |
| `department` | `String` |
| `program` | `String` |
| `batch` | `String` |
| `enrollmentDate` | `LocalDate` |
| `status` | `StudentStatus` |
| `photoUrl` | `String` |
| `userId` | `Long` |
| `temporaryPassword` | `String` |
| `username` | `String` |
| `guardians` | `List<Guardian>` |
| `documents` | `List<StudentDocument>` |
| `statusHistory` | `List<StudentStatusHistory>` |
| `createdAt` | `LocalDateTime` |
| `updatedAt` | `LocalDateTime` |

#### `StudentAcademicRecord` → Table `student_academic_records`
- **Source:** `backend/src/main/java/com/erp/student/entity/StudentAcademicRecord.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `student` | `Student` |
| `academicYearId` | `Long` |
| `semesterId` | `Long` |
| `gpa` | `Double` |
| `cgpa` | `Double` |
| `academicStatus` | `String` |
| `createdAt` | `LocalDateTime` |

#### `StudentCategory` → Table `student_categories`
- **Source:** `backend/src/main/java/com/erp/student/entity/StudentCategory.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `description` | `String` |
| `createdAt` | `LocalDateTime` |

#### `StudentDocument` → Table `student_documents`
- **Source:** `backend/src/main/java/com/erp/student/entity/StudentDocument.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `student` | `Student` |
| `documentType` | `DocumentType` |
| `fileName` | `String` |
| `originalFileName` | `String` |
| `fileType` | `String` |
| `fileSize` | `Long` |
| `storagePath` | `String` |
| `uploadedAt` | `LocalDateTime` |

#### `StudentEnrollment` → Table `student_enrollments`
- **Source:** `backend/src/main/java/com/erp/student/entity/StudentEnrollment.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `enrollmentNumber` | `String` |
| `student` | `Student` |
| `academicYearId` | `Long` |
| `programId` | `Long` |
| `batchId` | `Long` |
| `semesterId` | `Long` |
| `enrollmentDate` | `LocalDate` |
| `status` | `StudentStatus` |
| `createdAt` | `LocalDateTime` |

#### `StudentPhoto` → Table `student_photos`
- **Source:** `backend/src/main/java/com/erp/student/entity/StudentPhoto.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `studentId` | `Long` |
| `photoUrl` | `String` |
| `contentType` | `String` |
| `fileSize` | `Long` |
| `fileName` | `String` |
| `originalFileName` | `String` |
| `updatedAt` | `LocalDateTime` |

#### `StudentStatusHistory` → Table `student_status_history`
- **Source:** `backend/src/main/java/com/erp/student/entity/StudentStatusHistory.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `student` | `Student` |
| `previousStatus` | `StudentStatus` |
| `newStatus` | `StudentStatus` |
| `reason` | `String` |
| `changedBy` | `String` |
| `changedAt` | `LocalDateTime` |

#### `StudentHistory` → Table `student_history`
- **Source:** `backend/src/main/java/com/erp/student/history/entity/StudentHistory.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `studentId` | `Long` |
| `eventType` | `String` |
| `oldState` | `String` |
| `newState` | `String` |
| `reason` | `String` |
| `recordedBy` | `Long` |
| `recordedAt` | `Instant` |

### Entity Domain: `subscription` (2 entity class(es))

#### `SubscriptionPlan` → Table `subscription_plans`
- **Source:** `backend/src/main/java/com/erp/subscription/entity/SubscriptionPlan.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `name` | `String` |
| `maxStudents` | `Integer` |
| `maxStorageMb` | `Integer` |
| `hasApiAccess` | `Boolean` |
| `createdAt` | `LocalDateTime` |
| `updatedAt` | `LocalDateTime` |

#### `TenantSubscription` → Table `tenant_subscriptions`
- **Source:** `backend/src/main/java/com/erp/subscription/entity/TenantSubscription.java`
- **Fields:**

| Field | Java Type |
| :--- | :--- |
| `id` | `Long` |
| `tenantId` | `String` |
| `plan` | `SubscriptionPlan` |
| `billingCycle` | `String` |
| `validUntil` | `LocalDateTime` |
| `isActive` | `Boolean` |
| `createdAt` | `LocalDateTime` |
| `updatedAt` | `LocalDateTime` |

---

## 13. Hierarchical Frontend Architecture

All frontend source files are **100% TypeScript** (`allowJs: false` in `frontend/tsconfig.app.json`).

### Pages (`frontend/src/pages/`) (78 files)

| File Path | Lines | Primary Exports |
| :--- | ---: | :--- |
| `frontend/src/pages/Academic/CourseManager.tsx` | 766 | `CourseManager` |
| `frontend/src/pages/Academic/ExamManager.tsx` | 862 | `UgcGrade`, `calculateUgcGrade`, `ExamManager` |
| `frontend/src/pages/Academic/TranscriptViewer.tsx` | 610 | `TranscriptViewer` |
| `frontend/src/pages/Academics.tsx` | 1380 | `Academics` |
| `frontend/src/pages/AdminUsersList.tsx` | 366 | `AdminUsersList` |
| `frontend/src/pages/Admissions/EnrollStudent.tsx` | 677 | `EnrollStudent` |
| `frontend/src/pages/Admissions.tsx` | 589 | `Admissions` |
| `frontend/src/pages/ApplicantDashboard.tsx` | 1046 | `ApplicantDashboard` |
| `frontend/src/pages/Attendance.tsx` | 374 | `Attendance` |
| `frontend/src/pages/AuditLogs.tsx` | 326 | `AuditLogs` |
| `frontend/src/pages/Billing/BillingDashboard.tsx` | 251 | `BillingDashboard` |
| `frontend/src/pages/Billing/CheckoutCancel.tsx` | 51 | `CheckoutCancel` |
| `frontend/src/pages/Billing/CheckoutSuccess.tsx` | 49 | `CheckoutSuccess` |
| `frontend/src/pages/BillingDashboard.tsx` | 355 | `PlanPricing`, `BillingDashboard` |
| `frontend/src/pages/CampusesList.tsx` | 240 | `CampusesList` |
| `frontend/src/pages/ComplianceDashboard.tsx` | 331 | `ComplianceDashboard` |
| `frontend/src/pages/Dashboard.tsx` | 37 | `Dashboard` |
| `frontend/src/pages/DataMigration.tsx` | 447 | `DataMigration` |
| `frontend/src/pages/DepartmentsList.tsx` | 574 | `DepartmentsList` |
| `frontend/src/pages/Enterprise/AccountingScholarshipsManager.tsx` | 225 | `AccountingScholarshipsManager` |
| `frontend/src/pages/Enterprise/AlumniManager.tsx` | 172 | `AlumniManager` |
| `frontend/src/pages/Enterprise/AssetManager.tsx` | 83 | `AssetManager` |
| `frontend/src/pages/Enterprise/ExamOpsManager.tsx` | 248 | `ExamOpsManager` |
| `frontend/src/pages/Enterprise/GovernanceOpsManager.tsx` | 175 | `GovernanceOpsManager` |
| `frontend/src/pages/Enterprise/HostelManager.tsx` | 129 | `HostelManager` |
| `frontend/src/pages/Enterprise/PlacementManager.tsx` | 188 | `PlacementManager` |
| `frontend/src/pages/Enterprise/ProcurementManager.tsx` | 93 | `ProcurementManager` |
| `frontend/src/pages/Enterprise/ResearchManager.tsx` | 70 | `ResearchManager` |
| `frontend/src/pages/Enterprise/SecurityOpsManager.tsx` | 179 | `SecurityOpsManager` |
| `frontend/src/pages/FacultyAttendance.tsx` | 555 | `FacultyAttendance` |
| `frontend/src/pages/FacultyDashboard.tsx` | 386 | `FacultyDashboard` |
| `frontend/src/pages/FacultySections.tsx` | 434 | `FacultySections` |
| `frontend/src/pages/Finance/FeeManager.tsx` | 912 | `FeeManager` |
| `frontend/src/pages/Finance/StudentLedger.tsx` | 872 | `StudentLedger` |
| `frontend/src/pages/FinanceDashboard.tsx` | 434 | `FinanceDashboard` |
| `frontend/src/pages/FinanceDashboardHome.tsx` | 304 | `FinanceDashboardHome` |
| `frontend/src/pages/ForgotPassword.tsx` | 198 | `ForgotPassword` |
| `frontend/src/pages/GuardiansList.tsx` | 353 | `GuardiansList` |
| `frontend/src/pages/HR/LeaveManager.tsx` | 690 | `LeaveManager` |
| `frontend/src/pages/HR/PayrollDashboard.tsx` | 600 | `PayrollDashboard` |
| `frontend/src/pages/InstitutionProfile.tsx` | 867 | `InstitutionProfile` |
| `frontend/src/pages/InstitutionsList.tsx` | 298 | `InstitutionsList` |
| `frontend/src/pages/LandingPage.tsx` | 970 | `LandingPage` |
| `frontend/src/pages/Login.tsx` | 441 | `Login` |
| `frontend/src/pages/ManagementDashboard.tsx` | 261 | `ManagementDashboard` |
| `frontend/src/pages/marketing/ContactPage.tsx` | 197 | `ContactPage` |
| `frontend/src/pages/marketing/DesktopPage.tsx` | 361 | `DesktopPage` |
| `frontend/src/pages/marketing/LegalPageShell.tsx` | 33 | `LegalPageShell` |
| `frontend/src/pages/marketing/PlatformPage.tsx` | 199 | `PlatformPage` |
| `frontend/src/pages/marketing/PricingPage.tsx` | 140 | `PricingPage` |
| `frontend/src/pages/marketing/PrivacyPolicyPage.tsx` | 61 | `PrivacyPolicyPage` |
| `frontend/src/pages/marketing/RefundPolicyPage.tsx` | 51 | `RefundPolicyPage` |
| `frontend/src/pages/marketing/SecurityPage.tsx` | 92 | `SecurityPage` |
| `frontend/src/pages/marketing/TermsOfServicePage.tsx` | 58 | `TermsOfServicePage` |
| `frontend/src/pages/OnboardingFlow.tsx` | 615 | `OnboardingFlow` |
| `frontend/src/pages/Operations/AttendanceTracker.tsx` | 771 | `AttendanceTracker` |
| `frontend/src/pages/Operations/LibraryManager.tsx` | 737 | `LibraryManager` |
| `frontend/src/pages/Operations/TimetableManager.tsx` | 620 | `TimetableManager` |
| `frontend/src/pages/Operations/TransportManager.tsx` | 1109 | `TransportManager` |
| `frontend/src/pages/ParentDashboard.tsx` | 575 | `ParentDashboard` |
| `frontend/src/pages/PaymentCancelled.tsx` | 60 | `PaymentCancelled` |
| `frontend/src/pages/PaymentSuccess.tsx` | 107 | `PaymentSuccess` |
| `frontend/src/pages/Portal/FeeCenter.tsx` | 503 | `FeeCenter` |
| `frontend/src/pages/Portal/StudentDashboard.tsx` | 297 | `StudentDashboard` |
| `frontend/src/pages/Portal/StudentExamPortal.tsx` | 318 | `StudentExamPortal` |
| `frontend/src/pages/Portal/StudentFeeLedger.tsx` | 848 | `FeeItemBreakdown`, `StudentInvoice`, `StudentFeeLedger` |
| `frontend/src/pages/PublicAdmissions.tsx` | 1118 | `PublicAdmissions` |
| `frontend/src/pages/PublicVerification.tsx` | 456 | `PublicVerification` |
| `frontend/src/pages/RegisterInstitution.tsx` | 372 | `RegisterInstitutionFormData`, `RegisterInstitution` |
| `frontend/src/pages/RegistrationSuccess.tsx` | 176 | `RegistrationSuccess` |
| `frontend/src/pages/ResetPassword.tsx` | 271 | `ResetPassword` |
| `frontend/src/pages/SaaSTenantDashboard.tsx` | 798 | `TenantRegistryRecord`, `SaaSTenantDashboard` |
| `frontend/src/pages/StudentDashboard.tsx` | 626 | `StudentDashboard` |
| `frontend/src/pages/StudentProfile.tsx` | 1106 | `StudentProfile` |
| `frontend/src/pages/StudentsList.tsx` | 308 | `StudentsList` |
| `frontend/src/pages/SubscriptionLockout.tsx` | 111 | `SubscriptionLockout` |
| `frontend/src/pages/SuperAdminDashboard.tsx` | 340 | `SaaSAdminTenant`, `SuperAdminDashboard` |
| `frontend/src/pages/TenantBillingSettings.tsx` | 574 | `TenantBillingSettings` |

### Components (`frontend/src/components/`) (79 files)

| File Path | Lines | Primary Exports |
| :--- | ---: | :--- |
| `frontend/src/components/academics/CoursePrerequisitesDialog.tsx` | 190 | `CoursePrerequisitesDialog` |
| `frontend/src/components/academics/CreateAcademicYearDialog.tsx` | 100 | `CreateAcademicYearDialog` |
| `frontend/src/components/academics/CreateDepartmentDialog.tsx` | 86 | `CreateDepartmentDialog` |
| `frontend/src/components/academics/EditOfferingDialog.tsx` | 120 | `EditOfferingDialog` |
| `frontend/src/components/academics/EditProgramDialog.tsx` | 174 | `EditProgramDialog` |
| `frontend/src/components/academics/RoomsTab.tsx` | 545 | `RoomsTab` |
| `frontend/src/components/attendance/AdminAttendanceWorkspace.tsx` | 588 | `AdminAttendanceWorkspace` |
| `frontend/src/components/ChangePasswordModal.tsx` | 270 | `ChangePasswordModal` |
| `frontend/src/components/ChangeStudentStatusDialog.tsx` | 178 | `ChangeStudentStatusDialog` |
| `frontend/src/components/classroom/ClassroomCallOverlay.tsx` | 131 | `ClassroomCallOverlay` |
| `frontend/src/components/classroom/VirtualClassroom.tsx` | 608 | `VirtualClassroom` |
| `frontend/src/components/communication/CommunicationOutboxDrawer.tsx` | 425 | `CommunicationOutboxDrawer` |
| `frontend/src/components/CreateCampusDialog.tsx` | 134 | `CreateCampusDialog` |
| `frontend/src/components/CreateDepartmentDialog.tsx` | 122 | `CreateDepartmentDialog` |
| `frontend/src/components/CreateGuardianDialog.tsx` | 253 | `CreateGuardianDialog` |
| `frontend/src/components/CreateInstitutionDialog.tsx` | 120 | `CreateInstitutionDialog` |
| `frontend/src/components/CreateInvoiceDialog.tsx` | 454 | `CreateInvoiceDialog` |
| `frontend/src/components/CreateStudentDialog.tsx` | 819 | `CreateStudentDialog` |
| `frontend/src/components/CreateUserDialog.tsx` | 244 | `CreateUserDialog` |
| `frontend/src/components/DataState.tsx` | 66 | `DataStateProps`, `DataState` |
| `frontend/src/components/EditGuardianDialog.tsx` | 306 | `EditGuardianDialog` |
| `frontend/src/components/EditStudentDialog.tsx` | 639 | `EditStudentDialog` |
| `frontend/src/components/FeeInvoiceList.tsx` | 438 | `FeeInvoiceItem`, `FeeInvoiceList` |
| `frontend/src/components/FeeStructuresTab.tsx` | 741 | `FeeStructuresTab` |
| `frontend/src/components/GlobalSearch.tsx` | 413 | `GlobalSearch` |
| `frontend/src/components/Layout.tsx` | 789 | `Layout` |
| `frontend/src/components/LinkExistingGuardianDialog.tsx` | 212 | `LinkExistingGuardianDialog` |
| `frontend/src/components/marketing/ArchitectureExplorer.tsx` | 214 | `ArchitectureExplorer` |
| `frontend/src/components/marketing/CampusTransportFleetDemo.tsx` | 886 | `TransportStepId`, `CampusTransportFleetDemo` |
| `frontend/src/components/marketing/ConnectedPulseDemo.tsx` | 956 | `ConnectedPulseDemo` |
| `frontend/src/components/marketing/ERPDomainsBlueprint.tsx` | 540 | `PillarKey`, `DomainItem`, `ERPDomainsBlueprint` |
| `frontend/src/components/marketing/ExamSecurityExplanation.tsx` | 135 | `ExamSecurityExplanation` |
| `frontend/src/components/marketing/GoogleMeetClassroomDemo.tsx` | 743 | `MeetStepId`, `GoogleMeetClassroomDemo` |
| `frontend/src/components/marketing/HeroProductComposition.tsx` | 532 | `HeroScreenId`, `HeroProductComposition` |
| `frontend/src/components/marketing/InstitutionalCapabilitiesWorkbench.tsx` | 316 | `CapabilityModuleId`, `InstitutionalCapabilitiesWorkbench` |
| `frontend/src/components/marketing/InstitutionalProductMockup.tsx` | 615 | `InstitutionalProductMockup` |
| `frontend/src/components/marketing/IntegrationShowcase.tsx` | 129 | `IntegrationShowcase` |
| `frontend/src/components/marketing/IntegrationsSection.tsx` | 1114 | `IntegrationsSection` |
| `frontend/src/components/marketing/InteractiveWorkflows.tsx` | 898 | `WorkflowType`, `InteractiveWorkflows` |
| `frontend/src/components/marketing/MarketingLayout.tsx` | 312 | `MarketingLayout` |
| `frontend/src/components/marketing/MotionPrimitives.tsx` | 131 | `Reveal`, `StaggerGrid`, `StaggerItem` |
| `frontend/src/components/marketing/NotionCourseNotesDemo.tsx` | 594 | `NotionCourseNotesDemo` |
| `frontend/src/components/marketing/Pricing.tsx` | 394 | `PricingProps`, `Pricing` |
| `frontend/src/components/marketing/RazorpayFeePaymentDemo.tsx` | 640 | `PaymentStepId`, `RazorpayFeePaymentDemo` |
| `frontend/src/components/marketing/RoleBasedProductTour.tsx` | 660 | `ProductRole`, `RoleBasedProductTour` |
| `frontend/src/components/marketing/ScreenshotFrame.tsx` | 41 | `ScreenshotFrame` |
| `frontend/src/components/materials/AcademicMaterialView.tsx` | 522 | `NotionBlock`, `NotionPageData`, `AcademicMaterialView` |
| `frontend/src/components/NewApplicationDialog.tsx` | 220 | `NewApplicationDialog` |
| `frontend/src/components/OfflineSyncBadge.tsx` | 176 | `OfflineSyncBadge` |
| `frontend/src/components/OnboardStudentDialog.tsx` | 742 | `OnboardStudentDialog` |
| `frontend/src/components/ProfileRedirect.tsx` | 71 | `ProfileRedirect` |
| `frontend/src/components/ReadOnlyBanner.tsx` | 54 | `ReadOnlyBanner` |
| `frontend/src/components/RecordPaymentDialog.tsx` | 288 | `RecordPaymentDialog` |
| `frontend/src/components/ServerSettingsModal.tsx` | 371 | `ServerSettingsModal` |
| `frontend/src/components/StudentAcademicTab.tsx` | 407 | `StudentAcademicTab` |
| `frontend/src/components/StudentAvatar.tsx` | 103 | `StudentAvatarProps`, `StudentAvatar` |
| `frontend/src/components/StudentFeesTab.tsx` | 425 | `StudentFeesTab` |
| `frontend/src/components/StudentIdCardModal.tsx` | 229 | `StudentIdCardModal` |
| `frontend/src/components/StudentStatusHistoryTab.tsx` | 131 | `StudentStatusHistoryTab` |
| `frontend/src/components/StudentTranscriptModal.tsx` | 153 | `StudentTranscriptModal` |
| `frontend/src/components/TableSkeleton.tsx` | 41 | `TableSkeletonProps`, `TableSkeleton` |
| `frontend/src/components/ThermalReceiptModal.tsx` | 281 | `ThermalReceiptData`, `ThermalReceiptModal` |
| `frontend/src/components/TimetableTab.tsx` | 375 | `TimetableTab` |
| `frontend/src/components/ui/badge.tsx` | 42 | `BadgeProps` |
| `frontend/src/components/ui/button.tsx` | 56 | `ButtonProps` |
| `frontend/src/components/ui/card.tsx` | 79 | default / module |
| `frontend/src/components/ui/checkbox.tsx` | 28 | default / module |
| `frontend/src/components/ui/dialog.tsx` | 122 | default / module |
| `frontend/src/components/ui/dropdown-menu.tsx` | 198 | default / module |
| `frontend/src/components/ui/form.tsx` | 176 | default / module |
| `frontend/src/components/ui/input.tsx` | 22 | default / module |
| `frontend/src/components/ui/label.tsx` | 24 | default / module |
| `frontend/src/components/ui/PageFrame.tsx` | 80 | `PageFrame` |
| `frontend/src/components/ui/select.tsx` | 158 | default / module |
| `frontend/src/components/ui/skeleton.tsx` | 16 | default / module |
| `frontend/src/components/ui/SkeletonLoader.tsx` | 207 | `SkeletonProps`, `Skeleton`, `CardSkeleton`, `TableSkeleton`, `ProfileSkeleton`, `StatsSkeleton`, `SkeletonLoaderProps`, `SkeletonLoader` |
| `frontend/src/components/ui/sonner.tsx` | 43 | default / module |
| `frontend/src/components/ui/StatusBadge.tsx` | 56 | `StatusBadge` |
| `frontend/src/components/ui/table.tsx` | 117 | default / module |

### Custom Hooks (`frontend/src/hooks/`) (11 files)

| File Path | Lines | Primary Exports |
| :--- | ---: | :--- |
| `frontend/src/hooks/queries/useAcademics.ts` | 640 | `Program`, `Course`, `Batch`, `AcademicYear`, `Semester`, `CourseOffering`, `usePrograms`, `useCourses`, `useBatches`, `useAcademicYears`, `useSemesters`, `useCreateSemester`, `useCourseOfferings`, `useCreateCourseOffering`, `usePublishCourseOffering` |
| `frontend/src/hooks/queries/useAdmissions.ts` | 117 | `Applicant`, `AdmissionApplication`, `ApplicantDocument`, `useApplicants`, `useApplications`, `useApplicantDocuments`, `useVerifyDocument`, `useUpdateApplicationStatus`, `useOnboardStudent`, `useCreateInquiry` |
| `frontend/src/hooks/queries/useFinance.ts` | 288 | `FeeStructureComponent`, `FeeStructure`, `StudentFeeComponent`, `StudentFeeStatus`, `StudentFee`, `FinanceSummary`, `PaymentRequest`, `Receipt`, `AssignFeeParams`, `parseAmount`, `formatCurrency`, `useFinanceSummary`, `useAllStudentFees`, `useStudentFees`, `useFeeStructures` |
| `frontend/src/hooks/queries/useStudents.ts` | 79 | `Guardian`, `StudentDocument`, `useStudents`, `useStudent`, `useStudentGuardians`, `useStudentDocuments` |
| `frontend/src/hooks/useCheckoutSession.ts` | 37 | `CheckoutSessionPayload`, `CheckoutSessionResponse`, `useCheckoutSession` |
| `frontend/src/hooks/useConnectivity.ts` | 101 | `ConnectivityStatus`, `ConnectivityState`, `useConnectivity` |
| `frontend/src/hooks/useDesktopZoom.ts` | 96 | `useDesktopZoom` |
| `frontend/src/hooks/useMyStudentId.ts` | 37 | `useMyStudentId` |
| `frontend/src/hooks/useOfflineQueue.ts` | 87 | `useOfflineQueue` |
| `frontend/src/hooks/useRegisterTenant.ts` | 33 | `TenantRegistrationPayload`, `TenantRegistrationResponse`, `useRegisterTenant` |
| `frontend/src/hooks/useTenantTheme.ts` | 228 | `TenantBranding`, `getSubdomain`, `hexToHsl`, `applyTenantTheme`, `fetchTenantBranding`, `useTenantTheme` |

### API & Service Clients (`frontend/src/api/`, `frontend/src/services/`) (14 files)

| File Path | Lines | Primary Exports |
| :--- | ---: | :--- |
| `frontend/src/api/academicService.ts` | 47 | `createFaculty`, `getFaculty`, `createCourse`, `getCourses`, `assignCourseOffering`, `getCourseOfferings` |
| `frontend/src/api/auditService.ts` | 23 | `AuditRecord`, `getAuditLogs` |
| `frontend/src/api/axiosClient.ts` | 380 | `isTauriDesktop`, `invoke`, `openExternalUrl`, `resolveBaseUrl`, `getBaseURL`, `resolveTenantId`, `setServerConfiguration`, `resetServerConfiguration`, `testServerConnection`, `axiosClient` |
| `frontend/src/api/communicationService.ts` | 185 | `CommunicationChannel`, `TriggerType`, `DeliveryStatus`, `CommunicationLog`, `AbsenceAlertRequest`, `FeeNoticeRequest`, `HallTicketDispatchRequest`, `GatewayStatus`, `communicationService` |
| `frontend/src/api/complianceService.ts` | 50 | `DepartmentPassRate`, `NaacMetrics`, `NirfSummary`, `getNaacMetrics`, `getNirfSummary` |
| `frontend/src/api/enterpriseOpsService.ts` | 94 | `addBook`, `getBooks`, `getBookById`, `issueBook`, `returnBook`, `getActiveIssues`, `createVehicle`, `getVehicles`, `createRoute`, `getRoutes`, `assignStudent`, `getRouteAssignments`, `getAllAssignments` |
| `frontend/src/api/examService.ts` | 99 | `createExam`, `getExams`, `getExamById`, `getExamsByOffering`, `defineGradeScale`, `getGradeScales`, `recordStudentResults`, `getExamResults`, `getStudentsForExam`, `getStudentTranscript` |
| `frontend/src/api/financeService.ts` | 96 | `createFeeHead`, `getFeeHeads`, `createFeeStructure`, `getFeeStructures`, `getFeeStructuresByBatch`, `generateInvoicesForBatch`, `recordPayment`, `getStudentLedger`, `getInvoicesByStudent`, `getInvoices` |
| `frontend/src/api/hrService.ts` | 96 | `applyForLeave`, `reviewLeave`, `getPendingLeaves`, `getFacultyLeaves`, `getAllLeaves`, `generateMonthlyPayroll`, `getMonthlyPayroll`, `markPayrollAsPaid`, `getFacultyPayroll` |
| `frontend/src/api/migrationService.ts` | 85 | `StudentImportRow`, `FeeInvoiceImportRow`, `ImportValidationResult`, `ImportExecutionResponse`, `validateStudentsCsv`, `commitStudents`, `validateInvoicesCsv`, `commitInvoices`, `downloadTemplateUrl` |
| `frontend/src/api/operationsService.ts` | 56 | `scheduleClass`, `getTimetableByBatch`, `markAttendance`, `getAttendanceByTimetableAndDate`, `getStudentsForBatch` |
| `frontend/src/api/portalService.ts` | 26 | `getPortalDashboard`, `getStudentInvoices`, `createFeeCheckoutOrder` |
| `frontend/src/services/enterpriseModulesService.ts` | 107 | `enterpriseModulesService` |
| `frontend/src/services/studentService.ts` | 42 | `enrollStudent`, `getStudentById`, `getStudentByEnrollment` |

### Zustand Stores (`frontend/src/store/`) (2 files)

| File Path | Lines | Primary Exports |
| :--- | ---: | :--- |
| `frontend/src/store/useAuthStore.ts` | 299 | `User`, `AuthState`, `parseJwtClaims`, `useAuthStore` |
| `frontend/src/store/useInstitutionStore.ts` | 63 | `InstitutionProfileData`, `DEFAULT_INSTITUTION_PROFILE`, `useInstitutionStore` |

### Shared Utilities (`frontend/src/lib/`) (7 files)

| File Path | Lines | Primary Exports |
| :--- | ---: | :--- |
| `frontend/src/lib/academicUtils.ts` | 64 | `formatAcademicYearLabel`, `formatProgramLabel` |
| `frontend/src/lib/colorExtractor.ts` | 246 | `ExtractedColors`, `hexToRgb`, `rgbToHex`, `rgbToString`, `deriveThemeFromColor`, `DEFAULT_THEME`, `extractDominantColors` |
| `frontend/src/lib/formatters.ts` | 49 | `formatDateDisplay`, `formatCurrencyINR`, `sanitizeCsvCell`, `exportToCsv` |
| `frontend/src/lib/offlineQueue.ts` | 178 | `QueuedMutation`, `getOfflineQueue`, `enqueueMutation`, `dequeueMutation`, `updateMutationStatus`, `clearOfflineQueue`, `syncOfflineQueue` |
| `frontend/src/lib/razorpay.ts` | 23 | `loadRazorpayScript` |
| `frontend/src/lib/toast.ts` | 12 | `notify` |
| `frontend/src/lib/utils.ts` | 13 | `cn`, `formatLocalDate` |

---

## 14. Windows Desktop Shell (Tauri v2 / Rust) & Packaging

### Rust Source Modules (`src-tauri/src/`)

| File | Lines | Functions / Commands |
| :--- | ---: | :--- |
| `src-tauri/src/auth.rs` | 313 | `fmt()`, `sanitize_account_identifier()`, `validate_token_bytes()`, `make_account_key()`, `store_account_tokens()`, `get_account_tokens()`, `clear_account_tokens()`, `store_secure_token()`, `get_secure_token()`, `clear_secure_token()`, `test_valid_token_within_bounds()`, `test_empty_token_rejected()`, `test_oversized_token_rejected()`, `test_sanitize_account_valid()`, `test_sanitize_account_invalid_chars()`, `test_sanitize_account_oversized()` |
| `src-tauri/src/main.rs` | 231 | `is_backend_alive()`, `locate_backend_jar()`, `locate_java_executable()`, `resolve_log_path()`, `resolve_data_dir()`, `start_backend_if_needed()`, `open_external_url()`, `main()` |

### Packaging & Operational Scripts
- `installer/bundle-desktop-installer.ps1`: 6-stage Windows release pipeline (verifies modular `jlink` JRE 21 in `jre/`, verifies `backend/institutional-erp-backend.jar`, compiles `src-tauri` release binary, copies `EduPulse-ERP-Desktop-v2.exe`, assembles `dist-installer/EduPulse-ERP-v2.1.0-Windows-x64`, runs NSIS if present, and builds the portable `.zip`).
- `scripts/check_env.py`: Validates required production variables (`SPRING_DATASOURCE_URL`, `DB_USER`, `DB_PASS`, `JWT_SECRET`, `CORS_ALLOWED_ORIGINS`), warns on missing `sslmode=require`, short `JWT_SECRET`, wildcard CORS `*`, and optional integration vars (`--strict`).
- `scripts/db_migration_audit.py`: Audits Flyway SQL migrations for `V<n>__<desc>.sql` naming, duplicate versions, and sequence gaps.
- `scripts/edupulse_health_check.py`: Probes `/actuator/health` and frontend availability with `--timeout`, `--retries`, and `--json`.

---

## 15. Complete Automated Test Catalog

Total verified test coverage: **845 test cases** across **193 test files**.

### Backend Java / JUnit Test Suites (147 files · 671 tests)

| Test File | Test Cases |
| :--- | ---: |
| `backend/src/test/java/com/edupulse/core/api/rest/EnterpriseOpsControllerTest.java` | 5 |
| `backend/src/test/java/com/edupulse/core/api/rest/ExamControllerTest.java` | 4 |
| `backend/src/test/java/com/edupulse/core/api/rest/FinanceControllerTest.java` | 6 |
| `backend/src/test/java/com/edupulse/core/api/rest/HRControllerTest.java` | 5 |
| `backend/src/test/java/com/edupulse/core/api/rest/OperationsControllerTest.java` | 4 |
| `backend/src/test/java/com/edupulse/core/api/rest/StudentControllerTest.java` | 4 |
| `backend/src/test/java/com/edupulse/core/api/rest/StudentPortalControllerTest.java` | 5 |
| `backend/src/test/java/com/edupulse/core/api/rest/webhook/RazorpayWebhookControllerTest.java` | 7 |
| `backend/src/test/java/com/edupulse/core/config/RazorpayConfigTest.java` | 1 |
| `backend/src/test/java/com/edupulse/core/domain/academic/AcademicCoreModelsTest.java` | 2 |
| `backend/src/test/java/com/edupulse/core/domain/academic/ExamDomainRbacTest.java` | 5 |
| `backend/src/test/java/com/edupulse/core/domain/academic/ExamDomainTest.java` | 2 |
| `backend/src/test/java/com/edupulse/core/domain/academic/ExamSecurityServiceTest.java` | 6 |
| `backend/src/test/java/com/edupulse/core/domain/academic/ExamServiceTest.java` | 4 |
| `backend/src/test/java/com/edupulse/core/domain/academic/SebConfigurationServiceTest.java` | 5 |
| `backend/src/test/java/com/edupulse/core/domain/academic/StudentResultTest.java` | 1 |
| `backend/src/test/java/com/edupulse/core/domain/base/BaseTenantEntityTest.java` | 3 |
| `backend/src/test/java/com/edupulse/core/domain/billing/BillingEntitiesTest.java` | 2 |
| `backend/src/test/java/com/edupulse/core/domain/billing/service/RazorpayBillingServiceTest.java` | 2 |
| `backend/src/test/java/com/edupulse/core/domain/communication/service/CommunicationServiceImplTest.java` | 3 |
| `backend/src/test/java/com/edupulse/core/domain/finance/FeeStructureTest.java` | 1 |
| `backend/src/test/java/com/edupulse/core/domain/finance/FinanceServiceTest.java` | 6 |
| `backend/src/test/java/com/edupulse/core/domain/finance/listener/FinanceEventListenerTest.java` | 2 |
| `backend/src/test/java/com/edupulse/core/domain/finance/StudentInvoiceTest.java` | 1 |
| `backend/src/test/java/com/edupulse/core/domain/hr/HRServiceTest.java` | 5 |
| `backend/src/test/java/com/edupulse/core/domain/hr/LeaveRequestTest.java` | 1 |
| `backend/src/test/java/com/edupulse/core/domain/hr/PayrollRecordTest.java` | 1 |
| `backend/src/test/java/com/edupulse/core/domain/library/LibraryDomainTest.java` | 3 |
| `backend/src/test/java/com/edupulse/core/domain/operations/AttendanceRecordTest.java` | 1 |
| `backend/src/test/java/com/edupulse/core/domain/operations/EnterpriseOpsServiceTest.java` | 8 |
| `backend/src/test/java/com/edupulse/core/domain/operations/service/OperationsServiceTest.java` | 3 |
| `backend/src/test/java/com/edupulse/core/domain/operations/TimetableEntryTest.java` | 1 |
| `backend/src/test/java/com/edupulse/core/domain/student/service/StudentServiceTest.java` | 4 |
| `backend/src/test/java/com/edupulse/core/domain/student/StudentEntityTest.java` | 2 |
| `backend/src/test/java/com/edupulse/core/domain/transport/TransportDomainTest.java` | 3 |
| `backend/src/test/java/com/edupulse/core/multitenancy/context/TenantAwareTaskDecoratorTest.java` | 3 |
| `backend/src/test/java/com/edupulse/core/multitenancy/TenantIsolationIntegrationTest.java` | 1 |
| `backend/src/test/java/com/edupulse/core/service/finance/WebhookIdempotencyServiceTest.java` | 4 |
| `backend/src/test/java/com/erp/academic/AcademicDomainFlowIntegrationTest.java` | 1 |
| `backend/src/test/java/com/erp/academic/AcademicSecurityIntegrationTest.java` | 8 |
| `backend/src/test/java/com/erp/academic/batch/BatchControllerTest.java` | 4 |
| `backend/src/test/java/com/erp/academic/course/AcademicPrerequisitesIntegrationTest.java` | 2 |
| `backend/src/test/java/com/erp/academic/course/CourseControllerTest.java` | 4 |
| `backend/src/test/java/com/erp/academic/course/service/CoursePrerequisiteServiceTest.java` | 5 |
| `backend/src/test/java/com/erp/academic/course_offering/controller/CourseOfferingControllerIntegrationTest.java` | 2 |
| `backend/src/test/java/com/erp/academic/course_registration/controller/CourseRegistrationControllerIntegrationTest.java` | 5 |
| `backend/src/test/java/com/erp/academic/course_registration/controller/StudentCourseRegistrationControllerTest.java` | 10 |
| `backend/src/test/java/com/erp/academic/course_registration/CourseRegistrationConcurrencyTest.java` | 1 |
| `backend/src/test/java/com/erp/academic/curriculum/CurriculumControllerTest.java` | 4 |
| `backend/src/test/java/com/erp/academic/program/ProgramControllerTest.java` | 4 |
| `backend/src/test/java/com/erp/academic/room/controller/RoomControllerTest.java` | 3 |
| `backend/src/test/java/com/erp/academic/section/controller/SectionSecurityIntegrationTest.java` | 16 |
| `backend/src/test/java/com/erp/academic/section/SectionControllerTest.java` | 5 |
| `backend/src/test/java/com/erp/academic/semester/SemesterControllerTest.java` | 6 |
| `backend/src/test/java/com/erp/academic/subject/SubjectControllerTest.java` | 4 |
| `backend/src/test/java/com/erp/academic/timetable/controller/TimetableSecurityIntegrationTest.java` | 7 |
| `backend/src/test/java/com/erp/academic/timetable/service/ScheduleConflictServiceTest.java` | 4 |
| `backend/src/test/java/com/erp/academic/timetable/service/TimetableServiceTest.java` | 7 |
| `backend/src/test/java/com/erp/admin/controller/UserControllerTest.java` | 4 |
| `backend/src/test/java/com/erp/admission/AdmissionFlowIntegrationTest.java` | 1 |
| `backend/src/test/java/com/erp/admission/AdmissionSecurityIntegrationTest.java` | 22 |
| `backend/src/test/java/com/erp/attendance/AttendanceWorkflowSecurityIntegrationTest.java` | 45 |
| `backend/src/test/java/com/erp/attendance/controller/AttendanceControllerTest.java` | 6 |
| `backend/src/test/java/com/erp/auth/GlobalIdentityBifurcationTest.java` | 4 |
| `backend/src/test/java/com/erp/auth/IdentityAndAccountProvisioningIntegrationTest.java` | 7 |
| `backend/src/test/java/com/erp/auth/RoleWorkspacesAndAuthorizationTest.java` | 6 |
| `backend/src/test/java/com/erp/auth/service/BootstrapServiceTest.java` | 10 |
| `backend/src/test/java/com/erp/auth/service/DevelopmentFixtureSeederTest.java` | 3 |
| `backend/src/test/java/com/erp/auth/service/PasswordResetServiceTest.java` | 5 |
| `backend/src/test/java/com/erp/auth/service/RefreshTokenServiceTest.java` | 3 |
| `backend/src/test/java/com/erp/auth/service/RoleServiceTest.java` | 3 |
| `backend/src/test/java/com/erp/AuthenticationIntegrationTest.java` | 12 |
| `backend/src/test/java/com/erp/common/exception/GlobalExceptionHandlerTest.java` | 5 |
| `backend/src/test/java/com/erp/common/ratelimit/RateLimitInterceptorTest.java` | 4 |
| `backend/src/test/java/com/erp/common/storage/FileStorageServiceTest.java` | 6 |
| `backend/src/test/java/com/erp/common/storage/S3StorageServiceTest.java` | 4 |
| `backend/src/test/java/com/erp/config/ProductionProfileConfigurationTest.java` | 12 |
| `backend/src/test/java/com/erp/config/TelemetryAndSlowQueryTest.java` | 4 |
| `backend/src/test/java/com/erp/devjson/DevJsonApplicationIntegrationTest.java` | 1 |
| `backend/src/test/java/com/erp/devjson/JsonAcademicDataStoreAcceptanceTest.java` | 1 |
| `backend/src/test/java/com/erp/devjson/JsonErpUnifiedStorageAcceptanceTest.java` | 1 |
| `backend/src/test/java/com/erp/devjson/JsonStudentLifecycleAcceptanceTest.java` | 1 |
| `backend/src/test/java/com/erp/disaster_recovery/DatabaseBackupSchedulerTest.java` | 3 |
| `backend/src/test/java/com/erp/enterprise/accounting/controller/AccountingControllerTest.java` | 1 |
| `backend/src/test/java/com/erp/enterprise/accounting/service/AccountingServiceTest.java` | 2 |
| `backend/src/test/java/com/erp/enterprise/alumni/service/AlumniServiceTest.java` | 1 |
| `backend/src/test/java/com/erp/enterprise/assets/service/AssetServiceTest.java` | 1 |
| `backend/src/test/java/com/erp/enterprise/examops/controller/ExamOpsControllerTest.java` | 1 |
| `backend/src/test/java/com/erp/enterprise/examops/service/ExamOpsServiceTest.java` | 2 |
| `backend/src/test/java/com/erp/enterprise/hostel/service/HostelServiceTest.java` | 2 |
| `backend/src/test/java/com/erp/enterprise/ops/service/InstitutionalOpsServiceTest.java` | 2 |
| `backend/src/test/java/com/erp/enterprise/placement/service/PlacementServiceTest.java` | 1 |
| `backend/src/test/java/com/erp/enterprise/procurement/service/ProcurementServiceTest.java` | 1 |
| `backend/src/test/java/com/erp/enterprise/research/service/ResearchServiceTest.java` | 1 |
| `backend/src/test/java/com/erp/enterprise/securityops/service/SecurityOpsServiceTest.java` | 2 |
| `backend/src/test/java/com/erp/faculty/controller/FacultyControllerTest.java` | 9 |
| `backend/src/test/java/com/erp/faculty/FacultyDomainIntegrationTest.java` | 5 |
| `backend/src/test/java/com/erp/faculty/UserDomainIdentityIntegrationTest.java` | 4 |
| `backend/src/test/java/com/erp/finance/FeeStructureOpenInViewTest.java` | 1 |
| `backend/src/test/java/com/erp/finance/FinanceModuleIntegrityAuditTest.java` | 22 |
| `backend/src/test/java/com/erp/finance/service/FeeCollectionServiceTest.java` | 5 |
| `backend/src/test/java/com/erp/finance/service/PaymentServiceTest.java` | 2 |
| `backend/src/test/java/com/erp/finance/StudentFeeOpenInViewTest.java` | 2 |
| `backend/src/test/java/com/erp/guardian/GuardianControllerTest.java` | 1 |
| `backend/src/test/java/com/erp/institution/InstitutionFlowTest.java` | 1 |
| `backend/src/test/java/com/erp/it/postgres/AdmissionsPostgresIT.java` | 2 |
| `backend/src/test/java/com/erp/it/postgres/CourseRegistrationPostgresIT.java` | 3 |
| `backend/src/test/java/com/erp/it/postgres/FacultyWorkspacePostgresIT.java` | 3 |
| `backend/src/test/java/com/erp/it/postgres/FinanceConcurrencyPostgresIT.java` | 10 |
| `backend/src/test/java/com/erp/it/postgres/FlywayMigrationPostgresIT.java` | 4 |
| `backend/src/test/java/com/erp/it/postgres/MigrationV4BackfillPostgresIT.java` | 1 |
| `backend/src/test/java/com/erp/it/postgres/PostgresSafetyGuardInitializerTest.java` | 5 |
| `backend/src/test/java/com/erp/it/postgres/PostgresSafetyGuardTest.java` | 7 |
| `backend/src/test/java/com/erp/it/postgres/ProvisioningAtomicityPostgresIT.java` | 2 |
| `backend/src/test/java/com/erp/it/postgres/TimetableAndAttendancePostgresIT.java` | 5 |
| `backend/src/test/java/com/erp/it/postgres/UserDomainConstraintsPostgresIT.java` | 5 |
| `backend/src/test/java/com/erp/multitenancy/async/TenantAwareTaskDecoratorTest.java` | 3 |
| `backend/src/test/java/com/erp/multitenancy/CentralTenantRegistryAndProvisioningTest.java` | 3 |
| `backend/src/test/java/com/erp/multitenancy/controller/PublicBrandingControllerTest.java` | 2 |
| `backend/src/test/java/com/erp/multitenancy/datasource/TenantRoutingDataSourceTest.java` | 6 |
| `backend/src/test/java/com/erp/multitenancy/interceptor/TenantLifecycleInterceptorTest.java` | 8 |
| `backend/src/test/java/com/erp/multitenancy/service/TenantBrandingServiceTest.java` | 4 |
| `backend/src/test/java/com/erp/multitenancy/service/TenantLifecycleSchedulerTest.java` | 5 |
| `backend/src/test/java/com/erp/multitenancy/service/TenantMigrationServiceTest.java` | 2 |
| `backend/src/test/java/com/erp/multitenancy/service/TenantProvisioningServiceTest.java` | 4 |
| `backend/src/test/java/com/erp/multitenancy/TenantContextTest.java` | 3 |
| `backend/src/test/java/com/erp/multitenancy/TenantFilterTest.java` | 5 |
| `backend/src/test/java/com/erp/multitenancy/TenantIdentifierResolverTest.java` | 5 |
| `backend/src/test/java/com/erp/multitenancy/TenantIsolationIntegrationTest.java` | 3 |
| `backend/src/test/java/com/erp/notification/listener/NotificationEventListenerTest.java` | 2 |
| `backend/src/test/java/com/erp/notification/NotificationIntegrationTest.java` | 10 |
| `backend/src/test/java/com/erp/RbacAndPermissionIntegrationTest.java` | 11 |
| `backend/src/test/java/com/erp/security/SecurityAuthorizationIntegrationTest.java` | 26 |
| `backend/src/test/java/com/erp/security/SecurityHeadersIntegrationTest.java` | 1 |
| `backend/src/test/java/com/erp/student/controller/StudentOnboardingControllerTest.java` | 1 |
| `backend/src/test/java/com/erp/student/service/StudentOnboardingServiceTest.java` | 5 |
| `backend/src/test/java/com/erp/student/service/StudentProfileServiceTest.java` | 4 |
| `backend/src/test/java/com/erp/student/StudentControllerTest.java` | 6 |
| `backend/src/test/java/com/erp/student/StudentDocumentControllerTest.java` | 1 |
| `backend/src/test/java/com/erp/student/StudentLifecycleIntegrationTest.java` | 4 |
| `backend/src/test/java/com/erp/student/StudentModuleDemonstrationTest.java` | 1 |
| `backend/src/test/java/com/erp/student/StudentPhotoPersistenceTest.java` | 9 |
| `backend/src/test/java/com/erp/subscription/controller/SaaSPlansControllerTest.java` | 1 |
| `backend/src/test/java/com/erp/subscription/EntitlementEngineTest.java` | 6 |
| `backend/src/test/java/com/erp/subscription/RazorpayB2BBillingTest.java` | 5 |
| `backend/src/test/java/com/erp/subscription/service/EntitlementServiceTest.java` | 7 |
| `backend/src/test/java/com/erp/subscription/service/SaaSBillingServiceTest.java` | 1 |

### Frontend Vitest Test Suites (43 files · 165 tests)

| Test File | Test Cases |
| :--- | ---: |
| `frontend/src/test/AcademicMaterialView.test.tsx` | 3 |
| `frontend/src/test/academicService.test.ts` | 6 |
| `frontend/src/test/academicUtils.test.ts` | 7 |
| `frontend/src/test/AttendanceTracker.test.tsx` | 3 |
| `frontend/src/test/axiosClient.test.ts` | 11 |
| `frontend/src/test/BillingDashboard.test.tsx` | 4 |
| `frontend/src/test/BillingDashboardPricing.test.tsx` | 2 |
| `frontend/src/test/CheckoutRoutes.test.tsx` | 2 |
| `frontend/src/test/CourseManager.test.tsx` | 2 |
| `frontend/src/test/DataState.test.tsx` | 3 |
| `frontend/src/test/EnrollStudent.test.tsx` | 3 |
| `frontend/src/test/enterpriseModulesService.test.ts` | 1 |
| `frontend/src/test/ExamManager.test.tsx` | 3 |
| `frontend/src/test/FeeCenter.test.tsx` | 1 |
| `frontend/src/test/FeeManager.test.tsx` | 3 |
| `frontend/src/test/financeService.test.ts` | 6 |
| `frontend/src/test/formatters.test.ts` | 4 |
| `frontend/src/test/LandingPageUX.test.tsx` | 13 |
| `frontend/src/test/LeaveManager.test.tsx` | 3 |
| `frontend/src/test/LibraryManager.test.tsx` | 3 |
| `frontend/src/test/LoginBranding.test.tsx` | 2 |
| `frontend/src/test/offlineQueue.test.ts` | 3 |
| `frontend/src/test/OnboardingFlow.test.tsx` | 3 |
| `frontend/src/test/operationsService.test.ts` | 5 |
| `frontend/src/test/PasswordRecovery.test.tsx` | 6 |
| `frontend/src/test/PayrollDashboard.test.tsx` | 4 |
| `frontend/src/test/RegisterInstitution.test.tsx` | 4 |
| `frontend/src/test/SaaSTenantDashboard.test.tsx` | 7 |
| `frontend/src/test/setup.ts` | 0 |
| `frontend/src/test/StudentDashboard.test.tsx` | 1 |
| `frontend/src/test/StudentExamPortal.test.tsx` | 1 |
| `frontend/src/test/StudentFeeLedger.test.tsx` | 4 |
| `frontend/src/test/StudentLedger.test.tsx` | 3 |
| `frontend/src/test/StudentPortalLayout.test.tsx` | 2 |
| `frontend/src/test/studentService.test.ts` | 3 |
| `frontend/src/test/TenantBillingSettings.test.tsx` | 4 |
| `frontend/src/test/TimetableManager.test.tsx` | 2 |
| `frontend/src/test/TranscriptViewer.test.tsx` | 3 |
| `frontend/src/test/TransportManager.test.tsx` | 3 |
| `frontend/src/test/useAuthStore.test.ts` | 4 |
| `frontend/src/test/useTenantTheme.test.ts` | 12 |
| `frontend/src/test/VideoCallContext.test.tsx` | 2 |
| `frontend/src/test/VirtualClassroom.test.tsx` | 4 |

### Python Operational Script Tests (3 files · 9 tests)

| Test File | Test Cases |
| :--- | ---: |
| `scripts/test_check_env.py` | 3 |
| `scripts/test_db_migration_audit.py` | 2 |
| `scripts/test_edupulse_health_check.py` | 4 |


---

## 16. Hierarchical Backend Service & Business Logic Layer

All **112 Spring `@Service` classes and service interfaces** grouped by domain:

### Service Domain: `academic` (16 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `AcademicYearService` | `backend/src/main/java/com/erp/academic/academic_year/service/AcademicYearService.java` | 92 | `create()`, `getAll()`, `getById()`, `update()`, `delete()` |
| `BatchService` | `backend/src/main/java/com/erp/academic/batch/service/BatchService.java` | 124 | `create()`, `getAll()`, `getById()`, `update()`, `deactivate()`, `activate()`, `delete()` |
| `VirtualClassroomService` | `backend/src/main/java/com/erp/academic/classroom/service/VirtualClassroomService.java` | 100 | `createOrGetClassroom()`, `getClassroom()`, `getActiveClassrooms()`, `generateJoinToken()` |
| `CoursePrerequisiteService` | `backend/src/main/java/com/erp/academic/course/service/CoursePrerequisiteService.java` | 108 | `getPrerequisites()`, `addPrerequisiteDto()`, `removePrerequisite()`, `addPrerequisite()` |
| `CourseService` | `backend/src/main/java/com/erp/academic/course/service/CourseService.java` | 113 | `create()`, `getAll()`, `getById()`, `update()`, `deactivate()`, `activate()`, `delete()` |
| `CourseOfferingService` | `backend/src/main/java/com/erp/academic/course_offering/service/CourseOfferingService.java` | 95 | `createCourseOffering()`, `createCourseOffering()`, `publishCourseOffering()`, `updateCourseOffering()`, `deleteCourseOffering()`, `getAllCourseOfferings()` |
| `CourseRegistrationService` | `backend/src/main/java/com/erp/academic/course_registration/service/CourseRegistrationService.java` | 182 | `registerStudent()`, `dropCourse()`, `withdrawStudentRegistration()`, `getByStudentId()` |
| `CurriculumService` | `backend/src/main/java/com/erp/academic/curriculum/service/CurriculumService.java` | 188 | `create()`, `getAll()`, `getById()`, `update()`, `assignCourse()`, `getCourses()`, `removeCourse()`, `deactivate()`, `activate()`, `delete()` |
| `AcademicQueryService` | `backend/src/main/java/com/erp/academic/facade/service/AcademicQueryService.java` | 59 | `getOfferingsTreeForSemester()` |
| `NotionSyncService` | `backend/src/main/java/com/erp/academic/notion/service/NotionSyncService.java` | 205 | `getAvailablePages()`, `getPageById()`, `syncPageFromNotion()` |
| `ProgramService` | `backend/src/main/java/com/erp/academic/program/service/ProgramService.java` | 102 | `create()`, `getAll()`, `getById()`, `update()`, `deactivate()`, `activate()`, `delete()` |
| `SectionService` | `backend/src/main/java/com/erp/academic/section/service/SectionService.java` | 303 | `create()`, `getAll()`, `getById()`, `update()`, `deactivate()`, `activate()`, `delete()`, `assignStudents()`, `getStudents()`, `removeStudent()`, `assignFaculty()`, `getFaculty()` |
| `SemesterService` | `backend/src/main/java/com/erp/academic/semester/service/SemesterService.java` | 122 | `create()`, `getAll()`, `getById()`, `update()`, `deactivate()`, `activate()`, `delete()` |
| `SubjectService` | `backend/src/main/java/com/erp/academic/subject/service/SubjectService.java` | 123 | `create()`, `getAll()`, `getById()`, `update()`, `deactivate()`, `activate()`, `delete()` |
| `ScheduleConflictService` | `backend/src/main/java/com/erp/academic/timetable/service/ScheduleConflictService.java` | 60 | `allocateSchedule()` |
| `TimetableService` | `backend/src/main/java/com/erp/academic/timetable/service/TimetableService.java` | 56 | `allocateSlot()`, `getSectionTimetable()` |

### Service Domain: `admission` (6 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `ApplicantService` | `backend/src/main/java/com/erp/admission/applicant/service/ApplicantService.java` | 77 | `registerApplicant()`, `getApplicant()` |
| `AdmissionApplicationService` | `backend/src/main/java/com/erp/admission/application/service/AdmissionApplicationService.java` | 135 | `createDraftApplication()`, `getApplication()`, `submitApplication()`, `updateStatus()` |
| `DocumentVerificationService` | `backend/src/main/java/com/erp/admission/document/service/DocumentVerificationService.java` | 160 | `uploadDocumentFile()`, `loadFileAsResource()`, `uploadDocument()`, `verifyDocument()`, `getApplicantDocuments()` |
| `EligibilityCheckService` | `backend/src/main/java/com/erp/admission/elegibility/service/EligibilityCheckService.java` | 38 | `checkEligibility()` |
| `MeritListService` | `backend/src/main/java/com/erp/admission/merit/service/MeritListService.java` | 33 | `generateMeritList()` |
| `AdmissionWorkflowService` | `backend/src/main/java/com/erp/admission/workflow/service/AdmissionWorkflowService.java` | 47 | `processWorkflowStep()` |

### Service Domain: `attendance` (1 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `AttendanceService` | `backend/src/main/java/com/erp/attendance/service/AttendanceService.java` | 459 | `recordBulkAttendance()`, `getAttendanceBySectionAndDate()`, `recordAttendance()`, `getAttendanceByStudent()`, `getAllAttendance()` |

### Service Domain: `auth` (10 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `AuthService` | `backend/src/main/java/com/erp/auth/service/AuthService.java` | 269 | `login()`, `refreshToken()`, `logout()`, `validateSession()`, `changePassword()` |
| `BootstrapService` | `backend/src/main/java/com/erp/auth/service/BootstrapService.java` | 103 | `runBootstrap()` |
| `CustomUserDetailsService` | `backend/src/main/java/com/erp/auth/service/CustomUserDetailsService.java` | 55 | `loadUserByUsername()`, `loadUserByUsernameAndTenantId()` |
| `PasswordResetService` | `backend/src/main/java/com/erp/auth/service/PasswordResetService.java` | 26 | — |
| `PasswordResetServiceImpl` | `backend/src/main/java/com/erp/auth/service/PasswordResetServiceImpl.java` | 168 | `processForgotPassword()`, `resetPassword()` |
| `ProvisioningCredentialDisclosureService` | `backend/src/main/java/com/erp/auth/service/ProvisioningCredentialDisclosureService.java` | 439 | `AccountAccessSummary()`, `DisclosedCredentials()`, `init()`, `isPasswordStillTemporary()`, `registerDisclosure()`, `getSummary()`, `disclose()` |
| `RefreshTokenService` | `backend/src/main/java/com/erp/auth/service/RefreshTokenService.java` | 122 | `createRefreshToken()`, `findByToken()`, `verifyExpiration()`, `rotateRefreshToken()`, `deleteByUserId()` |
| `RoleService` | `backend/src/main/java/com/erp/auth/service/RoleService.java` | 75 | `getUserRoles()`, `updateUserRole()`, `evictUserRoles()` |
| `SessionService` | `backend/src/main/java/com/erp/auth/service/SessionService.java` | 172 | `UserSessionInfo()`, `withLastAccessedAt()`, `registerSession()`, `updateSessionAccess()`, `revokeToken()`, `isTokenRevoked()`, `invalidateSession()`, `isSessionValid()`, `getSession()`, `cleanupExpiredTokens()` |
| `UserAccountProvisioningService` | `backend/src/main/java/com/erp/auth/service/UserAccountProvisioningService.java` | 183 | `ProvisionedAccount()`, `provisionOrLinkStudentAccount()`, `provisionOrLinkGuardianAccount()`, `generateSecurePassword()` |

### Service Domain: `campus` (1 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `CampusService` | `backend/src/main/java/com/erp/campus/service/CampusService.java` | 53 | `create()`, `getAll()`, `getById()`, `update()`, `delete()` |

### Service Domain: `common` (3 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `FileStorageService` | `backend/src/main/java/com/erp/common/storage/FileStorageService.java` | 112 | `resolveActiveTenantId()`, `resolveTenantPath()`, `generateTenantRelativePath()`, `store()`, `getRootLocation()` |
| `S3StorageService` | `backend/src/main/java/com/erp/common/storage/S3StorageService.java` | 200 | `init()`, `uploadFile()`, `downloadFile()`, `deleteFile()`, `getFileUrl()`, `getS3Client()`, `setS3Client()`, `getBucketName()`, `getRegion()` |
| `StorageService` | `backend/src/main/java/com/erp/common/storage/StorageService.java` | 44 | — |

### Service Domain: `core.core` (29 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `AcademicService` | `backend/src/main/java/com/edupulse/core/domain/academic/service/AcademicService.java` | 58 | — |
| `AcademicServiceImpl` | `backend/src/main/java/com/edupulse/core/domain/academic/service/AcademicServiceImpl.java` | 491 | `createFaculty()`, `getAllFaculty()`, `createCourse()`, `getAllCourses()`, `assignFacultyToCourse()`, `getAllCourseOfferings()`, `createExam()`, `getPublishedExamsForStudent()`, `getExamsForCourse()`, `getExamById()`, `publishExam()` |
| `ExamSecurityService` | `backend/src/main/java/com/edupulse/core/domain/academic/service/ExamSecurityService.java` | 38 | — |
| `ExamSecurityServiceImpl` | `backend/src/main/java/com/edupulse/core/domain/academic/service/ExamSecurityServiceImpl.java` | 298 | `validateExamAccess()`, `isIpInSubnet()`, `startExam()`, `extractClientIp()` |
| `ExamService` | `backend/src/main/java/com/edupulse/core/domain/academic/service/ExamService.java` | 40 | — |
| `ExamServiceImpl` | `backend/src/main/java/com/edupulse/core/domain/academic/service/ExamServiceImpl.java` | 380 | `createExam()`, `getExams()`, `getExamById()`, `getExamsByCourseOffering()`, `defineGradeScale()`, `getGradeScales()`, `recordStudentResults()`, `getResultsByExam()`, `getResultsByStudent()`, `getStudentTranscript()` |
| `SebConfigurationService` | `backend/src/main/java/com/edupulse/core/domain/academic/service/SebConfigurationService.java` | 38 | — |
| `SebConfigurationServiceImpl` | `backend/src/main/java/com/edupulse/core/domain/academic/service/SebConfigurationServiceImpl.java` | 327 | `generateSebConfigXml()`, `generateSebConfigFile()`, `computeExpectedRequestHash()`, `validateSebRequestHash()`, `submitExam()` |
| `AuditService` | `backend/src/main/java/com/edupulse/core/domain/audit/service/AuditService.java` | 48 | `record()`, `getRecentLogs()` |
| `RazorpayBillingService` | `backend/src/main/java/com/edupulse/core/domain/billing/service/RazorpayBillingService.java` | 117 | `createSubscription()`, `activateSubscription()` |
| `CommunicationService` | `backend/src/main/java/com/edupulse/core/domain/communication/service/CommunicationService.java` | 18 | — |
| `CommunicationServiceImpl` | `backend/src/main/java/com/edupulse/core/domain/communication/service/CommunicationServiceImpl.java` | 526 | `isLiveWhatsAppMode()`, `dispatchAbsenceAlerts()`, `dispatchFeeNotice()`, `dispatchFeeReceipt()`, `dispatchHallTickets()`, `getOutboxLogs()`, `getGatewayStatus()` |
| `ComplianceService` | `backend/src/main/java/com/edupulse/core/domain/compliance/service/ComplianceService.java` | 182 | `calculateNaacMetrics()`, `calculateNirfSummary()` |
| `FinanceService` | `backend/src/main/java/com/edupulse/core/domain/finance/service/FinanceService.java` | 51 | — |
| `FinanceServiceImpl` | `backend/src/main/java/com/edupulse/core/domain/finance/service/FinanceServiceImpl.java` | 829 | `createFeeHead()`, `getFeeHeads()`, `createFeeStructure()`, `getFeeStructures()`, `getFeeStructuresByBatch()`, `generateInvoicesForBatch()`, `generateInvoicesForBatch()`, `recordPayment()`, `getStudentLedger()`, `getInvoicesByStudent()`, `getInvoices()`, `generateInvoiceDocument()` |
| `HRService` | `backend/src/main/java/com/edupulse/core/domain/hr/service/HRService.java` | 39 | — |
| `HRServiceImpl` | `backend/src/main/java/com/edupulse/core/domain/hr/service/HRServiceImpl.java` | 294 | `applyForLeave()`, `reviewLeave()`, `reviewLeave()`, `getPendingLeaves()`, `getLeavesByFaculty()`, `getAllLeaves()`, `generateMonthlyPayroll()`, `generateMonthlyPayroll()`, `getMonthlyPayroll()`, `markPayrollAsPaid()`, `getPayrollByFaculty()` |
| `LibraryService` | `backend/src/main/java/com/edupulse/core/domain/library/service/LibraryService.java` | 30 | — |
| `LibraryServiceImpl` | `backend/src/main/java/com/edupulse/core/domain/library/service/LibraryServiceImpl.java` | 221 | `addBook()`, `getAllBooks()`, `getBookById()`, `issueBook()`, `issueBook()`, `returnBook()`, `getActiveIssues()`, `getIssuesByStudent()` |
| `DataMigrationService` | `backend/src/main/java/com/edupulse/core/domain/migration/service/DataMigrationService.java` | 476 | `validateStudentsCsv()`, `commitStudents()`, `validateInvoicesCsv()`, `commitInvoices()`, `getSampleTemplateCsv()` |
| `OperationsService` | `backend/src/main/java/com/edupulse/core/domain/operations/service/OperationsService.java` | 57 | — |
| `OperationsServiceImpl` | `backend/src/main/java/com/edupulse/core/domain/operations/service/OperationsServiceImpl.java` | 213 | `scheduleClass()`, `getTimetableByBatch()`, `markAttendance()`, `getAttendanceByTimetableAndDate()`, `getStudentsForBatch()` |
| `StudentService` | `backend/src/main/java/com/edupulse/core/domain/student/service/StudentService.java` | 43 | — |
| `StudentServiceImpl` | `backend/src/main/java/com/edupulse/core/domain/student/service/StudentServiceImpl.java` | 144 | `enrollNewStudent()`, `getStudentById()`, `getStudentByEnrollmentNumber()`, `getStudentByEmail()` |
| `TransportService` | `backend/src/main/java/com/edupulse/core/domain/transport/service/TransportService.java` | 36 | — |
| `TransportServiceImpl` | `backend/src/main/java/com/edupulse/core/domain/transport/service/TransportServiceImpl.java` | 262 | `createVehicle()`, `getAllVehicles()`, `getVehicleById()`, `createRoute()`, `getAllRoutes()`, `getRouteById()`, `assignStudent()`, `assignStudent()`, `getRouteAssignments()`, `getAllAssignments()` |
| `VerificationService` | `backend/src/main/java/com/edupulse/core/domain/verification/service/VerificationService.java` | 7 | — |
| `VerificationServiceImpl` | `backend/src/main/java/com/edupulse/core/domain/verification/service/VerificationServiceImpl.java` | 168 | `verifyCredential()` |
| `WebhookIdempotencyService` | `backend/src/main/java/com/edupulse/core/service/finance/WebhookIdempotencyService.java` | 55 | `isDuplicate()` |

### Service Domain: `department` (1 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `DepartmentService` | `backend/src/main/java/com/erp/department/service/DepartmentService.java` | 70 | `create()`, `getAll()`, `getById()`, `update()`, `delete()` |

### Service Domain: `disaster_recovery` (1 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `DatabaseBackupScheduler` | `backend/src/main/java/com/erp/disaster_recovery/scheduler/DatabaseBackupScheduler.java` | 215 | `performScheduledBackup()`, `executeBackup()`, `compressSqlStream()`, `setPgDumpBinary()`, `setJdbcUrl()`, `setDbUsername()`, `setDbPassword()` |

### Service Domain: `enterprise` (10 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `AccountingService` | `backend/src/main/java/com/erp/enterprise/accounting/service/AccountingService.java` | 137 | `listAccounts()`, `createAccount()`, `listJournalEntries()`, `postJournalEntry()`, `listBudgets()`, `saveBudget()`, `recordBudgetSpend()`, `listPayables()`, `createPayable()`, `markPayablePaid()`, `listScholarships()`, `createScholarship()` |
| `AlumniService` | `backend/src/main/java/com/erp/enterprise/alumni/service/AlumniService.java` | 47 | `listProfiles()`, `registerAlumni()`, `listEvents()`, `createEvent()`, `listDonations()`, `recordDonation()`, `getAnalytics()` |
| `AssetService` | `backend/src/main/java/com/erp/enterprise/assets/service/AssetService.java` | 93 | `listAssets()`, `registerAsset()`, `allocateOrTransfer()`, `applyDepreciation()`, `auditAndUpdateStatus()`, `listMaintenance()`, `logMaintenance()`, `getAnalytics()` |
| `ExamOpsService` | `backend/src/main/java/com/erp/enterprise/examops/service/ExamOpsService.java` | 91 | `listHallTickets()`, `issueHallTicket()`, `listInvigilators()`, `assignInvigilator()`, `listRevaluations()`, `requestRevaluation()`, `resolveRevaluation()`, `listGraduationAudits()`, `runGraduationAudit()`, `getAnalytics()` |
| `HostelService` | `backend/src/main/java/com/erp/enterprise/hostel/service/HostelService.java` | 125 | `listHostels()`, `createHostel()`, `listRooms()`, `createRoom()`, `listAllocations()`, `allocateBed()`, `checkoutAllocation()`, `listVisitors()`, `logVisitor()`, `checkoutVisitor()`, `listMaintenance()`, `createMaintenance()` |
| `InstitutionalOpsService` | `backend/src/main/java/com/erp/enterprise/ops/service/InstitutionalOpsService.java` | 124 | `listGovernanceBodies()`, `saveGovernanceBody()`, `listHolds()`, `placeHold()`, `releaseHold()`, `listHealthRecords()`, `upsertHealthRecord()`, `listQuestions()`, `addQuestion()`, `generateInstallments()`, `applyLateFine()`, `listInstallments()` |
| `PlacementService` | `backend/src/main/java/com/erp/enterprise/placement/service/PlacementService.java` | 90 | `listCompanies()`, `createCompany()`, `listJobs()`, `createJob()`, `listApplications()`, `applyForJob()`, `updateApplicationStatus()`, `getAnalytics()` |
| `ProcurementService` | `backend/src/main/java/com/erp/enterprise/procurement/service/ProcurementService.java` | 103 | `listVendors()`, `createVendor()`, `listInventory()`, `saveItem()`, `listPurchaseOrders()`, `createPurchaseOrder()`, `approveOrder()`, `receiveGoods()`, `getAnalytics()` |
| `ResearchService` | `backend/src/main/java/com/erp/enterprise/research/service/ResearchService.java` | 65 | `listProjects()`, `createProject()`, `updateGrantStatus()`, `listOutputs()`, `recordOutput()`, `getAnalytics()` |
| `SecurityOpsService` | `backend/src/main/java/com/erp/enterprise/securityops/service/SecurityOpsService.java` | 95 | `listApiKeys()`, `generateApiKey()`, `revokeApiKey()`, `listLoginActivities()`, `recordLoginActivity()`, `listDelegatedGrants()`, `grantDelegatedAccess()`, `revokeDelegatedAccess()` |

### Service Domain: `faculty` (2 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `FacultyIdentityService` | `backend/src/main/java/com/erp/faculty/service/FacultyIdentityService.java` | 72 | `getFacultyIdForEmail()`, `getFacultyIdForUserId()`, `getCurrentFacultyId()` |
| `FacultyService` | `backend/src/main/java/com/erp/faculty/service/FacultyService.java` | 87 | `getMyProfile()`, `getMySections()`, `getMyTimetable()` |

### Service Domain: `finance` (5 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `FeeCollectionService` | `backend/src/main/java/com/erp/finance/service/FeeCollectionService.java` | 418 | `init()`, `createOrderForInvoice()`, `verifyPayment()`, `handleRazorpayWebhook()`, `getStudentInvoices()` |
| `FeeStructureService` | `backend/src/main/java/com/erp/finance/service/FeeStructureService.java` | 95 | `createFeeStructure()`, `addComponent()`, `getById()`, `updateFeeStructure()`, `approveFeeStructure()`, `getAll()` |
| `FinanceReportService` | `backend/src/main/java/com/erp/finance/service/FinanceReportService.java` | 43 | `getFinancialSummary()`, `getFinancialSummaryDto()` |
| `PaymentService` | `backend/src/main/java/com/erp/finance/service/PaymentService.java` | 344 | `computeRequestHash()`, `recordPayment()`, `recordPayment()`, `getReceiptById()`, `getReceiptByNumber()`, `getReceiptsByStudentId()`, `getReceiptsByStudentFeeId()` |
| `StudentFeeService` | `backend/src/main/java/com/erp/finance/service/StudentFeeService.java` | 103 | `assignFeeStructure()`, `getAllStudentFees()`, `getStudentFees()`, `getById()` |

### Service Domain: `guardian` (2 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `GuardianService` | `backend/src/main/java/com/erp/guardian/service/GuardianService.java` | 31 | — |
| `GuardianServiceImpl` | `backend/src/main/java/com/erp/guardian/service/GuardianServiceImpl.java` | 280 | `getAllGuardians()`, `getGuardianById()`, `createGuardian()`, `updateGuardian()`, `deleteGuardian()`, `getGuardiansByStudentId()`, `addGuardianToStudent()`, `linkGuardianToStudent()`, `getGuardiansByEmail()`, `getGuardiansByUserId()`, `unlinkGuardianFromStudent()` |

### Service Domain: `institution` (1 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `InstitutionService` | `backend/src/main/java/com/erp/institution/service/InstitutionService.java` | 58 | `create()`, `getAll()`, `getById()`, `update()`, `delete()` |

### Service Domain: `multitenancy` (7 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `ConfigurationDataSourceProvider` | `backend/src/main/java/com/erp/multitenancy/datasource/ConfigurationDataSourceProvider.java` | 87 | `registerTenantProperties()`, `getDataSourceProperties()`, `createDataSource()`, `hasDedicatedConfiguration()` |
| `RedisTenantRoutingKeyResolver` | `backend/src/main/java/com/erp/multitenancy/datasource/RedisTenantRoutingKeyResolver.java` | 126 | `resolveRoutingKey()`, `evictRoutingKey()`, `updateRoutingKey()` |
| `TenantBrandingService` | `backend/src/main/java/com/erp/multitenancy/service/TenantBrandingService.java` | 249 | `getBrandingBySubdomain()`, `getBrandingByTenantId()`, `saveOrUpdateBranding()`, `uploadLogo()`, `uploadLogo()`, `uploadFavicon()`, `uploadFavicon()`, `toDTO()` |
| `TenantDatabaseUpgradeService` | `backend/src/main/java/com/erp/multitenancy/service/TenantDatabaseUpgradeService.java` | 58 | `upgradeToDedicatedDatabase()` |
| `TenantLifecycleService` | `backend/src/main/java/com/erp/multitenancy/service/TenantLifecycleService.java` | 110 | `transitionExpiredTrialsToReadOnlyGrace()`, `transitionGracePeriodToSuspended()`, `transitionSuspendedToPendingDeletion()` |
| `TenantMigrationService` | `backend/src/main/java/com/erp/multitenancy/service/TenantMigrationService.java` | 399 | `migrateTenantToDedicated()` |
| `TenantProvisioningService` | `backend/src/main/java/com/erp/multitenancy/service/TenantProvisioningService.java` | 284 | `provisionNewInstitution()`, `provisionNewInstitution()`, `updateTenantStatus()`, `provisionNewTenant()`, `calculateTrialEndDate()` |

### Service Domain: `notification` (2 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `NotificationService` | `backend/src/main/java/com/erp/notification/service/NotificationService.java` | 20 | — |
| `NotificationServiceImpl` | `backend/src/main/java/com/erp/notification/service/NotificationServiceImpl.java` | 133 | `createNotification()`, `createNotification()`, `getNotificationsForUser()`, `getUnreadCount()`, `markAsRead()`, `markAllAsRead()` |

### Service Domain: `security` (2 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `JwtService` | `backend/src/main/java/com/erp/security/jwt/JwtService.java` | 133 | `generateAccessToken()`, `generateAccessToken()`, `generateAccessToken()`, `generateRefreshToken()`, `extractUsername()`, `extractTenantId()`, `extractTokenId()`, `extractTokenType()`, `extractAuthorities()`, `extractExpiration()`, `extractClaim()`, `extractAllClaims()` |
| `SecurityOwnershipService` | `backend/src/main/java/com/erp/security/SecurityOwnershipService.java` | 496 | `canAccessStudentData()`, `canAccessStudentDataByRollNumber()`, `canAccessStudentDataByEnrollmentNumber()`, `canAccessStudentFinance()`, `canAccessStudentFeeFinance()`, `canAccessDocumentData()`, `canDeleteDocument()`, `canAccessGuardianData()`, `canAccessSectionData()`, `resolveFacultyId()`, `canAccessStudentAttendance()`, `canAccessApplicant()` |

### Service Domain: `student` (9 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `StudentDocumentGenerationService` | `backend/src/main/java/com/erp/student/service/StudentDocumentGenerationService.java` | 129 | `generateIdCard()`, `generateTranscript()` |
| `StudentDocumentService` | `backend/src/main/java/com/erp/student/service/StudentDocumentService.java` | 31 | — |
| `StudentDocumentServiceImpl` | `backend/src/main/java/com/erp/student/service/StudentDocumentServiceImpl.java` | 409 | `uploadDocument()`, `getDocumentsByStudentId()`, `getDocumentMetadata()`, `loadDocumentAsResource()`, `getDocumentContentType()`, `deleteDocument()`, `loadPhotoAsResource()`, `getPhotoContentType()`, `deleteStudentPhoto()` |
| `StudentIdentityService` | `backend/src/main/java/com/erp/student/service/StudentIdentityService.java` | 89 | `getCurrentStudent()`, `getCurrentStudentId()`, `getStudentForEmail()` |
| `StudentOnboardingService` | `backend/src/main/java/com/erp/student/service/StudentOnboardingService.java` | 405 | `OnboardingReviewRequest()`, `onboardStudent()`, `onboardStudent()` |
| `StudentProfileService` | `backend/src/main/java/com/erp/student/service/StudentProfileService.java` | 48 | — |
| `StudentProfileServiceImpl` | `backend/src/main/java/com/erp/student/service/StudentProfileServiceImpl.java` | 176 | `uploadProfilePhoto()`, `uploadProfilePhoto()`, `getProfilePhotoUrl()`, `deleteProfilePhoto()` |
| `StudentService` | `backend/src/main/java/com/erp/student/service/StudentService.java` | 33 | — |
| `StudentServiceImpl` | `backend/src/main/java/com/erp/student/service/StudentServiceImpl.java` | 577 | `generateCanonicalEnrollmentNumber()`, `createStudent()`, `getStudentById()`, `getStudentByRollNumber()`, `getStudentByEnrollmentNumber()`, `getAllStudents()`, `updateStudent()`, `deleteStudent()`, `updateStudentStatus()`, `setNotificationService()`, `setNotificationManager()`, `setUserRepository()` |

### Service Domain: `subscription` (4 class(es))

| Service Class | Source File | Lines | Key Public Methods |
| :--- | :--- | ---: | :--- |
| `EntitlementService` | `backend/src/main/java/com/erp/subscription/service/EntitlementService.java` | 225 | `canAddStudent()`, `canUseStorage()`, `hasApiAccess()`, `getActivePlan()`, `hasTierEntitlement()`, `getTenantTier()` |
| `PaymentGatewayService` | `backend/src/main/java/com/erp/subscription/service/PaymentGatewayService.java` | 21 | — |
| `RazorpayPaymentServiceImpl` | `backend/src/main/java/com/erp/subscription/service/RazorpayPaymentServiceImpl.java` | 47 | `createCheckoutSessionUrl()` |
| `SaaSBillingService` | `backend/src/main/java/com/erp/subscription/service/SaaSBillingService.java` | 450 | `createRazorpayCustomer()`, `createStripeCustomer()`, `verifyWebhookSignature()`, `handleSubscriptionCharged()`, `handleSubscriptionCancelled()`, `createSubscriptionForUpgrade()`, `createCheckoutSession()`, `setRazorpayKeyId()`, `setRazorpayKeySecret()`, `setRazorpayWebhookSecret()`, `setRazorpayClient()`, `setStripeApiKey()` |

---

## 17. Hierarchical JPA Repository & Data Access Layer

All **116 Spring Data JPA repositories** grouped by domain:

### Repository Domain: `academic` (18 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `AcademicYearRepository` | `backend/src/main/java/com/erp/academic/academic_year/repository/AcademicYearRepository.java` | 23 | `findActiveExcluding()`, `findAllActive()`, `findOverlapping()` |
| `BatchRepository` | `backend/src/main/java/com/erp/academic/batch/repository/BatchRepository.java` | 35 | `findByCode()`, `existsByCode()`, `existsByCodeAndIdNot()`, `findByProgramId()`, `searchAndFilter()` |
| `CoursePrerequisiteRepository` | `backend/src/main/java/com/erp/academic/course/repository/CoursePrerequisiteRepository.java` | 25 | `findByCourseId()`, `findByPrerequisiteCourseId()`, `existsByCourseIdAndPrerequisiteCourseId()`, `findByCourseIdAndPrerequisiteCourseId()`, `deleteByCourseIdAndPrerequisiteCourseId()` |
| `CourseRepository` | `backend/src/main/java/com/erp/academic/course/repository/CourseRepository.java` | 35 | `findByCode()`, `existsByCode()`, `existsByCodeAndIdNot()`, `searchAndFilter()` |
| `CourseOfferingRepository` | `backend/src/main/java/com/erp/academic/course_offering/repository/CourseOfferingRepository.java` | 21 | `findAll()`, `findBySemesterId()`, `findByCourseId()`, `existsByCourseIdAndSemesterId()` |
| `CourseRegistrationRepository` | `backend/src/main/java/com/erp/academic/course_registration/repository/CourseRegistrationRepository.java` | 24 | `findByStudentId()`, `findById()`, `findByCourseOfferingId()`, `existsByStudentIdAndCourseOfferingId()`, `findByStudentIdAndCourseOfferingId()` |
| `CurriculumCourseRepository` | `backend/src/main/java/com/erp/academic/curriculum/repository/CurriculumCourseRepository.java` | 22 | `findByCurriculumId()`, `findByCurriculumIdAndCourseId()`, `existsByCurriculumIdAndCourseId()`, `deleteByCurriculumIdAndCourseId()`, `deleteByCurriculumId()` |
| `CurriculumRepository` | `backend/src/main/java/com/erp/academic/curriculum/repository/CurriculumRepository.java` | 30 | `findByProgramId()`, `findBySemesterId()`, `findByEffectiveAcademicYearId()`, `searchAndFilter()` |
| `ProgramRepository` | `backend/src/main/java/com/erp/academic/program/repository/ProgramRepository.java` | 33 | `findByCode()`, `existsByCode()`, `existsByCodeAndIdNot()`, `searchAndFilter()` |
| `RoomRepository` | `backend/src/main/java/com/erp/academic/room/repository/RoomRepository.java` | 12 | `existsByNameIgnoreCase()` |
| `SectionFacultyRepository` | `backend/src/main/java/com/erp/academic/section/repository/SectionFacultyRepository.java` | 21 | `findBySectionId()`, `findByFacultyId()`, `existsBySectionIdAndFacultyId()`, `existsBySectionIdAndFacultyIdAndSubjectId()`, `deleteBySectionId()` |
| `SectionRepository` | `backend/src/main/java/com/erp/academic/section/repository/SectionRepository.java` | 38 | `findByCourseOfferingId()`, `searchAndFilter()`, `findByIdWithPessimisticWriteLock()`, `findActiveSectionsByFacultyId()` |
| `SectionStudentRepository` | `backend/src/main/java/com/erp/academic/section/repository/SectionStudentRepository.java` | 28 | `findBySectionId()`, `findBySectionIdAndIsActiveTrue()`, `findBySectionIdAndStudentId()`, `existsBySectionIdAndStudentId()`, `existsBySectionIdAndStudentIdAndIsActiveTrue()`, `countBySectionIdAndIsActiveTrue()`, `findByStudentIdAndIsActiveTrue()`, `deleteBySectionId()` |
| `SemesterRepository` | `backend/src/main/java/com/erp/academic/semester/repository/SemesterRepository.java` | 36 | `findByAcademicYearId()`, `findByIsActive()`, `existsByAcademicYearIdAndSemesterNumber()`, `existsByAcademicYearIdAndSemesterNumberAndIdNot()`, `findByFilters()`, `findOverlapping()` |
| `SubjectRepository` | `backend/src/main/java/com/erp/academic/subject/repository/SubjectRepository.java` | 41 | `findByCode()`, `existsByCode()`, `existsByCodeAndIdNot()`, `findByCourseId()`, `findByDepartmentId()`, `searchAndFilter()` |
| `ClassScheduleRepository` | `backend/src/main/java/com/erp/academic/timetable/repository/ClassScheduleRepository.java` | 12 | `existsByRoomIdAndTimeSlotId()`, `existsByFacultyIdAndTimeSlotId()`, `existsBySectionIdAndTimeSlotId()` |
| `TimeSlotRepository` | `backend/src/main/java/com/erp/academic/timetable/repository/TimeSlotRepository.java` | 9 | CrudRepository / JpaRepository standard methods |
| `TimetableSlotRepository` | `backend/src/main/java/com/erp/academic/timetable/repository/TimetableSlotRepository.java` | 34 | `countConflicts()`, `findBySectionIdAndIsActiveTrue()`, `findByFacultyIdAndIsActiveTrue()`, `countByRoomId()`, `findByRoomId()` |

### Repository Domain: `admission` (4 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `ApplicantRepository` | `backend/src/main/java/com/erp/admission/applicant/repository/ApplicantRepository.java` | 17 | `findByEmail()`, `existsByEmail()`, `findByPhone()`, `existsByPhone()`, `findByUserId()` |
| `AdmissionApplicationRepository` | `backend/src/main/java/com/erp/admission/application/repository/AdmissionApplicationRepository.java` | 20 | `findByApplicationNumber()`, `findByApplicantId()`, `findByApplicantIdAndProgramIdAndAcademicYearId()`, `findByProgramIdAndAcademicYearId()`, `findByIdWithPessimisticLock()` |
| `ApplicantDocumentRepository` | `backend/src/main/java/com/erp/admission/document/repository/ApplicantDocumentRepository.java` | 13 | `findByApplicantId()` |
| `AdmissionInquiryRepository` | `backend/src/main/java/com/erp/admission/inquiry/repository/AdmissionInquiryRepository.java` | 13 | `findByEmailIgnoreCase()`, `findByPhone()` |

### Repository Domain: `attendance` (1 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `StudentAttendanceRecordRepository` | `backend/src/main/java/com/erp/attendance/repository/StudentAttendanceRecordRepository.java` | 25 | `findByScheduleIdAndAttendanceDate()`, `findByStudentId()`, `findByScheduleIdsAndAttendanceDate()`, `existsByStudentIdAndScheduleIdAndAttendanceDate()`, `existsByScheduleIdAndAttendanceDate()` |

### Repository Domain: `auth` (3 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `PasswordResetTokenRepository` | `backend/src/main/java/com/erp/auth/repository/PasswordResetTokenRepository.java` | 31 | `findByToken()`, `findByUser()`, `findByUserId()`, `deleteByUserId()`, `deleteAllExpiredSince()` |
| `RefreshTokenRepository` | `backend/src/main/java/com/erp/auth/repository/RefreshTokenRepository.java` | 28 | `findByToken()`, `findByTokenAndTenantId()`, `findByUser()`, `deleteByUser()`, `deleteByToken()` |
| `UserRepository` | `backend/src/main/java/com/erp/auth/repository/UserRepository.java` | 24 | `findByUsername()`, `findByUsernameIgnoreCase()`, `findByEmailIgnoreCase()`, `findByUsernameIgnoreCaseAndTenantId()`, `findByEmailIgnoreCaseAndTenantId()`, `existsByUsername()`, `existsByUsernameIgnoreCase()`, `existsByEmailIgnoreCase()`, `existsByUsernameIgnoreCaseAndTenantId()`, `existsByEmailIgnoreCaseAndTenantId()` |

### Repository Domain: `campus` (1 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `CampusRepository` | `backend/src/main/java/com/erp/campus/repository/CampusRepository.java` | 9 | CrudRepository / JpaRepository standard methods |

### Repository Domain: `core.core` (29 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `BatchRepository` | `backend/src/main/java/com/edupulse/core/domain/academic/repository/BatchRepository.java` | 18 | `findByIdAndTenantId()`, `findByDepartmentIdAndTenantId()`, `findAllByTenantId()` |
| `CourseOfferingRepository` | `backend/src/main/java/com/edupulse/core/domain/academic/repository/CourseOfferingRepository.java` | 22 | `findByIdAndTenantId()`, `findByFacultyIdAndTenantId()`, `findByBatchIdAndTenantId()`, `findByCourseIdAndTenantId()`, `findAllByTenantId()` |
| `CourseRepository` | `backend/src/main/java/com/edupulse/core/domain/academic/repository/CourseRepository.java` | 22 | `findByIdAndTenantId()`, `findByCodeAndTenantId()`, `findByDepartmentIdAndTenantId()`, `findAllByTenantId()`, `existsByCodeAndTenantId()` |
| `DepartmentRepository` | `backend/src/main/java/com/edupulse/core/domain/academic/repository/DepartmentRepository.java` | 18 | `findByIdAndTenantId()`, `findByCodeAndTenantId()`, `findAllByTenantId()` |
| `ExamQuestionRepository` | `backend/src/main/java/com/edupulse/core/domain/academic/repository/ExamQuestionRepository.java` | 16 | `findByExamIdAndTenantIdOrderByOrderIndexAsc()`, `findByIdAndTenantId()` |
| `ExamRepository` | `backend/src/main/java/com/edupulse/core/domain/academic/repository/ExamRepository.java` | 40 | `findByCourseOfferingIdAndTenantId()`, `findByTenantId()`, `findByIdAndTenantId()`, `findByStatusAndTenantId()`, `findByCourseIdAndTenantId()`, `findPublishedExamsForCourse()`, `findPublishedExamsForCourses()` |
| `ExamSubmissionRepository` | `backend/src/main/java/com/edupulse/core/domain/academic/repository/ExamSubmissionRepository.java` | 20 | `findByExamIdAndStudentIdAndTenantId()`, `findByExamIdAndTenantId()`, `findByStudentIdAndTenantId()`, `findByIdAndTenantId()` |
| `FacultyRepository` | `backend/src/main/java/com/edupulse/core/domain/academic/repository/FacultyRepository.java` | 26 | `findByIdAndTenantId()`, `findByEmployeeIdAndTenantId()`, `findByEmailAndTenantId()`, `findByDepartmentIdAndTenantId()`, `findAllByTenantId()`, `existsByEmployeeIdAndTenantId()`, `existsByEmailAndTenantId()` |
| `GradeScaleRepository` | `backend/src/main/java/com/edupulse/core/domain/academic/repository/GradeScaleRepository.java` | 23 | `findByTenantId()`, `findByTenantIdOrderByMinMarksDesc()`, `findByIdAndTenantId()`, `findByGradeAndTenantId()` |
| `StudentResultRepository` | `backend/src/main/java/com/edupulse/core/domain/academic/repository/StudentResultRepository.java` | 27 | `findByExamIdAndTenantId()`, `findByStudentIdAndTenantId()`, `findByExamIdAndStudentIdAndTenantId()`, `findByStudentEnrollmentNumberAndTenantId()`, `findByTenantId()`, `findByIdAndTenantId()` |
| `AuditLogRepository` | `backend/src/main/java/com/edupulse/core/domain/audit/repository/AuditLogRepository.java` | 16 | `findTop100ByOrderByTimestampDesc()`, `findByEntityTypeOrderByTimestampDesc()`, `findByActorUsernameOrderByTimestampDesc()` |
| `SubscriptionPlanRepository` | `backend/src/main/java/com/edupulse/core/domain/billing/repository/SubscriptionPlanRepository.java` | 15 | `findByStripePriceId()`, `findByName()` |
| `TenantSubscriptionRepository` | `backend/src/main/java/com/edupulse/core/domain/billing/repository/TenantSubscriptionRepository.java` | 19 | `findByTenantId()`, `findByRazorpaySubscriptionId()`, `findByStripeCustomerId()`, `findByStripeSubscriptionId()` |
| `CommunicationLogRepository` | `backend/src/main/java/com/edupulse/core/domain/communication/repository/CommunicationLogRepository.java` | 13 | `findByTenantIdOrderBySentAtDesc()`, `findByTenantIdAndStudentEnrollmentOrderBySentAtDesc()` |
| `FeeHeadRepository` | `backend/src/main/java/com/edupulse/core/domain/finance/repository/FeeHeadRepository.java` | 23 | `findByTenantId()`, `findByActiveTrueAndTenantId()`, `findByNameAndTenantId()`, `findByIdAndTenantId()` |
| `FeePaymentRepository` | `backend/src/main/java/com/edupulse/core/domain/finance/repository/FeePaymentRepository.java` | 21 | `findByStudentInvoiceIdAndTenantId()`, `findByTenantId()`, `findByIdAndTenantId()` |
| `FeeStructureItemRepository` | `backend/src/main/java/com/edupulse/core/domain/finance/repository/FeeStructureItemRepository.java` | 18 | `findByFeeStructureIdAndTenantId()`, `findByFeeHeadIdAndTenantId()` |
| `FeeStructureRepository` | `backend/src/main/java/com/edupulse/core/domain/finance/repository/FeeStructureRepository.java` | 21 | `findByBatchIdAndTenantId()`, `findByTenantId()`, `findByIdAndTenantId()` |
| `StudentInvoiceRepository` | `backend/src/main/java/com/edupulse/core/domain/finance/repository/StudentInvoiceRepository.java` | 37 | `findByStudentIdAndTenantId()`, `findByStudent_EnrollmentNumberAndTenantId()`, `findByFeeStructureIdAndTenantId()`, `findByInvoiceNumber()`, `findByInvoiceNumberAndTenantId()`, `findByIdAndTenantId()`, `findByTenantId()`, `findByTenantId()`, `findByTenantIdAndStatus()`, `existsByStudentIdAndFeeStructureIdAndTenantId()` |
| `LeaveRequestRepository` | `backend/src/main/java/com/edupulse/core/domain/hr/repository/LeaveRequestRepository.java` | 30 | `findByFacultyIdAndTenantId()`, `findByStatusAndTenantId()`, `findByFacultyIdAndStatusAndTenantId()`, `findByTenantId()`, `findByIdAndTenantId()`, `findByFacultyIdAndStartDateLessThanEqualAndEndDateGreaterThanEqualAndTenantId()` |
| `PayrollRecordRepository` | `backend/src/main/java/com/edupulse/core/domain/hr/repository/PayrollRecordRepository.java` | 28 | `findByFacultyIdAndTenantId()`, `findByFacultyIdAndMonthAndYearAndTenantId()`, `findByMonthAndYearAndTenantId()`, `findByTenantId()`, `findByIdAndTenantId()`, `findByStatusAndTenantId()` |
| `BookAssetRepository` | `backend/src/main/java/com/edupulse/core/domain/library/repository/BookAssetRepository.java` | 25 | `findByTenantId()`, `findByIdAndTenantId()`, `findByIsbnAndTenantId()`, `findByTitleContainingIgnoreCaseAndTenantId()`, `existsByIsbnAndTenantId()` |
| `LibraryIssueRepository` | `backend/src/main/java/com/edupulse/core/domain/library/repository/LibraryIssueRepository.java` | 30 | `findByTenantId()`, `findByIdAndTenantId()`, `findByStudentIdAndTenantId()`, `findByBookAssetIdAndTenantId()`, `findByStatusAndTenantId()`, `findByStatusNotAndTenantId()`, `findByStudentIdAndStatusAndTenantId()` |
| `AttendanceRepository` | `backend/src/main/java/com/edupulse/core/domain/operations/repository/AttendanceRepository.java` | 64 | `findByStudent_Id()`, `findByStudent_IdAndTenantId()`, `findByTimetableEntry_IdAndDate()`, `findByTimetableEntry_IdAndDateAndTenantId()`, `findByStudent_IdAndTimetableEntry_IdAndDate()` |
| `TimetableRepository` | `backend/src/main/java/com/edupulse/core/domain/operations/repository/TimetableRepository.java` | 63 | `findByCourseOffering_Batch_IdAndTenantId()`, `findByCourseOffering_Batch_Id()`, `findByBatchIdAndTenantId()`, `findByDayOfWeekAndRoomNumberAndTenantId()`, `findByDayOfWeekAndRoomNumber()` |
| `StudentRepository` | `backend/src/main/java/com/edupulse/core/domain/student/repository/StudentRepository.java` | 42 | `findByEnrollmentNumber()`, `findByEnrollmentNumberAndTenantId()`, `findByEmailAndTenantId()`, `findByEmail()`, `findByIdAndTenantId()`, `findByBatchIdAndTenantId()`, `findByBatchId()`, `existsByEnrollmentNumberAndTenantId()`, `findAllByTenantId()`, `findByEnrollmentNumberNative()`, `countByTenantIdNative()` |
| `RouteAssignmentRepository` | `backend/src/main/java/com/edupulse/core/domain/transport/repository/RouteAssignmentRepository.java` | 29 | `findByTenantId()`, `findByIdAndTenantId()`, `findByRouteIdAndTenantId()`, `findByRouteIdAndActiveTrueAndTenantId()`, `countByRouteIdAndActiveTrueAndTenantId()`, `findByStudentIdAndActiveTrueAndTenantId()`, `findByStudentIdAndTenantId()` |
| `TransportRouteRepository` | `backend/src/main/java/com/edupulse/core/domain/transport/repository/TransportRouteRepository.java` | 21 | `findByTenantId()`, `findByIdAndTenantId()`, `findByVehicleIdAndTenantId()` |
| `VehicleRepository` | `backend/src/main/java/com/edupulse/core/domain/transport/repository/VehicleRepository.java` | 23 | `findByTenantId()`, `findByIdAndTenantId()`, `findByRegistrationNumberAndTenantId()`, `existsByRegistrationNumberAndTenantId()` |

### Repository Domain: `department` (1 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `DepartmentRepository` | `backend/src/main/java/com/erp/department/repository/DepartmentRepository.java` | 15 | `existsByNameIgnoreCase()`, `existsByCodeIgnoreCase()`, `findByNameIgnoreCase()`, `findByCodeIgnoreCase()` |

### Repository Domain: `disaster_recovery` (1 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `DisasterRecoveryLogRepository` | `backend/src/main/java/com/erp/disaster_recovery/repository/DisasterRecoveryLogRepository.java` | 13 | `findByStatusOrderByTimestampDesc()` |

### Repository Domain: `enterprise` (38 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `AccountsPayableBillRepository` | `backend/src/main/java/com/erp/enterprise/accounting/repository/AccountsPayableBillRepository.java` | 7 | CrudRepository / JpaRepository standard methods |
| `DepartmentBudgetRepository` | `backend/src/main/java/com/erp/enterprise/accounting/repository/DepartmentBudgetRepository.java` | 7 | CrudRepository / JpaRepository standard methods |
| `GlAccountRepository` | `backend/src/main/java/com/erp/enterprise/accounting/repository/GlAccountRepository.java` | 7 | CrudRepository / JpaRepository standard methods |
| `GlJournalEntryRepository` | `backend/src/main/java/com/erp/enterprise/accounting/repository/GlJournalEntryRepository.java` | 7 | CrudRepository / JpaRepository standard methods |
| `ScholarshipProgramRepository` | `backend/src/main/java/com/erp/enterprise/accounting/repository/ScholarshipProgramRepository.java` | 7 | CrudRepository / JpaRepository standard methods |
| `StudentScholarshipAwardRepository` | `backend/src/main/java/com/erp/enterprise/accounting/repository/StudentScholarshipAwardRepository.java` | 7 | CrudRepository / JpaRepository standard methods |
| `AlumniDonationRepository` | `backend/src/main/java/com/erp/enterprise/alumni/repository/AlumniDonationRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `AlumniEventRepository` | `backend/src/main/java/com/erp/enterprise/alumni/repository/AlumniEventRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `AlumniProfileRepository` | `backend/src/main/java/com/erp/enterprise/alumni/repository/AlumniProfileRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `AssetMaintenanceLogRepository` | `backend/src/main/java/com/erp/enterprise/assets/repository/AssetMaintenanceLogRepository.java` | 10 | `findByAssetId()` |
| `InstitutionalAssetRepository` | `backend/src/main/java/com/erp/enterprise/assets/repository/InstitutionalAssetRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `ExamHallTicketRepository` | `backend/src/main/java/com/erp/enterprise/examops/repository/ExamHallTicketRepository.java` | 7 | CrudRepository / JpaRepository standard methods |
| `ExamInvigilatorRepository` | `backend/src/main/java/com/erp/enterprise/examops/repository/ExamInvigilatorRepository.java` | 7 | CrudRepository / JpaRepository standard methods |
| `ExamRevaluationRepository` | `backend/src/main/java/com/erp/enterprise/examops/repository/ExamRevaluationRepository.java` | 7 | CrudRepository / JpaRepository standard methods |
| `GraduationAuditRepository` | `backend/src/main/java/com/erp/enterprise/examops/repository/GraduationAuditRepository.java` | 7 | CrudRepository / JpaRepository standard methods |
| `HostelAllocationRepository` | `backend/src/main/java/com/erp/enterprise/hostel/repository/HostelAllocationRepository.java` | 10 | `findByStatus()` |
| `HostelMaintenanceRequestRepository` | `backend/src/main/java/com/erp/enterprise/hostel/repository/HostelMaintenanceRequestRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `HostelRepository` | `backend/src/main/java/com/erp/enterprise/hostel/repository/HostelRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `HostelRoomRepository` | `backend/src/main/java/com/erp/enterprise/hostel/repository/HostelRoomRepository.java` | 10 | `findByHostelId()` |
| `HostelVisitorRepository` | `backend/src/main/java/com/erp/enterprise/hostel/repository/HostelVisitorRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `ExamQuestionRepository` | `backend/src/main/java/com/erp/enterprise/ops/repository/ExamQuestionRepository.java` | 10 | `findByCourseCodeIgnoreCase()` |
| `FeeInstallmentPlanRepository` | `backend/src/main/java/com/erp/enterprise/ops/repository/FeeInstallmentPlanRepository.java` | 10 | `findByStudentFeeIdOrderByInstallmentNumberAsc()` |
| `HrAppraisalRepository` | `backend/src/main/java/com/erp/enterprise/ops/repository/HrAppraisalRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `HrJobOpeningRepository` | `backend/src/main/java/com/erp/enterprise/ops/repository/HrJobOpeningRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `OrgGovernanceBodyRepository` | `backend/src/main/java/com/erp/enterprise/ops/repository/OrgGovernanceBodyRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `StudentHealthRecordRepository` | `backend/src/main/java/com/erp/enterprise/ops/repository/StudentHealthRecordRepository.java` | 10 | `findByStudentId()` |
| `StudentHoldRepository` | `backend/src/main/java/com/erp/enterprise/ops/repository/StudentHoldRepository.java` | 10 | `findByStudentIdAndIsActiveTrue()` |
| `PlacementApplicationRepository` | `backend/src/main/java/com/erp/enterprise/placement/repository/PlacementApplicationRepository.java` | 10 | `findByJobId()` |
| `PlacementCompanyRepository` | `backend/src/main/java/com/erp/enterprise/placement/repository/PlacementCompanyRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `PlacementJobRepository` | `backend/src/main/java/com/erp/enterprise/placement/repository/PlacementJobRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `InventoryItemRepository` | `backend/src/main/java/com/erp/enterprise/procurement/repository/InventoryItemRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `PurchaseOrderRepository` | `backend/src/main/java/com/erp/enterprise/procurement/repository/PurchaseOrderRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `VendorRepository` | `backend/src/main/java/com/erp/enterprise/procurement/repository/VendorRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `ResearchOutputRepository` | `backend/src/main/java/com/erp/enterprise/research/repository/ResearchOutputRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `ResearchProjectRepository` | `backend/src/main/java/com/erp/enterprise/research/repository/ResearchProjectRepository.java` | 6 | CrudRepository / JpaRepository standard methods |
| `ApiAccessKeyRepository` | `backend/src/main/java/com/erp/enterprise/securityops/repository/ApiAccessKeyRepository.java` | 7 | CrudRepository / JpaRepository standard methods |
| `DelegatedAccessGrantRepository` | `backend/src/main/java/com/erp/enterprise/securityops/repository/DelegatedAccessGrantRepository.java` | 7 | CrudRepository / JpaRepository standard methods |
| `UserLoginActivityRepository` | `backend/src/main/java/com/erp/enterprise/securityops/repository/UserLoginActivityRepository.java` | 7 | CrudRepository / JpaRepository standard methods |

### Repository Domain: `faculty` (1 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `FacultyRepository` | `backend/src/main/java/com/erp/faculty/repository/FacultyRepository.java` | 18 | `findByOfficialEmailIgnoreCase()`, `existsByOfficialEmailIgnoreCase()`, `findByUserId()`, `existsByUserId()`, `findByDepartmentId()`, `findByDepartmentIdIsNull()` |

### Repository Domain: `finance` (7 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `FeeHeadRepository` | `backend/src/main/java/com/erp/finance/fee_structure/repository/FeeHeadRepository.java` | 9 | `findByCode()` |
| `FeeStructureComponentRepository` | `backend/src/main/java/com/erp/finance/fee_structure/repository/FeeStructureComponentRepository.java` | 7 | CrudRepository / JpaRepository standard methods |
| `FeeStructureRepository` | `backend/src/main/java/com/erp/finance/fee_structure/repository/FeeStructureRepository.java` | 23 | `findByCode()`, `findByProgramIdAndAcademicYearIdAndActiveTrue()`, `findAllWithComponents()`, `findByIdWithComponents()` |
| `ReceiptRepository` | `backend/src/main/java/com/erp/finance/invoice/repository/ReceiptRepository.java` | 11 | `findByReceiptNumber()`, `findByPaymentId()` |
| `PaymentRepository` | `backend/src/main/java/com/erp/finance/payment/repository/PaymentRepository.java` | 29 | `findByStudentId()`, `findByStudentFeeId()`, `findByReferenceNumber()`, `findByIdempotencyKey()`, `sumAmountByStatusAndTenant()`, `sumAmountByStatus()`, `sumAmountByStatusAndTenant()` |
| `StudentFeeComponentRepository` | `backend/src/main/java/com/erp/finance/student_fee/repository/StudentFeeComponentRepository.java` | 7 | CrudRepository / JpaRepository standard methods |
| `StudentFeeRepository` | `backend/src/main/java/com/erp/finance/student_fee/repository/StudentFeeRepository.java` | 52 | `findByStudentId()`, `findByStudentIdAndAcademicYearId()`, `findByIdForUpdate()`, `sumGrossAmountByTenant()`, `sumGrossAmount()`, `sumGrossAmountByTenant()`, `sumOutstandingAmountByTenant()`, `sumOutstandingAmount()`, `sumOutstandingAmountByTenant()`, `findAllWithComponents()`, `findByStudentIdWithComponents()`, `findByIdWithComponents()` |

### Repository Domain: `guardian` (1 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `GuardianRepository` | `backend/src/main/java/com/erp/guardian/repository/GuardianRepository.java` | 16 | `findByStudentId()`, `findByUserId()`, `findByPhone()`, `findByEmail()`, `findByStudentIdAndIsEmergencyContactTrue()` |

### Repository Domain: `institution` (1 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `InstitutionRepository` | `backend/src/main/java/com/erp/institution/repository/InstitutionRepository.java` | 9 | CrudRepository / JpaRepository standard methods |

### Repository Domain: `multitenancy` (2 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `TenantBrandingRepository` | `backend/src/main/java/com/erp/multitenancy/repository/TenantBrandingRepository.java` | 20 | `findByCustomSubdomainIgnoreCase()`, `findByTenant_TenantId()`, `findByTenant_TenantIdIgnoreCase()` |
| `TenantRegistryRepository` | `backend/src/main/java/com/erp/multitenancy/repository/TenantRegistryRepository.java` | 35 | `findByTenantId()`, `findBySubdomainIgnoreCase()`, `existsBySubdomainIgnoreCase()`, `findByInstitutionNameIgnoreCase()`, `findByAdminEmailIgnoreCase()`, `existsByInstitutionNameIgnoreCase()`, `existsByAdminEmailIgnoreCase()`, `findByStripeCustomerId()`, `findByStripeSubscriptionId()`, `findByRazorpayCustomerId()`, `findByRazorpaySubscriptionId()`, `findByAccountStatus()` |

### Repository Domain: `notification` (1 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `NotificationRepository` | `backend/src/main/java/com/erp/notification/repository/NotificationRepository.java` | 33 | `findByUserIdOrderByCreatedAtDesc()`, `countByUserIdAndReadFalse()`, `markAllAsReadForUserAndTenant()`, `markAllAsReadForUser()`, `findFirstByUserIdAndTitleIgnoreCaseAndMessageIgnoreCaseAndCreatedAtAfter()` |

### Repository Domain: `student` (5 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `StudentDocumentRepository` | `backend/src/main/java/com/erp/student/repository/StudentDocumentRepository.java` | 16 | `findByStudentId()`, `findByStudentIdAndDocumentType()`, `existsByStudentIdAndDocumentType()` |
| `StudentEnrollmentRepository` | `backend/src/main/java/com/erp/student/repository/StudentEnrollmentRepository.java` | 14 | `findByEnrollmentNumber()`, `findByStudentId()` |
| `StudentPhotoRepository` | `backend/src/main/java/com/erp/student/repository/StudentPhotoRepository.java` | 17 | `findByStudentId()`, `existsByStudentId()`, `deleteByStudentId()` |
| `StudentRepository` | `backend/src/main/java/com/erp/student/repository/StudentRepository.java` | 58 | `findByRollNumber()`, `findByEnrollmentNumber()`, `findByEmail()`, `findByUserId()`, `existsByRollNumber()`, `existsByEnrollmentNumber()`, `existsByEmail()`, `existsByUserId()`, `findByStatus()`, `findByDepartmentIgnoreCase()`, `searchStudents()`, `countByTenantIdNative()` |
| `StudentStatusHistoryRepository` | `backend/src/main/java/com/erp/student/repository/StudentStatusHistoryRepository.java` | 12 | `findByStudentIdOrderByChangedAtDesc()` |

### Repository Domain: `subscription` (2 repository interface(s))

| Repository | Source File | Lines | Custom Query Methods |
| :--- | :--- | ---: | :--- |
| `SubscriptionPlanRepository` | `backend/src/main/java/com/erp/subscription/repository/SubscriptionPlanRepository.java` | 12 | `findByNameIgnoreCase()` |
| `TenantSubscriptionRepository` | `backend/src/main/java/com/erp/subscription/repository/TenantSubscriptionRepository.java` | 15 | `findFirstByTenantIdAndIsActiveTrueOrderByCreatedAtDesc()`, `findByTenantId()`, `existsByTenantIdAndIsActiveTrue()` |

---

## 18. Backend DTO & Contract Layer

All **178 Request/Response DTO contracts** grouped by domain:

### DTO Domain: `academic` (45 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `AcademicYearCreateRequest` | `backend/src/main/java/com/erp/academic/academic_year/dto/AcademicYearCreateRequest.java` | 9 |
| `AcademicYearResponse` | `backend/src/main/java/com/erp/academic/academic_year/dto/AcademicYearResponse.java` | 10 |
| `AcademicYearUpdateRequest` | `backend/src/main/java/com/erp/academic/academic_year/dto/AcademicYearUpdateRequest.java` | 9 |
| `BatchCreateRequest` | `backend/src/main/java/com/erp/academic/batch/dto/BatchCreateRequest.java` | 37 |
| `BatchResponse` | `backend/src/main/java/com/erp/academic/batch/dto/BatchResponse.java` | 99 |
| `BatchUpdateRequest` | `backend/src/main/java/com/erp/academic/batch/dto/BatchUpdateRequest.java` | 27 |
| `ClassroomTokenResponse` | `backend/src/main/java/com/erp/academic/classroom/dto/ClassroomTokenResponse.java` | 20 |
| `CreateClassroomRequest` | `backend/src/main/java/com/erp/academic/classroom/dto/CreateClassroomRequest.java` | 25 |
| `VirtualClassroomDto` | `backend/src/main/java/com/erp/academic/classroom/dto/VirtualClassroomDto.java` | 31 |
| `CourseCreateRequest` | `backend/src/main/java/com/erp/academic/course/dto/CourseCreateRequest.java` | 36 |
| `CoursePrerequisiteResponse` | `backend/src/main/java/com/erp/academic/course/dto/CoursePrerequisiteResponse.java` | 20 |
| `CourseResponse` | `backend/src/main/java/com/erp/academic/course/dto/CourseResponse.java` | 99 |
| `CourseUpdateRequest` | `backend/src/main/java/com/erp/academic/course/dto/CourseUpdateRequest.java` | 25 |
| `CourseOfferingResponse` | `backend/src/main/java/com/erp/academic/course_offering/dto/CourseOfferingResponse.java` | 46 |
| `CourseRegistrationResponse` | `backend/src/main/java/com/erp/academic/course_registration/dto/CourseRegistrationResponse.java` | 104 |
| `StudentCourseRegistrationRequest` | `backend/src/main/java/com/erp/academic/course_registration/dto/StudentCourseRegistrationRequest.java` | 20 |
| `AddDropRequest` | `backend/src/main/java/com/erp/academic/course_registration/entity/AddDropRequest.java` | 39 |
| `CurriculumCourseAssignRequest` | `backend/src/main/java/com/erp/academic/curriculum/dto/CurriculumCourseAssignRequest.java` | 23 |
| `CurriculumCourseResponse` | `backend/src/main/java/com/erp/academic/curriculum/dto/CurriculumCourseResponse.java` | 23 |
| `CurriculumCreateRequest` | `backend/src/main/java/com/erp/academic/curriculum/dto/CurriculumCreateRequest.java` | 30 |
| `CurriculumResponse` | `backend/src/main/java/com/erp/academic/curriculum/dto/CurriculumResponse.java` | 29 |
| `CurriculumUpdateRequest` | `backend/src/main/java/com/erp/academic/curriculum/dto/CurriculumUpdateRequest.java` | 19 |
| `OfferingTreeDto` | `backend/src/main/java/com/erp/academic/facade/dto/OfferingTreeDto.java` | 18 |
| `SectionDto` | `backend/src/main/java/com/erp/academic/facade/dto/SectionDto.java` | 14 |
| `NotionBlockDto` | `backend/src/main/java/com/erp/academic/notion/dto/NotionBlockDto.java` | 23 |
| `NotionPageDto` | `backend/src/main/java/com/erp/academic/notion/dto/NotionPageDto.java` | 26 |
| `ProgramCreateRequest` | `backend/src/main/java/com/erp/academic/program/dto/ProgramCreateRequest.java` | 34 |
| `ProgramResponse` | `backend/src/main/java/com/erp/academic/program/dto/ProgramResponse.java` | 90 |
| `ProgramUpdateRequest` | `backend/src/main/java/com/erp/academic/program/dto/ProgramUpdateRequest.java` | 24 |
| `RoomCreateRequest` | `backend/src/main/java/com/erp/academic/room/dto/RoomCreateRequest.java` | 27 |
| `RoomResponse` | `backend/src/main/java/com/erp/academic/room/dto/RoomResponse.java` | 18 |
| `RoomUpdateRequest` | `backend/src/main/java/com/erp/academic/room/dto/RoomUpdateRequest.java` | 27 |
| `SectionCreateRequest` | `backend/src/main/java/com/erp/academic/section/dto/SectionCreateRequest.java` | 28 |
| `SectionFacultyAssignRequest` | `backend/src/main/java/com/erp/academic/section/dto/SectionFacultyAssignRequest.java` | 23 |
| `SectionFacultyResponse` | `backend/src/main/java/com/erp/academic/section/dto/SectionFacultyResponse.java` | 22 |
| `SectionResponse` | `backend/src/main/java/com/erp/academic/section/dto/SectionResponse.java` | 24 |
| `SectionStudentAssignRequest` | `backend/src/main/java/com/erp/academic/section/dto/SectionStudentAssignRequest.java` | 19 |
| `SectionStudentResponse` | `backend/src/main/java/com/erp/academic/section/dto/SectionStudentResponse.java` | 22 |
| `SectionUpdateRequest` | `backend/src/main/java/com/erp/academic/section/dto/SectionUpdateRequest.java` | 21 |
| `SemesterCreateRequest` | `backend/src/main/java/com/erp/academic/semester/dto/SemesterCreateRequest.java` | 39 |
| `SemesterResponse` | `backend/src/main/java/com/erp/academic/semester/dto/SemesterResponse.java` | 92 |
| `SemesterUpdateRequest` | `backend/src/main/java/com/erp/academic/semester/dto/SemesterUpdateRequest.java` | 32 |
| `SubjectCreateRequest` | `backend/src/main/java/com/erp/academic/subject/dto/SubjectCreateRequest.java` | 39 |
| `SubjectResponse` | `backend/src/main/java/com/erp/academic/subject/dto/SubjectResponse.java` | 28 |
| `SubjectUpdateRequest` | `backend/src/main/java/com/erp/academic/subject/dto/SubjectUpdateRequest.java` | 26 |

### DTO Domain: `admission` (3 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `ApplicantDto` | `backend/src/main/java/com/erp/admission/applicant/dto/ApplicantDto.java` | 25 |
| `AdmissionApplicationDto` | `backend/src/main/java/com/erp/admission/application/dto/AdmissionApplicationDto.java` | 25 |
| `DocumentUploadRequest` | `backend/src/main/java/com/erp/admission/document/dto/DocumentUploadRequest.java` | 16 |

### DTO Domain: `attendance` (7 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `AttendanceRecordEntry` | `backend/src/main/java/com/erp/attendance/dto/AttendanceRecordEntry.java` | 16 |
| `AttendanceRecordRequest` | `backend/src/main/java/com/erp/attendance/dto/AttendanceRecordRequest.java` | 29 |
| `AttendanceResponse` | `backend/src/main/java/com/erp/attendance/dto/AttendanceResponse.java` | 29 |
| `BulkAttendanceRequest` | `backend/src/main/java/com/erp/attendance/dto/BulkAttendanceRequest.java` | 22 |
| `SectionAttendanceResponse` | `backend/src/main/java/com/erp/attendance/dto/SectionAttendanceResponse.java` | 21 |
| `StudentAttendanceResponse` | `backend/src/main/java/com/erp/attendance/dto/StudentAttendanceResponse.java` | 20 |
| `LeaveRequest` | `backend/src/main/java/com/erp/attendance/leave/entity/LeaveRequest.java` | 37 |

### DTO Domain: `auth` (7 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `AuthResponse` | `backend/src/main/java/com/erp/auth/dto/AuthResponse.java` | 21 |
| `ChangePasswordRequest` | `backend/src/main/java/com/erp/auth/dto/ChangePasswordRequest.java` | 21 |
| `ForgotPasswordRequestDTO` | `backend/src/main/java/com/erp/auth/dto/ForgotPasswordRequestDTO.java` | 22 |
| `LoginRequest` | `backend/src/main/java/com/erp/auth/dto/LoginRequest.java` | 23 |
| `RefreshTokenRequest` | `backend/src/main/java/com/erp/auth/dto/RefreshTokenRequest.java` | 9 |
| `ResetPasswordRequestDTO` | `backend/src/main/java/com/erp/auth/dto/ResetPasswordRequestDTO.java` | 22 |
| `SessionResponse` | `backend/src/main/java/com/erp/auth/dto/SessionResponse.java` | 15 |

### DTO Domain: `campus` (3 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `CampusCreateRequest` | `backend/src/main/java/com/erp/campus/dto/CampusCreateRequest.java` | 8 |
| `CampusResponse` | `backend/src/main/java/com/erp/campus/dto/CampusResponse.java` | 9 |
| `CampusUpdateRequest` | `backend/src/main/java/com/erp/campus/dto/CampusUpdateRequest.java` | 8 |

### DTO Domain: `common` (3 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `ApiErrorResponse` | `backend/src/main/java/com/erp/common/exception/ApiErrorResponse.java` | 25 |
| `ApiResponse` | `backend/src/main/java/com/erp/common/response/ApiResponse.java` | 65 |
| `PageResponse` | `backend/src/main/java/com/erp/common/response/PageResponse.java` | 72 |

### DTO Domain: `core.core` (68 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `CourseOfferingRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/CourseOfferingRequestDTO.java` | 28 |
| `CourseOfferingResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/CourseOfferingResponseDTO.java` | 29 |
| `CourseRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/CourseRequestDTO.java` | 30 |
| `CourseResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/CourseResponseDTO.java` | 25 |
| `ExamAnswerDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/ExamAnswerDTO.java` | 16 |
| `ExamDefinitionDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/ExamDefinitionDTO.java` | 54 |
| `ExamQuestionDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/ExamQuestionDTO.java` | 35 |
| `ExamRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/ExamRequestDTO.java` | 30 |
| `ExamResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/ExamResponseDTO.java` | 58 |
| `ExamStartRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/ExamStartRequestDTO.java` | 25 |
| `ExamStartResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/ExamStartResponseDTO.java` | 25 |
| `ExamSubmissionRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/ExamSubmissionRequestDTO.java` | 18 |
| `ExamSubmissionResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/ExamSubmissionResponseDTO.java` | 27 |
| `FacultyRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/FacultyRequestDTO.java` | 36 |
| `FacultyResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/FacultyResponseDTO.java` | 27 |
| `GradeScaleDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/GradeScaleDTO.java` | 31 |
| `GradeScaleResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/GradeScaleResponseDTO.java` | 21 |
| `ResultRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/ResultRequestDTO.java` | 24 |
| `ResultResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/ResultResponseDTO.java` | 29 |
| `StudentTranscriptDTO` | `backend/src/main/java/com/edupulse/core/domain/academic/dto/StudentTranscriptDTO.java` | 29 |
| `AbsenceAlertRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/communication/dto/AbsenceAlertRequestDTO.java` | 23 |
| `CommunicationResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/communication/dto/CommunicationResponseDTO.java` | 31 |
| `FeeNoticeRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/communication/dto/FeeNoticeRequestDTO.java` | 24 |
| `HallTicketDispatchRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/communication/dto/HallTicketDispatchRequestDTO.java` | 20 |
| `NaacMetricsDTO` | `backend/src/main/java/com/edupulse/core/domain/compliance/dto/NaacMetricsDTO.java` | 57 |
| `NirfSummaryDTO` | `backend/src/main/java/com/edupulse/core/domain/compliance/dto/NirfSummaryDTO.java` | 36 |
| `BatchInvoiceRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/finance/dto/BatchInvoiceRequestDTO.java` | 27 |
| `BrandedDocumentDTO` | `backend/src/main/java/com/edupulse/core/domain/finance/dto/BrandedDocumentDTO.java` | 33 |
| `FeeHeadRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/finance/dto/FeeHeadRequestDTO.java` | 22 |
| `FeeHeadResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/finance/dto/FeeHeadResponseDTO.java` | 21 |
| `FeeStructureItemRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/finance/dto/FeeStructureItemRequestDTO.java` | 24 |
| `FeeStructureItemResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/finance/dto/FeeStructureItemResponseDTO.java` | 20 |
| `FeeStructureRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/finance/dto/FeeStructureRequestDTO.java` | 32 |
| `FeeStructureResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/finance/dto/FeeStructureResponseDTO.java` | 25 |
| `PaymentRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/finance/dto/PaymentRequestDTO.java` | 32 |
| `PaymentResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/finance/dto/PaymentResponseDTO.java` | 32 |
| `StudentInvoiceResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/finance/dto/StudentInvoiceResponseDTO.java` | 38 |
| `StudentLedgerResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/finance/dto/StudentLedgerResponseDTO.java` | 27 |
| `LeaveRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/hr/dto/LeaveRequestDTO.java` | 28 |
| `LeaveResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/hr/dto/LeaveResponseDTO.java` | 32 |
| `LeaveReviewDTO` | `backend/src/main/java/com/edupulse/core/domain/hr/dto/LeaveReviewDTO.java` | 21 |
| `MonthlyPayrollRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/hr/dto/MonthlyPayrollRequestDTO.java` | 28 |
| `PayrollResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/hr/dto/PayrollResponseDTO.java` | 31 |
| `LeaveRequest` | `backend/src/main/java/com/edupulse/core/domain/hr/LeaveRequest.java` | 68 |
| `BookRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/library/dto/BookRequestDTO.java` | 32 |
| `BookResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/library/dto/BookResponseDTO.java` | 23 |
| `IssueRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/library/dto/IssueRequestDTO.java` | 23 |
| `IssueResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/library/dto/IssueResponseDTO.java` | 31 |
| `FeeInvoiceImportRowDTO` | `backend/src/main/java/com/edupulse/core/domain/migration/dto/FeeInvoiceImportRowDTO.java` | 27 |
| `ImportExecutionResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/migration/dto/ImportExecutionResponseDTO.java` | 24 |
| `ImportValidationResultDTO` | `backend/src/main/java/com/edupulse/core/domain/migration/dto/ImportValidationResultDTO.java` | 25 |
| `StudentImportRowDTO` | `backend/src/main/java/com/edupulse/core/domain/migration/dto/StudentImportRowDTO.java` | 26 |
| `AttendanceRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/operations/dto/AttendanceRequestDTO.java` | 32 |
| `AttendanceResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/operations/dto/AttendanceResponseDTO.java` | 27 |
| `TimetableRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/operations/dto/TimetableRequestDTO.java` | 35 |
| `TimetableResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/operations/dto/TimetableResponseDTO.java` | 32 |
| `FeeCheckoutResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/portal/dto/FeeCheckoutResponseDTO.java` | 29 |
| `PortalDashboardDTO` | `backend/src/main/java/com/edupulse/core/domain/portal/dto/PortalDashboardDTO.java` | 40 |
| `StudentRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/student/dto/StudentRequestDTO.java` | 43 |
| `StudentResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/student/dto/StudentResponseDTO.java` | 39 |
| `AssignmentRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/transport/dto/AssignmentRequestDTO.java` | 25 |
| `AssignmentResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/transport/dto/AssignmentResponseDTO.java` | 28 |
| `RouteRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/transport/dto/RouteRequestDTO.java` | 34 |
| `RouteResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/transport/dto/RouteResponseDTO.java` | 29 |
| `VehicleRequestDTO` | `backend/src/main/java/com/edupulse/core/domain/transport/dto/VehicleRequestDTO.java` | 29 |
| `VehicleResponseDTO` | `backend/src/main/java/com/edupulse/core/domain/transport/dto/VehicleResponseDTO.java` | 21 |
| `CourseVerificationItemDTO` | `backend/src/main/java/com/edupulse/core/domain/verification/dto/CourseVerificationItemDTO.java` | 23 |
| `VerifiedCredentialDTO` | `backend/src/main/java/com/edupulse/core/domain/verification/dto/VerifiedCredentialDTO.java` | 37 |

### DTO Domain: `department` (3 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `DepartmentCreateRequest` | `backend/src/main/java/com/erp/department/dto/DepartmentCreateRequest.java` | 8 |
| `DepartmentResponse` | `backend/src/main/java/com/erp/department/dto/DepartmentResponse.java` | 9 |
| `DepartmentUpdateRequest` | `backend/src/main/java/com/erp/department/dto/DepartmentUpdateRequest.java` | 8 |

### DTO Domain: `enterprise` (1 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `HostelMaintenanceRequest` | `backend/src/main/java/com/erp/enterprise/hostel/entity/HostelMaintenanceRequest.java` | 42 |

### DTO Domain: `faculty` (1 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `FacultyProfileResponse` | `backend/src/main/java/com/erp/faculty/dto/FacultyProfileResponse.java` | 12 |

### DTO Domain: `finance` (13 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `FeeAssignRequestDto` | `backend/src/main/java/com/erp/finance/dto/FeeAssignRequestDto.java` | 19 |
| `FeeOrderRequest` | `backend/src/main/java/com/erp/finance/dto/FeeOrderRequest.java` | 19 |
| `FeeOrderResponse` | `backend/src/main/java/com/erp/finance/dto/FeeOrderResponse.java` | 24 |
| `FeePaymentVerificationRequest` | `backend/src/main/java/com/erp/finance/dto/FeePaymentVerificationRequest.java` | 18 |
| `FeeStructureComponentResponseDto` | `backend/src/main/java/com/erp/finance/dto/FeeStructureComponentResponseDto.java` | 46 |
| `FeeStructureResponseDto` | `backend/src/main/java/com/erp/finance/dto/FeeStructureResponseDto.java` | 62 |
| `FinanceSummaryResponseDto` | `backend/src/main/java/com/erp/finance/dto/FinanceSummaryResponseDto.java` | 26 |
| `PaymentRequestDto` | `backend/src/main/java/com/erp/finance/dto/PaymentRequestDto.java` | 48 |
| `PaymentResponseDto` | `backend/src/main/java/com/erp/finance/dto/PaymentResponseDto.java` | 70 |
| `ReceiptResponseDto` | `backend/src/main/java/com/erp/finance/dto/ReceiptResponseDto.java` | 71 |
| `StudentFeeComponentResponseDto` | `backend/src/main/java/com/erp/finance/dto/StudentFeeComponentResponseDto.java` | 58 |
| `StudentFeeResponseDto` | `backend/src/main/java/com/erp/finance/dto/StudentFeeResponseDto.java` | 98 |
| `StudentInvoiceLedgerDto` | `backend/src/main/java/com/erp/finance/dto/StudentInvoiceLedgerDto.java` | 36 |

### DTO Domain: `guardian` (2 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `GuardianRequestDto` | `backend/src/main/java/com/erp/guardian/dto/GuardianRequestDto.java` | 129 |
| `GuardianResponseDto` | `backend/src/main/java/com/erp/guardian/dto/GuardianResponseDto.java` | 168 |

### DTO Domain: `institution` (3 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `InstitutionCreateRequest` | `backend/src/main/java/com/erp/institution/dto/InstitutionCreateRequest.java` | 7 |
| `InstitutionResponse` | `backend/src/main/java/com/erp/institution/dto/InstitutionResponse.java` | 8 |
| `InstitutionUpdateRequest` | `backend/src/main/java/com/erp/institution/dto/InstitutionUpdateRequest.java` | 7 |

### DTO Domain: `multitenancy` (7 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `MigrateTenantRequestDTO` | `backend/src/main/java/com/erp/multitenancy/dto/MigrateTenantRequestDTO.java` | 10 |
| `ProvisionInstitutionRequestDTO` | `backend/src/main/java/com/erp/multitenancy/dto/ProvisionInstitutionRequestDTO.java` | 26 |
| `TenantBrandingDTO` | `backend/src/main/java/com/erp/multitenancy/dto/TenantBrandingDTO.java` | 17 |
| `TenantMigrationResultDTO` | `backend/src/main/java/com/erp/multitenancy/dto/TenantMigrationResultDTO.java` | 34 |
| `TenantRegistrationRequest` | `backend/src/main/java/com/erp/multitenancy/dto/TenantRegistrationRequest.java` | 69 |
| `TenantRegistrationResponse` | `backend/src/main/java/com/erp/multitenancy/dto/TenantRegistrationResponse.java` | 80 |
| `UpdateTenantStatusDTO` | `backend/src/main/java/com/erp/multitenancy/dto/UpdateTenantStatusDTO.java` | 10 |

### DTO Domain: `notification` (2 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `CreateNotificationRequest` | `backend/src/main/java/com/erp/notification/dto/CreateNotificationRequest.java` | 13 |
| `NotificationResponseDto` | `backend/src/main/java/com/erp/notification/dto/NotificationResponseDto.java` | 111 |

### DTO Domain: `student` (8 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `StudentCreateRequest` | `backend/src/main/java/com/erp/student/dto/StudentCreateRequest.java` | 17 |
| `StudentDocumentResponseDto` | `backend/src/main/java/com/erp/student/dto/StudentDocumentResponseDto.java` | 125 |
| `StudentIdCardDto` | `backend/src/main/java/com/erp/student/dto/StudentIdCardDto.java` | 24 |
| `StudentRequestDto` | `backend/src/main/java/com/erp/student/dto/StudentRequestDto.java` | 327 |
| `StudentResponse` | `backend/src/main/java/com/erp/student/dto/StudentResponse.java` | 11 |
| `StudentResponseDto` | `backend/src/main/java/com/erp/student/dto/StudentResponseDto.java` | 271 |
| `StudentStatusUpdateDto` | `backend/src/main/java/com/erp/student/dto/StudentStatusUpdateDto.java` | 69 |
| `StudentTranscriptDto` | `backend/src/main/java/com/erp/student/dto/StudentTranscriptDto.java` | 29 |

### DTO Domain: `subscription` (2 DTO(s))

| DTO Class | Source File | Lines |
| :--- | :--- | ---: |
| `CheckoutSessionRequest` | `backend/src/main/java/com/erp/subscription/dto/CheckoutSessionRequest.java` | 13 |
| `CheckoutSessionResponse` | `backend/src/main/java/com/erp/subscription/dto/CheckoutSessionResponse.java` | 8 |

---

## 19. Frontend Route Map (`frontend/src/App.tsx`)

All **115 declared React Router routes** in `frontend/src/App.tsx`:

1. `/login`
2. `/sign-in`
3. `/start-trial`
4. `/platform`
5. `/pricing`
6. `/security`
7. `/contact`
8. `/desktop`
9. `/privacy-policy`
10. `/terms-of-service`
11. `/refund-policy`
12. `/forgot-password`
13. `/reset-password`
14. `/register`
15. `/register-success`
16. `/onboard`
17. `/verify`
18. `/verify/:token`
19. `/subscription-lockout`
20. `/payment-success`
21. `/payment-cancelled`
22. `/admissions`
23. `/admissions/enroll`
24. `/academic/courses`
25. `/academic/course-manager`
26. `/academic/exams`
27. `/academic/transcripts`
28. `/academic/classroom`
29. `/academic/materials`
30. `/operations/timetable`
31. `/operations/attendance`
32. `/operations/library`
33. `/operations/transport`
34. `/finance/fees`
35. `/finance/ledger`
36. `/finance/tuition-collection`
37. `/hr/leaves`
38. `/hr/payroll`
39. `/billing`
40. `/billing/success`
41. `/billing/cancel`
42. `/403`
43. `/dashboard`
44. `profile`
45. `students`
46. `students/:id`
47. `departments`
48. `attendance`
49. `operations/timetable`
50. `operations/attendance`
51. `operations/library`
52. `operations/transport`
53. `finance`
54. `finance/fees`
55. `finance/structures`
56. `finance/ledger`
57. `fees/ledger`
58. `hr/leaves`
59. `hr/payroll`
60. `enterprise/hostels`
61. `enterprise/procurement`
62. `enterprise/assets`
63. `enterprise/research`
64. `enterprise/placements`
65. `enterprise/alumni`
66. `enterprise/governance`
67. `enterprise/accounting`
68. `enterprise/exam-ops`
69. `enterprise/security-ops`
70. `institutions`
71. `institution-profile`
72. `migration`
73. `data-migration`
74. `compliance`
75. `audit-logs`
76. `campuses`
77. `admissions`
78. `admissions/enroll`
79. `enroll`
80. `attendance/oversight`
81. `academics`
82. `academic/courses`
83. `academic/exams`
84. `academic/transcripts`
85. `transcripts`
86. `academic/classroom`
87. `classroom`
88. `academic/materials`
89. `materials`
90. `tuition-collection`
91. `tuition-ledger`
92. `finance/tuition`
93. `finance/tuition-collection`
94. `sections`
95. `guardians`
96. `admin/users`
97. `billing`
98. `billing/settings`
99. `super-admin`
100. `saas-admin`
101. `/billing/settings`
102. `/portal`
103. `exams`
104. `schedule`
105. `classroom`
106. `materials`
107. `academics`
108. `fees`
109. `fee-ledger`
110. `placements`
111. `/super-admin`
112. `/saas-admin`
113. `/`
114. `/www`
115. `*`


---

## 20. Complete SQL Table & Column Reference (Flyway V1–V30)

Column-level breakdown extracted directly from every `CREATE TABLE` statement in `backend/src/main/resources/db/migration/*.sql`:

### Table `academic_year` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `end_date` | `date, is_active boolean, start_date date, created_at timestamp(6) with time zone, id bigint generated by default as identity, updated_at timestamp(6) with time zone, name varchar(255), primary key (id)` |

### Table `add_drop_request` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `course_offering_id` | `bigint not null, created_at timestamp(6) with time zone, id bigint generated by default as identity, processed_by bigint, student_id bigint not null, reason varchar(255), request_type varchar(255) not null, status varchar(255) not null, primary key (id)` |

### Table `admission_application` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `merit_score` | `float(53), academic_year_id bigint not null, applicant_id bigint not null, created_at timestamp(6) with time zone, id bigint generated by default as identity, program_id bigint not null, submitted_at timestamp(6) with time zone, updated_at timestamp(6) with time zone, application_number varchar(255) not null unique, reviewer_remarks TEXT, status varchar(255) not null check (status in ('DRAFT','SUBMITTED','UNDER_REVIEW','DOCUMENT_VERIFICATION_PENDING','WAITLISTED','ADMITTED','REJECTED','ENROLLED')), primary key (id)` |

### Table `admission_inquiry` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `created_at` | `timestamp(6) with time zone, id bigint generated by default as identity, email varchar(255) not null, notes varchar(255), phone varchar(255) not null, program_of_interest varchar(255), prospect_name varchar(255) not null, status varchar(255) not null, primary key (id)` |

### Table `applicant` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `date_of_birth` | `date not null, created_at timestamp(6) with time zone, id bigint generated by default as identity, updated_at timestamp(6) with time zone, address TEXT, email varchar(255) not null unique, first_name varchar(255) not null, gender varchar(255), last_name varchar(255) not null, phone varchar(255) not null unique, primary key (id)` |

### Table `applicant_document` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `applicant_id` | `bigint not null, id bigint generated by default as identity, uploaded_at timestamp(6) with time zone, verified_at timestamp(6) with time zone, document_type varchar(255) not null, file_url varchar(255) not null, remarks TEXT, verification_status varchar(255) not null, primary key (id)` |

### Table `attendance_alert` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `course_offering_id` | `bigint not null, created_at timestamp(6) with time zone, id bigint generated by default as identity, student_id bigint not null, alert_type varchar(255) not null, message varchar(255), status varchar(255) not null, primary key (id)` |

### Table `attendance_correction` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `approved_by` | `bigint, attendance_record_id bigint not null, id bigint generated by default as identity, requested_at timestamp(6) with time zone, requested_by bigint not null, new_status varchar(255) not null, old_status varchar(255) not null, reason varchar(255) not null, status varchar(255) not null, primary key (id)` |

### Table `batch` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `admission_year` | `integer, graduation_year integer, is_active boolean, academic_year_id bigint, created_at timestamp(6) with time zone, id bigint generated by default as identity, program_id bigint, updated_at timestamp(6) with time zone, code varchar(255), name varchar(255), primary key (id)` |

### Table `campus` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `created_at` | `timestamp(6) with time zone, id bigint generated by default as identity, institution_id bigint, updated_at timestamp(6) with time zone, address varchar(255), name varchar(255), primary key (id)` |

### Table `class_schedule` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `faculty_id` | `bigint not null, id bigint generated by default as identity, room_id bigint not null, section_id bigint not null, time_slot_id bigint not null, primary key (id), unique (room_id, time_slot_id), unique (faculty_id, time_slot_id), unique (section_id, time_slot_id)` |

### Table `course` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `credits` | `integer, is_active boolean, created_at timestamp(6) with time zone, department_id bigint, id bigint generated by default as identity, program_id bigint, updated_at timestamp(6) with time zone, code varchar(255), course_type varchar(255), name varchar(255), primary key (id)` |

### Table `course_offering` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `is_published` | `boolean not null, max_capacity integer not null, course_id bigint not null, id bigint generated by default as identity, semester_id bigint not null, primary key (id), unique (course_id, semester_id)` |

### Table `course_prerequisite` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `course_id` | `bigint not null, id bigint generated by default as identity, prerequisite_course_id bigint not null, primary key (id), unique (course_id, prerequisite_course_id)` |

### Table `course_registration` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `course_offering_id` | `bigint not null, dropped_at timestamp(6) with time zone, id bigint generated by default as identity, registered_at timestamp(6) with time zone, section_id bigint not null, student_id bigint not null, status varchar(255) not null check (status in ('DRAFT','REGISTERED','WAITLISTED','DROPPED')), primary key (id), unique (student_id, course_offering_id)` |

### Table `credit_rule` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `max_credits_limit` | `integer not null, min_credits_required integer not null, id bigint generated by default as identity, semester_id bigint not null, primary key (id)` |

### Table `curriculum` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `is_active` | `boolean, total_credits integer, created_at timestamp(6) with time zone, effective_academic_year_id bigint, id bigint generated by default as identity, program_id bigint, semester_id bigint, updated_at timestamp(6) with time zone, version varchar(255), primary key (id)` |

### Table `curriculum_course` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `credits` | `integer not null, course_id bigint not null, created_at timestamp(6) with time zone, curriculum_id bigint not null, id bigint generated by default as identity, classification varchar(255) not null, course_code varchar(255), course_name varchar(255), primary key (id)` |

### Table `department` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `campus_id` | `bigint, created_at timestamp(6) with time zone, id bigint generated by default as identity, updated_at timestamp(6) with time zone, code varchar(255), name varchar(255), primary key (id)` |

### Table `fee_head` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `active` | `boolean, created_at timestamp(6) with time zone, id bigint generated by default as identity, code varchar(255) not null unique, description varchar(255), name varchar(255) not null, primary key (id)` |

### Table `fee_structure` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `active` | `boolean, academic_year_id bigint, created_at timestamp(6) with time zone, id bigint generated by default as identity, program_id bigint, code varchar(255) not null unique, name varchar(255) not null, primary key (id)` |

### Table `fee_structure_component` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `amount` | `numeric(12,2) not null, fee_head_id bigint not null, fee_structure_id bigint not null, id bigint generated by default as identity, primary key (id), unique (fee_structure_id, fee_head_id)` |

### Table `finance_concession` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `value` | `numeric(12,2) not null, approved_at timestamp(6) with time zone, created_at timestamp(6) with time zone, fee_head_id bigint not null, id bigint generated by default as identity, student_id bigint not null, approved_by varchar(255), reason varchar(255), status varchar(255) not null check (status in ('PENDING','APPROVED','REJECTED','REVOKED')), type varchar(255) not null, primary key (id)` |

### Table `finance_payment` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `amount` | `numeric(12,2) not null, payment_date date not null, created_at timestamp(6) with time zone, id bigint generated by default as identity, student_fee_id bigint not null, student_id bigint not null, created_by varchar(255), payment_method varchar(255) not null check (payment_method in ('CASH','BANK_TRANSFER','CARD','UPI','ONLINE','OTHER')), reference_number varchar(255) not null unique, remarks varchar(255), status varchar(255) not null check (status in ('PENDING','SUCCESS','FAILED','CANCELLED','REVERSED')), primary key (id)` |

### Table `finance_payment_allocation` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `allocated_amount` | `numeric(12,2) not null, id bigint generated by default as identity, payment_id bigint not null, student_fee_component_id bigint not null, primary key (id)` |

### Table `finance_receipt` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `generated_at` | `timestamp(6) with time zone not null, id bigint generated by default as identity, payment_id bigint not null unique, student_id bigint not null, receipt_number varchar(255) not null unique, status varchar(255) not null check (status in ('PENDING','SUCCESS','FAILED','CANCELLED','REVERSED')), primary key (id)` |

### Table `finance_scholarship` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `active` | `boolean, value numeric(12,2) not null, created_at timestamp(6) with time zone, id bigint generated by default as identity, eligibility varchar(255), name varchar(255) not null, type varchar(255) not null, primary key (id)` |

### Table `finance_student_scholarship` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `amount` | `numeric(12,2) not null, academic_year_id bigint not null, approved_at timestamp(6) with time zone, id bigint generated by default as identity, scholarship_id bigint not null, student_id bigint not null, approved_by varchar(255), status varchar(255) not null check (status in ('PENDING','APPROVED','REJECTED','REVOKED')), primary key (id)` |

### Table `guardians` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `is_emergency_contact` | `boolean not null, created_at timestamp(6), id bigint generated by default as identity, student_id bigint, updated_at timestamp(6), phone varchar(20) not null, relation varchar(50) not null, first_name varchar(100) not null, last_name varchar(100) not null, occupation varchar(100), email varchar(150), address varchar(255), primary key (id)` |

### Table `institution` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `created_at` | `timestamp(6) with time zone, id bigint generated by default as identity, updated_at timestamp(6) with time zone, code varchar(255), name varchar(255), primary key (id)` |

### Table `leave_request` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `end_date` | `date not null, start_date date not null, created_at timestamp(6) with time zone, id bigint generated by default as identity, student_id bigint not null, reason varchar(255), status varchar(255) not null, primary key (id)` |

### Table `program` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `duration` | `integer, is_active boolean, created_at timestamp(6) with time zone, department_id bigint, id bigint generated by default as identity, updated_at timestamp(6) with time zone, code varchar(255), degree varchar(255), name varchar(255), primary key (id)` |

### Table `room` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `capacity` | `integer not null, is_active boolean, id bigint generated by default as identity, name varchar(255) not null unique, primary key (id)` |

### Table `section` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `capacity` | `integer not null, current_enrollment integer, is_active boolean, course_offering_id bigint not null, created_at timestamp(6) with time zone, id bigint generated by default as identity, updated_at timestamp(6) with time zone, name varchar(255) not null, primary key (id)` |

### Table `section_faculty` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `assigned_at` | `timestamp(6) with time zone, faculty_id bigint not null, id bigint generated by default as identity, section_id bigint not null, subject_id bigint, role varchar(255) not null, primary key (id)` |

### Table `section_student` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `is_active` | `boolean, assigned_at timestamp(6) with time zone, id bigint generated by default as identity, section_id bigint not null, student_id bigint not null, primary key (id)` |

### Table `semester` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `end_date` | `date, is_active boolean, semester_number integer, start_date date, academic_year_id bigint, created_at timestamp(6) with time zone, id bigint generated by default as identity, updated_at timestamp(6) with time zone, name varchar(255), primary key (id)` |

### Table `student_academic_records` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `cgpa` | `float(53) not null, gpa float(53) not null, academic_year_id bigint not null, created_at timestamp(6), id bigint generated by default as identity, semester_id bigint not null, student_id bigint not null, academic_status varchar(50), primary key (id)` |

### Table `student_attendance_record` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `attendance_date` | `date not null, is_active boolean not null, created_at timestamp(6) with time zone not null, marked_by_faculty_id bigint, record_id bigint generated by default as identity, schedule_id bigint not null, student_id bigint not null, updated_at timestamp(6) with time zone not null, status varchar(20) not null, remarks TEXT, primary key (record_id), constraint uq_student_schedule_attendance unique (student_id, schedule_id, attendance_date)` |

### Table `student_categories` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `created_at` | `timestamp(6), id bigint generated by default as identity, name varchar(50) not null unique, description varchar(255), primary key (id)` |

### Table `student_documents` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `file_size` | `bigint not null, id bigint generated by default as identity, student_id bigint not null, uploaded_at timestamp(6), document_type varchar(50) not null check (document_type in ('AADHAAR','TRANSFER_CERTIFICATE','MIGRATION','MARKSHEET','PHOTOGRAPH')), file_type varchar(100) not null, storage_path varchar(500) not null, file_name varchar(255) not null, original_file_name varchar(255) not null, primary key (id)` |

### Table `student_enrollments` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `enrollment_date` | `date not null, academic_year_id bigint not null, batch_id bigint not null, created_at timestamp(6), id bigint generated by default as identity, program_id bigint not null, semester_id bigint not null, student_id bigint not null, status varchar(30) not null check (status in ('ACTIVE','INACTIVE','SUSPENDED','GRADUATED','ALUMNI','DROPPED','TRANSFERRED')), enrollment_number varchar(50) not null unique, primary key (id), unique (student_id, academic_year_id, semester_id)` |

### Table `student_fee` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `concession_amount` | `numeric(12,2) not null, gross_amount numeric(12,2) not null, net_payable numeric(12,2) not null, outstanding_amount numeric(12,2) not null, paid_amount numeric(12,2) not null, scholarship_amount numeric(12,2) not null, academic_year_id bigint not null, created_at timestamp(6) with time zone, fee_structure_id bigint not null, id bigint generated by default as identity, student_id bigint not null, updated_at timestamp(6) with time zone, status varchar(255) not null check (status in ('PENDING','PARTIALLY_PAID','PAID','OVERDUE','WAIVED','CANCELLED')), primary key (id), unique (student_id, academic_year_id, fee_structure_id)` |

### Table `student_fee_component` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `gross_amount` | `numeric(12,2) not null, outstanding_amount numeric(12,2) not null, paid_amount numeric(12,2) not null, fee_head_id bigint not null, id bigint generated by default as identity, student_fee_id bigint not null, primary key (id)` |

### Table `student_history` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `bigint generated by default as identity, recorded_at timestamp(6) with time zone, recorded_by bigint, student_id bigint not null, event_type varchar(255) not null, new_state varchar(255), old_state varchar(255), reason varchar(255), primary key (id)` |

### Table `student_status_history` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `effective_date` | `date not null, changed_at timestamp(6), id bigint generated by default as identity, student_id bigint not null, new_status varchar(30) not null check (new_status in ('ACTIVE','INACTIVE','SUSPENDED','GRADUATED','ALUMNI','DROPPED','TRANSFERRED')), previous_status varchar(30) check (previous_status in ('ACTIVE','INACTIVE','SUSPENDED','GRADUATED','ALUMNI','DROPPED','TRANSFERRED')), changed_by varchar(100), reason varchar(500), primary key (id)` |

### Table `students` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `date_of_birth` | `date not null, enrollment_date date not null, created_at timestamp(6), id bigint generated by default as identity, updated_at timestamp(6), blood_group varchar(10), gender varchar(20) not null, phone varchar(20) not null, pincode varchar(20), status varchar(30) not null check (status in ('ACTIVE','INACTIVE','SUSPENDED','GRADUATED','ALUMNI','DROPPED','TRANSFERRED')), batch varchar(50) not null, roll_number varchar(50) not null unique, city varchar(100), department varchar(100) not null, first_name varchar(100) not null, last_name varchar(100) not null, program varchar(100), state varchar(100), email varchar(150) not null unique, address varchar(255), primary key (id)` |

### Table `subject` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `credits` | `integer, is_active boolean, is_practical boolean, course_id bigint, created_at timestamp(6) with time zone, department_id bigint, id bigint generated by default as identity, program_id bigint, updated_at timestamp(6) with time zone, code varchar(255) not null unique, name varchar(255) not null, subject_type varchar(255), primary key (id)` |

### Table `time_slot` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `end_time` | `time(6) not null, start_time time(6) not null, id bigint generated by default as identity, day_of_week varchar(255) not null check (day_of_week in ('MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY')), primary key (id), unique (day_of_week, start_time, end_time)` |

### Table `timetable_slot` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `end_time` | `time(6) not null, is_active boolean, start_time time(6) not null, faculty_id bigint not null, id bigint generated by default as identity, room_id bigint not null, section_id bigint not null, day_of_week varchar(255) not null check (day_of_week in ('MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY')), primary key (id)` |

### Table `faculty` *(from `V1__baseline_erp_schema.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `faculty_id` | `bigint generated by default as identity primary key` |
| `first_name` | `varchar(100) not null` |
| `last_name` | `varchar(100) not null` |
| `official_email` | `varchar(150) not null unique` |
| `department_id` | `bigint` |
| `is_active` | `boolean default true` |
| `created_at` | `timestamp(6) with time zone default current_timestamp` |
| `updated_at` | `timestamp(6) with time zone default current_timestamp` |

### Table `users` *(from `V2__persistent_user_management.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGSERIAL PRIMARY KEY` |
| `username` | `VARCHAR(255) NOT NULL UNIQUE` |
| `password` | `VARCHAR(255) NOT NULL` |
| `email` | `VARCHAR(255) NOT NULL UNIQUE` |
| `role` | `VARCHAR(50) NOT NULL` |
| `enabled` | `BOOLEAN NOT NULL DEFAULT TRUE` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |
| `updated_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `notifications` *(from `V8__create_notifications_table.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `user_id` | `BIGINT NOT NULL` |
| `title` | `VARCHAR(255) NOT NULL` |
| `message` | `TEXT NOT NULL` |
| `type` | `VARCHAR(50)` |
| `link` | `VARCHAR(500)` |
| `is_read` | `BOOLEAN NOT NULL DEFAULT FALSE` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `student_photos` *(from `V9__create_student_photos_table.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `student_id` | `BIGINT NOT NULL UNIQUE` |
| `data` | `BYTEA NOT NULL` |
| `content_type` | `VARCHAR(100) NOT NULL` |
| `file_size` | `BIGINT NOT NULL` |
| `file_name` | `VARCHAR(255) NOT NULL` |
| `original_file_name` | `VARCHAR(255) NOT NULL` |
| `updated_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `tenant_registry` *(from `V10__create_tenant_registry.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `tenant_id` | `VARCHAR(64) PRIMARY KEY` |
| `institution_name` | `VARCHAR(255) NOT NULL` |
| `tenant_status` | `VARCHAR(50) NOT NULL DEFAULT 'ACTIVE'` |
| `database_mode` | `VARCHAR(50) NOT NULL DEFAULT 'SHARED_DATABASE'` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |
| `updated_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `subscription_plans` *(from `V16__create_subscription_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `name` | `VARCHAR(100) NOT NULL UNIQUE` |
| `max_students` | `INT NOT NULL` |
| `max_storage_mb` | `INT NOT NULL` |
| `has_api_access` | `BOOLEAN NOT NULL DEFAULT FALSE` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP` |
| `updated_at` | `TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP` |

### Table `tenant_subscriptions` *(from `V16__create_subscription_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL` |
| `plan_id` | `BIGINT NOT NULL` |
| `billing_cycle` | `VARCHAR(50) NOT NULL DEFAULT 'MONTHLY'` |
| `valid_until` | `TIMESTAMP WITHOUT TIME ZONE` |
| `is_active` | `BOOLEAN NOT NULL DEFAULT TRUE` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP` |
| `updated_at` | `TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP` |

### Table `tenant_branding` *(from `V17__complete_tenant_registry_and_branding.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL UNIQUE` |
| `custom_subdomain` | `VARCHAR(100) NOT NULL UNIQUE` |
| `institution_name` | `VARCHAR(255)` |
| `logo_url` | `VARCHAR(1000)` |
| `favicon_url` | `VARCHAR(1000)` |
| `primary_color_hex` | `VARCHAR(20)` |
| `secondary_color_hex` | `VARCHAR(20)` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP` |
| `updated_at` | `TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP` |

### Table `public_leads` *(from `V20__create_public_leads_table.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `institution_name` | `VARCHAR(255) NOT NULL` |
| `contact_name` | `VARCHAR(150) NOT NULL` |
| `email` | `VARCHAR(255) NOT NULL` |
| `phone` | `VARCHAR(50)` |
| `student_strength` | `VARCHAR(64)` |
| `plan_interest` | `VARCHAR(64)` |
| `message` | `TEXT` |
| `status` | `VARCHAR(32) NOT NULL DEFAULT 'NEW'` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `hostels` *(from `V21__create_hostel_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `name` | `VARCHAR(150) NOT NULL` |
| `code` | `VARCHAR(40) NOT NULL` |
| `hostel_type` | `VARCHAR(30) NOT NULL DEFAULT 'CO_ED'` |
| `warden_name` | `VARCHAR(150)` |
| `warden_phone` | `VARCHAR(30)` |
| `total_capacity` | `INT NOT NULL DEFAULT 0` |
| `is_active` | `BOOLEAN NOT NULL DEFAULT TRUE` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `hostel_rooms` *(from `V21__create_hostel_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `hostel_id` | `BIGINT NOT NULL REFERENCES hostels(id) ON DELETE CASCADE` |
| `building_name` | `VARCHAR(100)` |
| `floor_number` | `INT NOT NULL DEFAULT 1` |
| `room_number` | `VARCHAR(40) NOT NULL` |
| `room_type` | `VARCHAR(40) NOT NULL DEFAULT 'DOUBLE'` |
| `bed_capacity` | `INT NOT NULL DEFAULT 2` |
| `occupied_beds` | `INT NOT NULL DEFAULT 0` |
| `monthly_fee` | `NUMERIC(12,2) NOT NULL DEFAULT 0` |
| `status` | `VARCHAR(30) NOT NULL DEFAULT 'AVAILABLE'` |

### Table `hostel_allocations` *(from `V21__create_hostel_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `room_id` | `BIGINT NOT NULL REFERENCES hostel_rooms(id) ON DELETE CASCADE` |
| `student_id` | `BIGINT NOT NULL` |
| `student_name` | `VARCHAR(150)` |
| `bed_number` | `VARCHAR(20)` |
| `mess_plan` | `VARCHAR(60) DEFAULT 'STANDARD_VEG'` |
| `monthly_mess_fee` | `NUMERIC(12,2) NOT NULL DEFAULT 0` |
| `status` | `VARCHAR(30) NOT NULL DEFAULT 'ACTIVE'` |

### Table `hostel_visitors` *(from `V21__create_hostel_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `hostel_id` | `BIGINT NOT NULL REFERENCES hostels(id) ON DELETE CASCADE` |
| `visitor_name` | `VARCHAR(150) NOT NULL` |
| `visitor_phone` | `VARCHAR(30)` |
| `student_name` | `VARCHAR(150)` |
| `purpose` | `VARCHAR(255)` |

### Table `hostel_maintenance_requests` *(from `V21__create_hostel_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `hostel_id` | `BIGINT NOT NULL REFERENCES hostels(id) ON DELETE CASCADE` |
| `room_number` | `VARCHAR(40)` |
| `category` | `VARCHAR(60) NOT NULL` |
| `description` | `TEXT NOT NULL` |
| `priority` | `VARCHAR(20) NOT NULL DEFAULT 'MEDIUM'` |
| `status` | `VARCHAR(30) NOT NULL DEFAULT 'OPEN'` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `vendors` *(from `V22__create_procurement_inventory_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `name` | `VARCHAR(150) NOT NULL` |
| `gstin` | `VARCHAR(30)` |
| `contact_person` | `VARCHAR(120)` |
| `phone` | `VARCHAR(30)` |
| `email` | `VARCHAR(150)` |
| `category` | `VARCHAR(80)` |
| `is_active` | `BOOLEAN NOT NULL DEFAULT TRUE` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `inventory_items` *(from `V22__create_procurement_inventory_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `sku` | `VARCHAR(60) NOT NULL` |
| `name` | `VARCHAR(150) NOT NULL` |
| `category` | `VARCHAR(80) NOT NULL` |
| `warehouse_location` | `VARCHAR(100) DEFAULT 'Main Store'` |
| `unit` | `VARCHAR(30) NOT NULL DEFAULT 'PCS'` |
| `quantity_on_hand` | `INT NOT NULL DEFAULT 0` |
| `reorder_level` | `INT NOT NULL DEFAULT 10` |
| `unit_cost` | `NUMERIC(12,2) NOT NULL DEFAULT 0` |
| `updated_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `purchase_orders` *(from `V22__create_procurement_inventory_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `po_number` | `VARCHAR(60) NOT NULL` |
| `vendor_id` | `BIGINT NOT NULL REFERENCES vendors(id)` |
| `item_id` | `BIGINT REFERENCES inventory_items(id)` |
| `item_name` | `VARCHAR(150) NOT NULL` |
| `quantity` | `INT NOT NULL` |
| `unit_price` | `NUMERIC(12,2) NOT NULL` |
| `total_amount` | `NUMERIC(12,2) NOT NULL` |
| `status` | `VARCHAR(30) NOT NULL DEFAULT 'REQUISITION'` |
| `requested_by` | `VARCHAR(120)` |
| `approved_by` | `VARCHAR(120)` |
| `received_at` | `TIMESTAMP WITHOUT TIME ZONE` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `institutional_assets` *(from `V23__create_asset_management_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `asset_tag` | `VARCHAR(60) NOT NULL` |
| `name` | `VARCHAR(150) NOT NULL` |
| `category` | `VARCHAR(80) NOT NULL` |
| `location` | `VARCHAR(120)` |
| `assigned_to` | `VARCHAR(150)` |
| `purchase_date` | `DATE` |
| `purchase_cost` | `NUMERIC(12,2) NOT NULL DEFAULT 0` |
| `depreciation_rate_pct` | `NUMERIC(5,2) NOT NULL DEFAULT 10.00` |
| `current_book_value` | `NUMERIC(12,2) NOT NULL DEFAULT 0` |
| `condition_status` | `VARCHAR(30) NOT NULL DEFAULT 'GOOD'` |
| `lifecycle_status` | `VARCHAR(30) NOT NULL DEFAULT 'IN_STOCK'` |
| `last_audit_date` | `DATE` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `asset_maintenance_logs` *(from `V23__create_asset_management_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `asset_id` | `BIGINT NOT NULL REFERENCES institutional_assets(id) ON DELETE CASCADE` |
| `maintenance_type` | `VARCHAR(60) NOT NULL` |
| `notes` | `TEXT` |
| `cost` | `NUMERIC(12,2) NOT NULL DEFAULT 0` |
| `performed_at` | `DATE NOT NULL DEFAULT CURRENT_DATE` |

### Table `research_projects` *(from `V24__create_research_grants_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `title` | `VARCHAR(255) NOT NULL` |
| `principal_investigator` | `VARCHAR(150) NOT NULL` |
| `department_name` | `VARCHAR(120)` |
| `funding_agency` | `VARCHAR(150)` |
| `grant_amount` | `NUMERIC(14,2) NOT NULL DEFAULT 0` |
| `utilized_amount` | `NUMERIC(14,2) NOT NULL DEFAULT 0` |
| `status` | `VARCHAR(30) NOT NULL DEFAULT 'PROPOSED'` |
| `start_date` | `DATE` |
| `end_date` | `DATE` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `research_outputs` *(from `V24__create_research_grants_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `project_id` | `BIGINT REFERENCES research_projects(id) ON DELETE SET NULL` |
| `output_type` | `VARCHAR(30) NOT NULL DEFAULT 'PUBLICATION'` |
| `title` | `VARCHAR(255) NOT NULL` |
| `authors` | `VARCHAR(255) NOT NULL` |
| `venue_or_patent_no` | `VARCHAR(200)` |
| `published_year` | `INT` |
| `doi_or_ref` | `VARCHAR(150)` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `placement_companies` *(from `V25__create_placement_alumni_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `name` | `VARCHAR(150) NOT NULL` |
| `industry` | `VARCHAR(100)` |
| `hr_contact_name` | `VARCHAR(120)` |
| `hr_email` | `VARCHAR(150)` |
| `website` | `VARCHAR(255)` |
| `is_active` | `BOOLEAN NOT NULL DEFAULT TRUE` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `placement_jobs` *(from `V25__create_placement_alumni_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `company_id` | `BIGINT NOT NULL REFERENCES placement_companies(id) ON DELETE CASCADE` |
| `role_title` | `VARCHAR(150) NOT NULL` |
| `job_type` | `VARCHAR(30) NOT NULL DEFAULT 'FULL_TIME'` |
| `ctc_lpa` | `NUMERIC(8,2) NOT NULL DEFAULT 0` |
| `min_cgpa` | `NUMERIC(4,2) NOT NULL DEFAULT 0` |
| `drive_date` | `DATE` |
| `location` | `VARCHAR(120)` |
| `status` | `VARCHAR(30) NOT NULL DEFAULT 'OPEN'` |

### Table `placement_applications` *(from `V25__create_placement_alumni_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `job_id` | `BIGINT NOT NULL REFERENCES placement_jobs(id) ON DELETE CASCADE` |
| `student_id` | `BIGINT NOT NULL` |
| `student_name` | `VARCHAR(150) NOT NULL` |
| `student_cgpa` | `NUMERIC(4,2)` |
| `resume_url` | `VARCHAR(500)` |
| `interview_at` | `TIMESTAMP WITHOUT TIME ZONE` |
| `status` | `VARCHAR(30) NOT NULL DEFAULT 'APPLIED'` |
| `offered_ctc_lpa` | `NUMERIC(8,2)` |
| `applied_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `alumni_profiles` *(from `V25__create_placement_alumni_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `full_name` | `VARCHAR(150) NOT NULL` |
| `graduation_year` | `INT NOT NULL` |
| `program_name` | `VARCHAR(120)` |
| `email` | `VARCHAR(150)` |
| `phone` | `VARCHAR(30)` |
| `current_company` | `VARCHAR(150)` |
| `designation` | `VARCHAR(120)` |
| `city` | `VARCHAR(100)` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `alumni_events` *(from `V25__create_placement_alumni_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `title` | `VARCHAR(200) NOT NULL` |
| `event_date` | `DATE NOT NULL` |
| `location` | `VARCHAR(150)` |
| `description` | `TEXT` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `alumni_donations` *(from `V25__create_placement_alumni_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `alumni_id` | `BIGINT REFERENCES alumni_profiles(id) ON DELETE SET NULL` |
| `donor_name` | `VARCHAR(150) NOT NULL` |
| `campaign_name` | `VARCHAR(150) NOT NULL` |
| `amount` | `NUMERIC(12,2) NOT NULL` |
| `donated_at` | `DATE NOT NULL DEFAULT CURRENT_DATE` |

### Table `org_governance_bodies` *(from `V26__create_governance_and_student_ops_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `name` | `VARCHAR(150) NOT NULL` |
| `body_type` | `VARCHAR(40) NOT NULL DEFAULT 'COMMITTEE'` |
| `chairperson` | `VARCHAR(150)` |
| `member_count` | `INT NOT NULL DEFAULT 0` |
| `policy_summary` | `TEXT` |
| `is_active` | `BOOLEAN NOT NULL DEFAULT TRUE` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `student_holds` *(from `V26__create_governance_and_student_ops_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `student_id` | `BIGINT NOT NULL` |
| `hold_type` | `VARCHAR(40) NOT NULL` |
| `reason` | `VARCHAR(255) NOT NULL` |
| `is_active` | `BOOLEAN NOT NULL DEFAULT TRUE` |
| `placed_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |
| `released_at` | `TIMESTAMP WITHOUT TIME ZONE` |

### Table `student_health_records` *(from `V26__create_governance_and_student_ops_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `student_id` | `BIGINT NOT NULL` |
| `blood_group` | `VARCHAR(10)` |
| `allergies` | `VARCHAR(255)` |
| `medical_conditions` | `VARCHAR(255)` |
| `emergency_contact_name` | `VARCHAR(150)` |
| `emergency_contact_phone` | `VARCHAR(30)` |
| `updated_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `exam_question_bank` *(from `V26__create_governance_and_student_ops_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `course_code` | `VARCHAR(40) NOT NULL` |
| `question_text` | `TEXT NOT NULL` |
| `question_type` | `VARCHAR(30) NOT NULL DEFAULT 'MCQ'` |
| `difficulty` | `VARCHAR(20) NOT NULL DEFAULT 'MEDIUM'` |
| `max_marks` | `INT NOT NULL DEFAULT 2` |
| `correct_answer` | `TEXT` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `fee_installment_plans` *(from `V26__create_governance_and_student_ops_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `student_fee_id` | `BIGINT NOT NULL` |
| `installment_number` | `INT NOT NULL` |
| `due_date` | `DATE NOT NULL` |
| `amount` | `NUMERIC(12,2) NOT NULL` |
| `late_fine` | `NUMERIC(12,2) NOT NULL DEFAULT 0` |
| `status` | `VARCHAR(30) NOT NULL DEFAULT 'PENDING'` |

### Table `hr_job_openings` *(from `V26__create_governance_and_student_ops_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `title` | `VARCHAR(150) NOT NULL` |
| `department_name` | `VARCHAR(120)` |
| `employment_type` | `VARCHAR(40) NOT NULL DEFAULT 'FULL_TIME'` |
| `openings_count` | `INT NOT NULL DEFAULT 1` |
| `status` | `VARCHAR(30) NOT NULL DEFAULT 'OPEN'` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `hr_appraisals` *(from `V26__create_governance_and_student_ops_tables.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `employee_name` | `VARCHAR(150) NOT NULL` |
| `review_cycle` | `VARCHAR(60) NOT NULL` |
| `rating` | `INT NOT NULL` |
| `reviewer_notes` | `TEXT` |
| `reviewed_at` | `DATE NOT NULL DEFAULT CURRENT_DATE` |

### Table `gl_accounts` *(from `V27__create_accounting_and_scholarships.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `account_code` | `VARCHAR(32) NOT NULL` |
| `account_name` | `VARCHAR(150) NOT NULL` |
| `account_type` | `VARCHAR(30) NOT NULL` |
| `current_balance` | `NUMERIC(14,2) NOT NULL DEFAULT 0` |
| `is_active` | `BOOLEAN NOT NULL DEFAULT TRUE` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `gl_journal_entries` *(from `V27__create_accounting_and_scholarships.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `entry_number` | `VARCHAR(50) NOT NULL` |
| `entry_date` | `DATE NOT NULL DEFAULT CURRENT_DATE` |
| `description` | `VARCHAR(255) NOT NULL` |
| `debit_account_id` | `BIGINT NOT NULL REFERENCES gl_accounts(id)` |
| `credit_account_id` | `BIGINT NOT NULL REFERENCES gl_accounts(id)` |
| `amount` | `NUMERIC(14,2) NOT NULL` |
| `reference_type` | `VARCHAR(50)` |
| `status` | `VARCHAR(30) NOT NULL DEFAULT 'POSTED'` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `department_budgets` *(from `V27__create_accounting_and_scholarships.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `department_name` | `VARCHAR(120) NOT NULL` |
| `fiscal_year` | `VARCHAR(20) NOT NULL` |
| `allocated_amount` | `NUMERIC(14,2) NOT NULL` |
| `spent_amount` | `NUMERIC(14,2) NOT NULL DEFAULT 0` |
| `status` | `VARCHAR(30) NOT NULL DEFAULT 'ACTIVE'` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `accounts_payable_bills` *(from `V27__create_accounting_and_scholarships.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `vendor_name` | `VARCHAR(150) NOT NULL` |
| `bill_number` | `VARCHAR(60) NOT NULL` |
| `bill_date` | `DATE NOT NULL DEFAULT CURRENT_DATE` |
| `due_date` | `DATE` |
| `amount` | `NUMERIC(14,2) NOT NULL` |
| `status` | `VARCHAR(30) NOT NULL DEFAULT 'PENDING'` |
| `paid_at` | `TIMESTAMP WITHOUT TIME ZONE` |

### Table `scholarship_programs` *(from `V27__create_accounting_and_scholarships.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `name` | `VARCHAR(150) NOT NULL` |
| `code` | `VARCHAR(40) NOT NULL` |
| `discount_type` | `VARCHAR(20) NOT NULL DEFAULT 'PERCENTAGE'` |
| `discount_value` | `NUMERIC(12,2) NOT NULL` |
| `eligibility_criteria` | `VARCHAR(255)` |
| `max_awards` | `INT NOT NULL DEFAULT 50` |
| `awarded_count` | `INT NOT NULL DEFAULT 0` |
| `is_active` | `BOOLEAN NOT NULL DEFAULT TRUE` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `student_scholarship_awards` *(from `V27__create_accounting_and_scholarships.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `scholarship_id` | `BIGINT NOT NULL REFERENCES scholarship_programs(id) ON DELETE CASCADE` |
| `student_id` | `BIGINT NOT NULL` |
| `student_name` | `VARCHAR(150) NOT NULL` |
| `awarded_amount` | `NUMERIC(12,2) NOT NULL` |
| `academic_year` | `VARCHAR(20) NOT NULL` |
| `status` | `VARCHAR(30) NOT NULL DEFAULT 'APPROVED'` |
| `awarded_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `exam_hall_tickets` *(from `V28__create_exam_ops_and_graduation.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `exam_name` | `VARCHAR(150) NOT NULL` |
| `student_id` | `BIGINT NOT NULL` |
| `student_name` | `VARCHAR(150) NOT NULL` |
| `roll_number` | `VARCHAR(50) NOT NULL` |
| `exam_center` | `VARCHAR(150) NOT NULL` |
| `room_number` | `VARCHAR(40) NOT NULL` |
| `seat_number` | `VARCHAR(30) NOT NULL` |
| `ticket_code` | `VARCHAR(64) NOT NULL` |
| `is_eligible` | `BOOLEAN NOT NULL DEFAULT TRUE` |
| `issued_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `exam_invigilators` *(from `V28__create_exam_ops_and_graduation.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `exam_name` | `VARCHAR(150) NOT NULL` |
| `faculty_name` | `VARCHAR(150) NOT NULL` |
| `room_number` | `VARCHAR(40) NOT NULL` |
| `exam_date` | `DATE NOT NULL` |
| `session_slot` | `VARCHAR(40) NOT NULL DEFAULT 'MORNING'` |
| `status` | `VARCHAR(30) NOT NULL DEFAULT 'ASSIGNED'` |

### Table `exam_revaluations` *(from `V28__create_exam_ops_and_graduation.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `student_id` | `BIGINT NOT NULL` |
| `student_name` | `VARCHAR(150) NOT NULL` |
| `course_code` | `VARCHAR(40) NOT NULL` |
| `original_marks` | `INT NOT NULL` |
| `revised_marks` | `INT` |
| `grace_marks` | `INT NOT NULL DEFAULT 0` |
| `reason` | `VARCHAR(255)` |
| `status` | `VARCHAR(30) NOT NULL DEFAULT 'PENDING'` |
| `requested_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `graduation_audits` *(from `V28__create_exam_ops_and_graduation.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `student_id` | `BIGINT NOT NULL` |
| `student_name` | `VARCHAR(150) NOT NULL` |
| `program_name` | `VARCHAR(120) NOT NULL` |
| `required_credits` | `INT NOT NULL DEFAULT 160` |
| `completed_credits` | `INT NOT NULL` |
| `cgpa` | `NUMERIC(4,2) NOT NULL` |
| `has_active_holds` | `BOOLEAN NOT NULL DEFAULT FALSE` |
| `eligibility_status` | `VARCHAR(30) NOT NULL DEFAULT 'PENDING'` |
| `audited_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `api_access_keys` *(from `V29__create_security_and_access_ops.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `key_name` | `VARCHAR(120) NOT NULL` |
| `key_prefix` | `VARCHAR(24) NOT NULL` |
| `key_hash` | `VARCHAR(128) NOT NULL` |
| `scopes` | `VARCHAR(255) NOT NULL DEFAULT 'READ_ONLY'` |
| `is_active` | `BOOLEAN NOT NULL DEFAULT TRUE` |
| `expires_at` | `TIMESTAMP WITHOUT TIME ZONE` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `user_login_activities` *(from `V29__create_security_and_access_ops.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `username` | `VARCHAR(120) NOT NULL` |
| `ip_address` | `VARCHAR(64)` |
| `device_label` | `VARCHAR(150)` |
| `status` | `VARCHAR(30) NOT NULL DEFAULT 'SUCCESS'` |
| `occurred_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### Table `delegated_access_grants` *(from `V29__create_security_and_access_ops.sql`)*

| Column | SQL Definition |
| :--- | :--- |
| `id` | `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| `tenant_id` | `VARCHAR(64) NOT NULL DEFAULT 'default'` |
| `grantor_username` | `VARCHAR(120) NOT NULL` |
| `delegate_username` | `VARCHAR(120) NOT NULL` |
| `delegated_role` | `VARCHAR(60) NOT NULL` |
| `reason` | `VARCHAR(255)` |
| `valid_until` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL` |
| `is_active` | `BOOLEAN NOT NULL DEFAULT TRUE` |
| `created_at` | `TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP` |

