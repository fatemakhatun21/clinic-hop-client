# ClinicHop — Frontend

ClinicHop is a full-stack healthcare appointment and consultation management platform developed as an academic project.

## Live Links

- Frontend: https://clinic-hop-client.vercel.app
- Backend: https://clinic-hop-server.onrender.com

## Key Features

- Responsive interface with light and dark themes
- Email/password and Google authentication
- Role-based dashboards for patients, doctors and administrators
- Specialist discovery and filtering
- Doctor availability and appointment booking
- SSLCommerz sandbox payment integration
- Payment history and downloadable receipts
- Doctor verification and administrative management
- Consultation management and digital prescriptions

## Technology Stack

- Next.js
- React
- JavaScript
- Tailwind CSS
- shadcn/ui
- Better Auth
- Axios
- Framer Motion
- React Hook Form
- Sonner
- Lucide React

## Local Setup

1. Clone the repository.
2. Run `npm install`.
3. Configure the required environment variables.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
```

## User Roles

- Patient
- Doctor / Operator
- Administrator

## Payment

SSLCommerz sandbox is used for demonstration transactions. Only synthetic test information should be used.

## Evaluator Access

Dedicated test account details will be provided with the final assignment submission.

## Backend Repository

https://github.com/fatemakhatun21/clinic-hop-server