# SkillSwap — Peer-to-Peer Skill Exchange Platform

SkillSwap is a full-stack, peer-to-peer skill bartering web application where members **teach skills they know** and **learn skills they want** using **Skill Credits** (`1 Skill Credit = 1 hour` of 1-on-1 peer learning).

Every new account starts with a clean, zero-mock-data workspace (`0` Skill Credits, `0` swaps, `0` sessions) and unlocks the dashboard only after completing skill and profile onboarding.

---

## Architecture Overview

SkillSwap is split into a React SPA frontend and two independent Spring Boot microservices backed by separate MySQL schemas:

```text
  React Frontend (Vite :5173)
        │
        ├── /api/auth, /api/users ───────────────────────► user-service (:8081) ──► MySQL (skillswap_users)
        │                                                       ▲
        │                                                       │ X-Internal-Key sync (credits & user summary)
        └── /api/overview, /api/swaps, /api/sessions,           │
            /api/credits, /api/messages, /api/notifications ──► exchange-service (:8082) ──► MySQL (skillswap_exchange)
```

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 18, Vite, React Router v6, Tailwind CSS 3, Lucide React, Context API |
| **Backend Services** | Java 21, Spring Boot 3.4.3, Spring Web, Spring Data JPA, Spring Security, `jjwt` (0.12.6) |
| **Database** | MySQL 8.0 (`skillswap_users` and `skillswap_exchange`, auto-provisioned via Hibernate) |
| **Build Tools** | Maven (`backend/`), npm (`frontend/`) |

---

## Key Features & User Flow

1. **Email Auth & Mandatory Skill Onboarding**
   * Register or sign in via JWT-authenticated endpoints (`/api/auth/register`, `/api/auth/login`).
   * New members must select **Skills I Can Teach**, **Skills I Want to Learn**, headline, languages, and availability (`/setup-profile`) before accessing the workspace.
2. **Feature-Scoped Lazy Dashboard Loading**
   * Dashboard tabs fetch only their own API data on demand (`/api/overview` on Overview, `/api/users/discover` on Discover, `/api/swaps` on Skill Swaps, etc.) with in-flight request deduplication.
3. **Discover & Compatibility Matching**
   * Browse real registered members who have completed their profiles, filter by language/skill, and view live skill compatibility scores.
4. **Skill Swaps & Weekly Milestones**
   * Propose two-way skill swaps (`teachSkill` ↔ `learnSkill`), accept/decline incoming proposals, and track 4-week milestone progress.
   * Accepting a swap automatically opens a conversation thread between both members.
5. **1-on-1 Sessions & Skill Credit Sync**
   * Schedule `TEACHING` or `LEARNING` sessions and mark them completed.
   * Completing a session triggers `exchange-service` to adjust both participants' balances in `user-service` (`+1` credit for the teacher, `-1` for the learner) and records ledger entries.
6. **Messaging & Notifications**
   * Real-time persisted conversation threads and read/unread activity notifications across swap requests, session updates, messages, and credit awards.

---

## Project Structure

```text
skillswap/
├── backend/
│   ├── user-service/            # Port 8081 — Auth, JWT, profiles, skills, matching
│   └── exchange-service/        # Port 8082 — Overview, swaps, sessions, credits, chat, notifications
└── frontend/                    # Port 5173 — React + Vite UI & API proxy
    └── src/
        ├── components/          # Reusable UI, auth, landing, and dashboard layouts
        ├── context/             # AuthContext & lazy-loading AppDataContext
        ├── pages/               # Landing, Login/Signup, Setup Profile, Dashboard pages
        ├── routes/              # Route guards & application routing
        └── services/            # API client & auth service helpers
```

---

## Database Schemas (MySQL 8.0)

Both databases are created automatically (`createDatabaseIfNotExist=true`, `hibernate.ddl-auto=update`):

* **`skillswap_users`** (`user-service`)
  * `users` — Account credentials (BCrypt hash), profile metadata, `skill_credits`, `profile_completed`
  * `user_skills` — Member `TEACH` and `LEARN` skills
* **`skillswap_exchange`** (`exchange-service`)
  * `skill_swaps` & `swap_milestones` — Swap proposals, statuses (`PENDING`, `ACCEPTED`, `REJECTED`, `COMPLETED`), and weekly checkpoints
  * `learning_sessions` — Scheduled and completed 1-on-1 sessions (`TEACHING` / `LEARNING`)
  * `credit_transactions` — Immutable `EARNED` / `SPENT` / `BONUS` ledger
  * `conversations` & `messages` — Peer-to-peer chat threads
  * `notifications` — Activity alerts and read state

---

## Local Setup & Running

### Prerequisites
* **Java 21+**
* **Maven 3.9+**
* **Node.js 18+** & **npm**
* **MySQL 8.0** running on `localhost:3306`

### 1. Configure Local MySQL Credentials
Copy the example config files in both services (never commit `application-local.properties` to Git):

```powershell
copy backend\user-service\src\main\resources\application-local.properties.example backend\user-service\src\main\resources\application-local.properties
copy backend\exchange-service\src\main\resources\application-local.properties.example backend\exchange-service\src\main\resources\application-local.properties
```

Edit both `application-local.properties` files and set your MySQL password:

```properties
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

*(Alternatively, provide `MYSQL_USER` and `MYSQL_PASSWORD` as environment variables.)*

### 2. Run Backend Microservices

**Terminal 1 — `user-service` (`8081`):**
```powershell
mvn -f backend/user-service/pom.xml spring-boot:run
```

**Terminal 2 — `exchange-service` (`8082`):**
```powershell
mvn -f backend/exchange-service/pom.xml spring-boot:run
```

*(In **Eclipse / STS**, import `backend/` via **File → Import → Maven → Existing Maven Projects**, then run `UserServiceApplication.java` and `ExchangeServiceApplication.java` as Java/Spring Boot applications.)*

### 3. Run React Frontend (`5173`)

**Terminal 3 — `frontend`:**
```powershell
cd frontend
npm install
npm run dev
```

Open **`http://localhost:5173`** in your browser.

---

## API Overview

| Service | Endpoint | Purpose |
| :--- | :--- | :--- |
| `user-service` (`8081`) | `POST /api/auth/register` | Create account & issue JWT |
| `user-service` (`8081`) | `POST /api/auth/login` | Authenticate member & issue JWT |
| `user-service` (`8081`) | `GET` / `PUT /api/users/me` | Fetch or update current profile & skills |
| `user-service` (`8081`) | `GET /api/users/discover` | List completed members with match score |
| `exchange-service` (`8082`) | `GET /api/overview` | Workspace summary counts & previews |
| `exchange-service` (`8082`) | `GET` / `POST /api/swaps`, `PATCH /api/swaps/{id}/status` | Manage swaps & milestones |
| `exchange-service` (`8082`) | `GET` / `POST /api/sessions`, `POST /api/sessions/{id}/complete` | Schedule & complete sessions |
| `exchange-service` (`8082`) | `GET /api/credits` | Skill Credit balance & transaction ledger |
| `exchange-service` (`8082`) | `GET /api/messages/conversations`, `POST .../send` | Direct peer messaging |
| `exchange-service` (`8082`) | `GET /api/notifications`, `PATCH .../read-all` | Activity alerts & read state |
