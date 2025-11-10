# Techverse 2026 - Event Management System

A full-stack web application for Pakistan's premier technology event, built with Next.js 14, Supabase, and modern web technologies.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Shadcn UI
- **Authentication**: Supabase Auth with email/password and magic link
- **Database**: PostgreSQL with Supabase (users, modules, registrations, certificates)
- **File Uploads**: Cloudinary integration for payment receipts and certificates
- **Email Notifications**: SendGrid integration for transactional emails
- **Admin Panel**: Comprehensive dashboard for managing registrations, content, teams, and sponsors
- **Certificate Generation**: Automated certificate creation using Sharp and Node.js
- **Responsive Design**: Mobile-first design with beautiful UI components

## 🏗️ Architecture

### Frontend (Next.js)
- **Home Page**: Hero section, countdown timer, stats, sponsors preview, team preview
- **Modules Page**: Display 16 competition modules with registration buttons
- **Registration Portal**: Multi-step form with file uploads and team member management
- **User Dashboard**: View registrations, download certificates
- **Admin Panel**: Manage registrations, CMS content, teams, sponsors, certificates
- **Additional Pages**: About, Team, Rules, Schedule, Sponsors, Contact

### Backend (Supabase)
- **Database Tables**:
  - `users`: User profiles and authentication
  - `modules`: Competition modules (16 total)
  - `registrations`: User registrations with payment proof
  - `certificates`: Generated certificates
  - `teams`: Leadership team members
  - `sponsors`: Event sponsors and partners
  - `content`: CMS content management
  - `audit_logs`: System audit trail

### Security
- Row Level Security (RLS) policies
- Admin role-based access control
- Secure file uploads with Cloudinary
- Input validation with Zod schemas

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 19, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Supabase (PostgreSQL, Auth, Storage, Edge Functions)
- **File Storage**: Cloudinary
- **Email**: SendGrid
- **Image Processing**: Sharp
- **Forms**: React Hook Form + Zod validation
- **Deployment**: Vercel (frontend) + Supabase (backend)

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account
- Cloudinary account
- SendGrid account
- Vercel account (for deployment)

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd techverse-2026
npm install
```

### 2. Environment Variables

Create `.env.local` file:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# SendGrid
SENDGRID_API_KEY=your_sendgrid_api_key

# Optional: OpenAI (for Supabase AI features)
OPENAI_API_KEY=your_openai_api_key
```

### 3. Supabase Setup

#### Initialize Supabase locally:
```bash
npx supabase init
npx supabase start
```

#### Deploy database schema:
```bash
# Apply migrations
npx supabase db push

# Seed initial data
npx supabase db seed
```

#### Or connect to remote Supabase:
Update your `.env.local` with production Supabase credentials.

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
techverse-2026/
├── app/                          # Next.js App Router
│   ├── admin/                    # Admin panel pages
│   ├── dashboard/                # User dashboard
│   ├── modules/                  # Modules listing
│   ├── register/                 # Registration form
│   ├── team/                     # Team page
│   ├── about/                    # About page
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/                   # Reusable components
│   ├── ui/                       # Shadcn UI components
│   ├── navigation.tsx            # Main navigation
│   └── footer.tsx                # Site footer
├── lib/                          # Utility libraries
│   ├── supabase.ts               # Supabase client
│   ├── auth-context.tsx          # Authentication context
│   ├── certificate-generator.ts  # Certificate generation
│   └── utils.ts                  # Helper functions
├── supabase/                     # Supabase configuration
│   ├── config.toml               # Supabase config
│   ├── migrations/               # Database migrations
│   └── seed.sql                  # Seed data
├── types/                        # TypeScript types
│   └── supabase.ts               # Generated Supabase types
└── public/                       # Static assets
```

## 🗄️ Database Schema

### Core Tables

```sql
-- Users (extends auth.users)
CREATE TABLE users (
    id UUID REFERENCES auth.users(id),
    full_name TEXT NOT NULL,
    cnic TEXT NOT NULL UNIQUE,
    phone TEXT NOT NULL,
    roll_no TEXT,
    university TEXT NOT NULL,
    role user_role DEFAULT 'user'
);

-- Modules
CREATE TABLE modules (
    id SERIAL PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    fee INTEGER NOT NULL DEFAULT 0,
    team_size_min INTEGER NOT NULL DEFAULT 1,
    team_size_max INTEGER NOT NULL DEFAULT 1
);

-- Registrations
CREATE TABLE registrations (
    id SERIAL PRIMARY KEY,
    reg_uid TEXT NOT NULL UNIQUE,
    user_id UUID REFERENCES users(id),
    module_id INTEGER REFERENCES modules(id),
    team_members JSONB DEFAULT '[]',
    payment_amount INTEGER NOT NULL,
    payment_proof_url TEXT,
    status registration_status DEFAULT 'pending'
);
```

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npx supabase start   # Start local Supabase
npx supabase stop    # Stop local Supabase
npx supabase db push # Push migrations to remote
npx supabase gen types typescript # Generate types
```

## 🚀 Deployment

### Vercel (Frontend)

1. **Connect Repository**
   - Sign up/login to [Vercel](https://vercel.com)
   - Click "New Project" and import your GitHub repository
   - Configure project settings

2. **Environment Variables**
   Add these environment variables in Vercel dashboard:

   ```bash
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

   # SendGrid Email Service
   SENDGRID_API_KEY=your_sendgrid_api_key
   SENDGRID_FROM_EMAIL=noreply@techverse2026.pk

   # Application URLs
   NEXT_PUBLIC_APP_URL=https://your-vercel-app.vercel.app

   # Optional: Cloudinary (if using file uploads)
   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```

3. **Deploy**
   - Vercel will automatically deploy on every push to main branch
   - Monitor deployment status in Vercel dashboard
   - Access your live application at the provided URL

### Supabase (Backend)

1. **Create Supabase Project**
   - Go to [Supabase Dashboard](https://supabase.com/dashboard)
   - Create a new project
   - Note down your project URL and API keys

2. **Database Setup**
   ```bash
   # Connect to your Supabase project
   npx supabase link --project-ref your-project-ref

   # Push migrations
   npx supabase db push

   # Seed initial data
   npx supabase db seed
   ```

3. **Configure Authentication**
   - Go to Authentication > Settings in Supabase dashboard
   - Configure site URL: `https://your-vercel-app.vercel.app`
   - Configure redirect URLs for auth callbacks

4. **Storage Setup** (if using file uploads)
   - Create storage buckets for payment proofs and certificates
   - Configure RLS policies for secure access

### Domain Configuration

1. **Custom Domain** (Optional)
   - Go to Vercel project settings
   - Add your custom domain
   - Configure DNS records as instructed

2. **SSL Certificate**
   - Vercel provides automatic SSL certificates
   - No additional configuration needed

### Post-Deployment Checklist

- [ ] Test user registration flow
- [ ] Verify email notifications
- [ ] Test admin panel functionality
- [ ] Check responsive design on mobile
- [ ] Verify payment upload functionality
- [ ] Test certificate generation (if implemented)
- [ ] Confirm all environment variables are set
- [ ] Update any hardcoded URLs to production URLs

## 📧 Email Templates

The application includes email automation for:
- Registration confirmation (pending)
- Approval notification (with certificate link)
- Rejection notification (with reason)
- Event reminders (1 week before)

## 🏆 Certificate Generation

Certificates are generated using:
- Sharp for image processing
- Custom SVG text overlays
- Cloudinary for storage and delivery
- Template-based design with participant details

## 🔐 Security Features

- Row Level Security (RLS) on all tables
- Admin-only access to sensitive operations
- Secure file upload validation
- Input sanitization and validation
- Audit logging for admin actions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions:
- Email: info@techverse2026.pk
- GitHub Issues: [Create an issue](https://github.com/your-repo/issues)

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org)
- UI components from [Shadcn UI](https://ui.shadcn.com)
- Database powered by [Supabase](https://supabase.com)
- File storage by [Cloudinary](https://cloudinary.com)
- Email service by [SendGrid](https://sendgrid.com)
