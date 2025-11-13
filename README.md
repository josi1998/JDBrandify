# JDBrandify Creative Studio - Client Questionnaire Platform

A modern, multilingual questionnaire platform built with Next.js that allows clients to submit detailed project briefs for various creative services. The platform features a beautiful UI, multi-language support, dark mode, and comprehensive form management.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Prisma](https://img.shields.io/badge/Prisma-6.16-2D3748)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38B2AC)

## ✨ Features

### Core Functionality
- **Multi-Service Questionnaires**: Six specialized questionnaire types for different creative services
- **Multi-Language Support**: English and French translations with easy language switching
- **Dark/Light Mode**: Beautiful theme toggle with system preference detection
- **Form Progress Tracking**: Visual progress indicators and section navigation
- **Auto-Save**: Form data automatically saved to localStorage
- **PDF Export**: Download questionnaire responses as PDF documents
- **Email Notifications**: Automatic email notifications on form submission
- **Admin Dashboard**: View and manage all questionnaire submissions

### User Experience
- **Responsive Design**: Fully responsive across all devices
- **Smooth Animations**: Powered by Framer Motion for delightful interactions
- **Form Validation**: Real-time validation with helpful error messages
- **Accessible**: Built with accessibility in mind using Radix UI components

## 🎯 Available Services

The platform supports questionnaires for the following services:

1. **Brand Identity** - Logo design, visual identity, and brand guidelines
2. **Web & App Development** - Websites, mobile apps, and software solutions
3. **Digital Marketing** - SEO, advertising, and marketing strategies
4. **Social Media Management** - Content creation and social media strategy
5. **Video & Photo Editing** - Professional editing and post-production
6. **Music & Podcast Mixing** - Audio mixing and mastering services

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Radix UI** - Accessible component primitives
- **React Hook Form** - Form state management
- **Zod** - Schema validation

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Prisma** - Modern ORM for database management
- **NextAuth.js** - Authentication solution
- **Resend** - Email delivery service

### Database
- **SQLite** - Lightweight database (can be easily switched to PostgreSQL/MySQL)

### Additional Tools
- **jsPDF** - PDF generation
- **Lucide React** - Icon library
- **next-themes** - Theme management

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.x or higher
- **npm** or **pnpm** package manager
- **Git** for version control

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/jbrand-questionnaire.git
cd jbrand-questionnaire
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 3. Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Email Service (Resend)
RESEND_API_KEY="your-resend-api-key"
NEXT_PUBLIC_NOTIFICATION_EMAIL="your-email@example.com"
```

### 4. Database Setup

Initialize the database and run migrations:

```bash
npx prisma generate
npx prisma migrate dev
```

### 5. Create Admin User

Create an admin user for accessing the admin dashboard:

```bash
npm run create-admin
```

Or manually set the environment variables:

```bash
ADMIN_EMAIL=admin@example.com ADMIN_PASSWORD=your-secure-password ts-node scripts/create-admin.ts
```

### 6. Run the Development Server

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📁 Project Structure

```
jbrand-questionnaire/
├── app/                      # Next.js App Router
│   ├── admin/               # Admin dashboard
│   ├── api/                 # API routes
│   │   ├── auth/           # NextAuth configuration
│   │   ├── send-notification/  # Email notifications
│   │   └── submissions/     # Submission management
│   ├── login/               # Login page
│   ├── questionnaire/       # Questionnaire pages
│   │   └── [service]/       # Dynamic service routes
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/               # React components
│   ├── ui/                  # Reusable UI components
│   ├── language-provider.tsx    # i18n context
│   ├── theme-provider.tsx       # Theme context
│   ├── questionnaire-form.tsx   # Main form component
│   └── ...
├── lib/                     # Utility libraries
│   ├── questionnaire-data.ts    # Questionnaire configurations
│   ├── pdf-generator.ts         # PDF generation
│   └── utils.ts                # Helper functions
├── prisma/                  # Database
│   ├── schema.prisma        # Database schema
│   └── migrations/          # Database migrations
├── public/                  # Static assets
└── scripts/                 # Utility scripts
```

## 🎨 Customization

### Adding a New Service

1. Add service configuration in `lib/questionnaire-data.ts`:

```typescript
"new-service": {
  id: "new-service",
  titleKey: "questionnaire.newService.title",
  descriptionKey: "questionnaire.newService.description",
  sections: [
    // Define your sections and fields
  ],
}
```

2. Add translations in `components/language-provider.tsx`:

```typescript
"questionnaire.newService.title": "New Service Project Brief",
"questionnaire.newService.description": "Description here",
```

3. Add service to the services array in `app/page.tsx`

### Modifying Questionnaire Fields

Edit the questionnaire configurations in `lib/questionnaire-data.ts`. Each service has its own configuration with sections and fields.

### Styling

The project uses Tailwind CSS 4. Customize colors and themes in `app/globals.css`.

## 🔐 Admin Dashboard

Access the admin dashboard at `/admin` to:
- View all questionnaire submissions
- Filter submissions by service type
- View detailed submission data
- Export data

**Note**: You need to be logged in as an admin user to access the dashboard.

## 📧 Email Configuration

The application uses Resend for email notifications. To set up:

1. Sign up at [resend.com](https://resend.com)
2. Get your API key
3. Add it to `.env` as `RESEND_API_KEY`
4. Configure `NEXT_PUBLIC_NOTIFICATION_EMAIL` with your notification email

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- AWS Amplify
- DigitalOcean App Platform

**Important**: Update `DATABASE_URL` to use a production database (PostgreSQL recommended) instead of SQLite.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run create-admin` - Create admin user

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary. All rights reserved.

## 👥 Support

For support, email jtech0576@gmail.com or open an issue in the repository.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [Radix UI](https://www.radix-ui.com/)
- Icons from [Lucide](https://lucide.dev/)
- Styling with [Tailwind CSS](https://tailwindcss.com/)

---

Made with ❤️ by JDBrandify Creative Studio

