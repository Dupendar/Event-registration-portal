# Event Registration Portal (Angular)

A simple Angular application for registering participants to events, built for the
**Angular Final Assessment**. It demonstrates Components, Routing, Reactive Forms,
Services, basic CRUD, and Local Storage.

## Features / Requirements Covered

- **Three components**: `Login`, `Dashboard`, `EventRegistration`.
- **Login page** built with Reactive Forms (Username & Password), with validation.
  - Demo credentials: `admin` / `admin123`
  - On success, navigates to the Dashboard.
- **Routing** configured between Login, Dashboard, and Event Registration
  (`app-routing.module.ts`), with an `AuthGuard` protecting Dashboard and
  Event Registration from direct/unauthenticated access.
- **Event Registration Form** (Reactive Forms) with fields: Participant Name, Email,
  Event Name, Mobile Number.
- **Validations**: required fields, valid email format, 10-digit mobile number
  (regex pattern), min-length on name.
- **Table** displaying all registered participants, live-updated via an RxJS
  `BehaviorSubject` in `EventService`.
- **Add & Delete** functionality (CRUD) wired through `EventService`.
- **Local Storage** persistence — participant records survive page refresh/browser
  restart (`localStorage`, key `erp_participants`). Login session state uses
  `sessionStorage`.
- **EventService** (`src/app/services/event.service.ts`) manages all registration
  data — no records are hardcoded in components.
- Clean, modular folder structure matching the required layout (see below).

## Folder Structure

```
src/app/
├── components/
│   ├── login/
│   │   ├── login.component.ts
│   │   ├── login.component.html
│   │   └── login.component.css
│   ├── dashboard/
│   │   ├── dashboard.component.ts
│   │   ├── dashboard.component.html
│   │   └── dashboard.component.css
│   └── event-registration/
│       ├── event-registration.component.ts
│       ├── event-registration.component.html
│       └── event-registration.component.css
├── services/
│   ├── event.service.ts      # CRUD + Local Storage for participants
│   └── auth.service.ts       # Login/session handling
├── guards/
│   └── auth.guard.ts         # Protects Dashboard & Event Registration routes
├── models/
│   └── participant.model.ts
├── app-routing.module.ts
├── app.module.ts
├── app.component.ts / .html / .css
```

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm start
   ```
   (or `ng serve`)
3. Open your browser at `http://localhost:4200`.
4. Log in with:
   - Username: `admin`
   - Password: `admin123`
5. From the Dashboard, click **Go to Event Registration** to add/view/delete
   participants.

## Production Build

```bash
npm run build
```
Output is generated in `dist/event-registration-portal`. This project has been
verified to build with **zero errors** (`ng build --configuration production`).

## Notes for Viva

- `EventService` is the single source of truth for participant data. It reads/writes
  `localStorage` and exposes an observable (`participants$`) so the table updates
  reactively whenever a participant is added or deleted — no manual re-fetching.
- `AuthService` simulates authentication (no backend, per assessment scope) but is
  structured so a real HTTP call could be swapped in with minimal changes.
- `AuthGuard` (`CanActivate`) prevents navigating directly to `/dashboard` or
  `/event-registration` via URL without logging in first — it redirects to `/login`.
- Reactive Forms (`FormBuilder`, `FormGroup`, `Validators`) are used throughout;
  no template-driven forms or `ngModel` are used.
- Mobile number validation uses a regex pattern: `^[0-9]{10}$`.
