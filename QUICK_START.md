# 🚀 Saathi - Quick Start Guide

## ✅ Project Status
Your Next.js backend for the Saathi interview platform with **Clerk Authentication** is fully set up!

- 🟢 Development ready
- 📦 All dependencies installed
- 🏗️ Project structure complete
- 📝 Documentation ready
- 🔧 TypeScript configured
- 🎨 Tailwind CSS configured
- 🗄️ Prisma ORM configured
- 🔐 Clerk authentication integrated

## 🎯 What You Have

### Backend Features
✅ Clerk authentication (production-ready)  
✅ Interview management (CRUD)  
✅ Question bank system  
✅ Interview sessions tracking  
✅ Response management  
✅ Analytics dashboard  
✅ Rate limiting  
✅ Error handling  
✅ Request validation  
✅ Logging system  
✅ Webhook for user synchronization  

### API Endpoints
- Authentication: Handled by Clerk (sign-in/sign-up pages)
- Interviews: `/api/interviews/*`
- Questions: `/api/questions/*`
- Sessions: `/api/sessions/*`
- Health: `/api/health`
- Webhook: `/api/webhooks/clerk`

## 📋 Before You Start

### 1. Set Up Clerk (Required for Authentication)

**Create Clerk Account:**
1. Go to [clerk.com](https://clerk.com) and sign up
2. Create a new application
3. Choose "Next.js" as framework

**Get API Keys:**
From Clerk dashboard, copy:
- Publishable Key (starts with `pk_test_` or `pk_live_`)
- Secret Key (starts with `sk_test_` or `sk_live_`)

**Update Environment Variables:**
```bash
# Edit .env file
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
CLERK_SECRET_KEY=sk_test_your_key_here
```

### 2. Set Up Database (Required)
You need PostgreSQL running. Choose one option:

**Option A: Local PostgreSQL**
```bash
# macOS with Homebrew
brew install postgresql@14
brew services start postgresql@14
createdb saathi
```

**Option B: Docker**
```bash
docker run --name saathi-postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=saathi -p 5432:5432 -d postgres:14
```

**Option C: Cloud (Recommended)**
- [Supabase](https://supabase.com/) (free tier)
- [Railway](https://railway.app/) (free tier)
- [Neon](https://neon.tech/) (free tier)

**Configure Database:**
Update `.env` with your database URL:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/saathi"
```

### 3. Initialize Database
```bash
npx prisma generate
npx prisma db push
```

## 🏃 Running the Project

### Development Mode
```bash
npm run dev
```
Server runs at: http://localhost:3000

### Test Authentication
1. Visit http://localhost:3000
2. Click "Sign Up" to create account
3. Fill in your details
4. You're authenticated!

## 🔧 Set Up Clerk Webhook (Important!)

For user data to sync to your database, set up webhooks:

### Local Development (Using ngrok)
```bash
# Install ngrok
brew install ngrok

# Start your dev server
npm run dev

# In another terminal, expose your local server
ngrok http 3000

# Copy the https URL (e.g., https://abc123.ngrok.io)
```

### Add Webhook in Clerk Dashboard
1. Go to [Clerk Dashboard](https://dashboard.clerk.com)
2. Navigate to **Webhooks**
3. Click **Add Endpoint**
4. Enter: `https://your-ngrok-url.ngrok.io/api/webhooks/clerk`
5. Subscribe to events:
   - `user.created`
   - `user.updated`
   - `user.deleted`
6. Copy the webhook secret
7. Add to `.env`: `CLERK_WEBHOOK_SECRET=whsec_xxxxx`

## 🧪 Testing the API

### 1. Health Check (Public)
```bash
curl http://localhost:3000/api/health
```

### 2. Sign Up
Visit: http://localhost:3000/sign-up

### 3. Sign In
Visit: http://localhost:3000/sign-in

### 4. Test Protected Routes
After signing in, your browser will have session cookies. You can test API endpoints:

```bash
# Using browser (already authenticated)
# Just visit: http://localhost:3000/api/interviews

# Or use curl with cookies
curl http://localhost:3000/api/interviews \
  -H "Cookie: your-session-cookie"
```

## 📚 Documentation

- **[README.md](README.md)** - Complete project documentation
- **[API_DOCS.md](API_DOCS.md)** - Full API reference
- **[CLERK_MIGRATION.md](CLERK_MIGRATION.md)** - Clerk authentication guide
- **[Clerk Docs](https://clerk.com/docs)** - Official Clerk documentation

## 🔧 Common Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# Open Prisma Studio
npx prisma studio

# View database migrations
npx prisma migrate dev
```

## 📁 Important Files

```
.env                  - Environment variables (configure this!)
prisma/schema.prisma  - Database schema
src/app/api/          - All API routes
src/lib/              - Utilities (auth, validation, etc.)
package.json          - Dependencies and scripts
```

## 🐛 Troubleshooting

### Server won't start
- Check if port 3000 is available
- Run `npm install` to ensure dependencies are installed
- Check `.env` file exists

### Database errors
- Verify PostgreSQL is running
- Check DATABASE_URL in `.env`
- Run `npx prisma generate`
- Run `npx prisma db push`

### Build errors
- Run `npm install` to update dependencies
- Delete `.next` folder and rebuild
- Check TypeScript errors with `npm run lint`

## 🎨 Project Structure

```
Saathi/
├── src/
│   ├── app/
│   │   ├── api/              # API routes
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.tsx          # Home page
│   │   └── globals.css       # Global styles
│   ├── lib/
│   │   ├── auth.ts           # Authentication
│   │   ├── errors.ts         # Error handling
│   │   ├── logger.ts         # Logging
│   │   ├── prisma.ts         # Database client
│   │   ├── rate-limit.ts     # Rate limiting
│   │   └── validations.ts    # Input validation
│   ├── types/
│   │   └── index.ts          # TypeScript types
│   └── middleware.ts         # Request middleware
├── prisma/
│   └── schema.prisma         # Database schema
├── logs/                     # Application logs
├── README.md
├── API_DOCS.md
└── package.json
```

## 🚀 Next Steps

1. ✅ **Database Setup** - Configure PostgreSQL and run migrations
2. ⬜ **Test API** - Use curl or Postman to test endpoints
3. ⬜ **Add Features** - Implement AI-powered feedback
4. ⬜ **Build Frontend** - Create React/Next.js frontend
5. ⬜ **Add Tests** - Write unit and integration tests
6. ⬜ **Deploy** - Deploy to Vercel, Railway, or AWS

## 🔗 Useful Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 💡 Tips

- Use Prisma Studio for easy database management
- Check logs in `logs/` directory for debugging
- API is rate-limited to 100 requests per 15 minutes
- All authenticated routes require Bearer token
- See API_DOCS.md for complete endpoint reference

## ✨ Key Improvements Over Original

This backend fixes several issues from the original project:

1. ✅ Proper authentication system
2. ✅ Type-safe database queries
3. ✅ Comprehensive error handling
4. ✅ Rate limiting protection
5. ✅ Input validation
6. ✅ Security headers
7. ✅ Logging system
8. ✅ Clean API architecture
9. ✅ Full TypeScript support
10. ✅ Production-ready code

---

**Happy Coding! 🎉**

If you have any questions, check the documentation or the code comments.
