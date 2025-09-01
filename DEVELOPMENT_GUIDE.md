# 📊 Next.js Dashboard Application

A complete dashboard application built with Next.js 15, featuring authentication, invoice management, data visualization, and modern web development best practices.

## 🌟 Features

- **Dashboard Analytics** - Revenue charts, statistics cards, latest invoices
- **Invoice Management** - Full CRUD operations (Create, Read, Update, Delete)
- **Search & Pagination** - Search invoices with debounced input and pagination
- **Authentication** - Login/logout with route protection
- **Error Handling** - Comprehensive error boundaries and 404 pages
- **Accessibility** - ARIA labels, form validation, keyboard navigation
- **Performance** - Streaming UI, Suspense boundaries, optimized loading
- **SEO** - Complete metadata implementation for all pages
- **Responsive Design** - Works on all screen sizes

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Bibekadhikari77/Dashboard-in-next.js.git
   cd Dashboard-in-next.js/nextjs-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Access the application**
   - Open http://localhost:3000 in your browser
   - You'll be redirected to the login page

### Login Credentials
```
Email: user@nextmail.com
Password: 123456
```

## 📚 Development Guide: Step-by-Step Tutorial

This application was built following the official Next.js Learn tutorial. Here's how to develop it from scratch:

### Chapter 1: Getting Started
```bash
# Create new Next.js project
npx create-next-app@latest nextjs-dashboard --typescript --tailwind --eslint

# Navigate to project
cd nextjs-dashboard

# Start development server
npm run dev
```

### Chapter 2: CSS Styling
- Set up Tailwind CSS (already configured in create-next-app)
- Create global styles in `app/ui/global.css`
- Add custom fonts using `next/font`

### Chapter 3: Optimizing Fonts and Images
```bash
# Install font packages
npm install @next/font
```
- Add custom fonts (Inter, Lusitana)
- Optimize images with Next.js Image component
- Configure font loading strategies

### Chapter 4: Creating Layouts and Pages
- Create root layout (`app/layout.tsx`)
- Add dashboard layout (`app/dashboard/layout.tsx`)
- Create page components with proper routing

### Chapter 5: Navigating Between Pages
- Implement navigation with `next/link`
- Create navigation components
- Add active link highlighting

### Chapter 6: Setting Up Your Database
```bash
# Install database packages
npm install @vercel/postgres
```
- Configure PostgreSQL database
- Set up environment variables
- Create database schema

### Chapter 7: Fetching Data
- Create data fetching functions
- Implement server-side data loading
- Handle database connections

### Chapter 8: Static and Dynamic Rendering
- Understand rendering strategies
- Implement static generation
- Add dynamic routes

### Chapter 9: Streaming
- Add loading UI with Suspense
- Implement streaming responses
- Create skeleton components

### Chapter 10: Partial Prerendering (PPR)
```bash
# Enable experimental PPR
# Add to next.config.js:
experimental: {
  ppr: 'incremental',
}
```

### Chapter 11: Adding Search and Pagination
```bash
# Install search utilities
npm install use-debounce
```
- Implement search functionality
- Add debounced search input
- Create pagination component

### Chapter 12: Mutating Data
```bash
# Install form validation
npm install zod
```
- Create Server Actions
- Implement form handling
- Add form validation with Zod

### Chapter 13: Handling Errors
- Create error boundaries
- Add 404 pages
- Implement error handling

### Chapter 14: Improving Accessibility
- Add ARIA labels
- Implement form validation
- Enhance keyboard navigation

### Chapter 15: Adding Authentication
```bash
# Install authentication (optional)
npm install next-auth@beta --legacy-peer-deps
```
- Set up authentication system
- Create login/logout functionality
- Protect routes with middleware

### Chapter 16: Adding Metadata
- Configure SEO metadata
- Add page-specific titles
- Optimize social sharing

### Chapter 17: Next Steps and Deployment
- Prepare for production
- Fix TypeScript errors
- Deploy to Vercel

## 🛠 Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL (with fallback to placeholder data)
- **Authentication**: Custom session-based auth
- **Form Validation**: Zod
- **Icons**: Heroicons
- **Performance**: Turbopack (dev), Suspense, Streaming

## 📁 Project Structure

```
nextjs-dashboard/
├── app/
│   ├── dashboard/
│   │   ├── customers/
│   │   ├── invoices/
│   │   │   ├── create/
│   │   │   ├── [id]/
│   │   │   │   └── edit/
│   │   │   ├── error.tsx
│   │   │   └── not-found.tsx
│   │   ├── loading.tsx
│   │   └── page.tsx
│   ├── lib/
│   │   ├── actions.ts        # Server Actions
│   │   ├── data.ts          # Data fetching
│   │   ├── definitions.ts   # TypeScript types
│   │   └── utils.ts         # Utility functions
│   ├── ui/
│   │   ├── dashboard/       # Dashboard components
│   │   ├── invoices/        # Invoice components
│   │   └── ...
│   ├── login/
│   │   └── page.tsx
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── middleware.ts            # Route protection
├── auth.config.ts           # Auth configuration
└── package.json
```

## 🎯 Key Features Explained

### 1. Dashboard Analytics
- **Revenue Chart**: Interactive chart showing monthly revenue
- **Statistics Cards**: Key metrics (customers, invoices, revenue)
- **Latest Invoices**: Recent invoice activity

### 2. Invoice Management
- **Create Invoice**: Form with customer selection and validation
- **Edit Invoice**: Update existing invoices
- **Delete Invoice**: Remove invoices with confirmation
- **Search**: Find invoices by customer name, email, or amount
- **Pagination**: Navigate through large datasets

### 3. Authentication System
- **Login Page**: Email/password authentication
- **Session Management**: Cookie-based sessions
- **Route Protection**: Middleware guards protected routes
- **Logout**: Clear session and redirect

### 4. Error Handling
- **Error Boundaries**: Catch and display errors gracefully
- **404 Pages**: Custom not-found pages
- **Form Validation**: Client and server-side validation
- **Loading States**: Skeleton UI while loading

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 🔧 Environment Variables

Create a `.env` file with:
```
# Database (optional - app works with placeholder data)
POSTGRES_URL=your_postgres_url

# Authentication
AUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000

# Database control
ENABLE_DATABASE=false
```

## 📝 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Kill process on port 3000
   npx kill-port 3000
   ```

2. **Database connection errors**
   - Set `ENABLE_DATABASE=false` in `.env`
   - Application works with placeholder data

3. **Authentication not working**
   - Check credentials: `user@nextmail.com` / `123456`
   - Clear browser cookies
   - Restart development server

4. **Build errors**
   ```bash
   # Clean Next.js cache
   rm -rf .next
   npm run dev
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js Learn Tutorial](https://nextjs.org/learn)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built following the official [Next.js Learn Dashboard Tutorial](https://nextjs.org/learn)
- UI components inspired by modern dashboard designs
- Icons by [Heroicons](https://heroicons.com/)

---

**Happy Coding! 🚀**

For questions or support, please open an issue in the GitHub repository.
