# ClinicHop — Find. Book. Consult.

ClinicHop is a full-stack healthcare appointment and consultation management platform designed to simplify specialist discovery, appointment scheduling, secure payments, and consultation management.

The platform connects patients, doctors, and administrators through dedicated role-based dashboards, combining modern user experience with practical healthcare management workflows.

## Live Links

- **Frontend:** [https://clinic-hop-client.vercel.app](https://clinic-hop-client.vercel.app)
- **Backend:** [https://clinic-hop-server.onrender.com](https://clinic-hop-server.onrender.com)
- **Backend Repository:** [clinic-hop-server](https://github.com/fatemakhatun21/clinic-hop-server)

## Key Features

### Patient Experience

- Specialist discovery with advanced search and filtering.
- Medical department browsing and doctor profiles.
- Appointment booking based on available consultation slots.
- Online and in-person consultation scheduling.
- SSLCommerz sandbox payment integration.
- Appointment tracking and cancellation.
- Payment history and downloadable receipts.
- Downloadable prescriptions and consultation notes.
- Doctor ratings and patient feedback.
- Personal profile management.

### Doctor / Operator Dashboard

- Professional profile and credential submission.
- Consultation schedule and availability management.
- Overlapping appointment slot prevention.
- Patient queue and attendance management.
- Consultation progress tracking.
- Digital prescriptions and consultation notes.
- Dynamic revenue, appointment, and rating analytics.

### Admin Dashboard

- Doctor credential review and approval.
- User and medical department management.
- Account suspension and reactivation.
- Appointment and transaction monitoring.
- Platform-wide statistics and analytics.
- Support ticket inbox.

### AI Health Assistant

- Groq-powered interactive health conversations.
- English and Bengali language support.
- General educational health guidance.
- Medical department recommendations.
- Database-driven specialist matching.
- Contextual follow-up questions and safety disclaimers.

### Additional Features

- Animated and responsive homepage.
- Dynamic featured specialists and patient testimonials.
- Database-driven homepage statistics.
- Contact form and support ticket submission.
- Interactive map and emergency helpline information.
- Light and dark themes.
- Toast notifications and reusable UI components.
- Email/password authentication and Google OAuth.
- Secure role-based access control.

## Technology Stack

| Category | Technologies |
| --- | --- |
| Frontend | Next.js, React, JavaScript |
| Styling | Tailwind CSS, shadcn/ui |
| Authentication | Better Auth |
| API Communication | Axios |
| Animations | Framer Motion |
| Forms | React Hook Form |
| Notifications | Sonner |
| Icons | Lucide React |
| Deployment | Vercel |

## Test Credentials

Use the following demonstration accounts to explore the different dashboards and platform features.

| Role | Email | Password |
| --- | --- | --- |
| Admin | fatemakhatun@admin.com | `fatemaKHATUN2114@#@` |
| Doctor / Operator | doctor@clinichop.example | `ClinicHopDoctor26!` |
| Patient | patient@clinichop.example | `ClinicHopPatient26!` |

Please use fictional information when testing appointments, consultations, AI conversations, and payments.

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/fatemakhatun21/clinic-hop-client.git
cd clinic-hop-client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the existing `.env.example` file to `.env.local` and configure the backend API URL.

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
```

### 4. Start the application

Make sure the backend server is running, then execute:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Important Notes

- Payments are processed through SSLCommerz Sandbox without real financial transactions.
- The AI Health Assistant provides educational information and does not replace professional medical advice.
- An intermittent Google Safe Browsing warning has been submitted to Google for review.

ClinicHop is developed as an academic full-stack software engineering project.

---

**ClinicHop — Find. Book. Consult.**