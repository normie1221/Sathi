# Saathi - AI Interview Practice Platform

A comprehensive Next.js backend application for an AI-powered interview practice platform with robust authentication, real-time features, and advanced analytics.

## 🚀 Features

### Core Functionality
- **User Authentication**: Clerk authentication with secure session management
- **Interview Management**: Create, update, and manage interview sessions
- **Question Bank**: Comprehensive question repository with filtering
- **Real-time Sessions**: Live interview session tracking
- **Analytics Dashboard**: Track performance metrics and progress
- **Response Management**: Submit and evaluate interview responses

### Technical Improvements Over Original Project

#### ✅ Fixed Issues
1. **Authentication System**: Integrated Clerk for secure, production-ready authentication
2. **API Architecture**: RESTful API design with proper route organization
3. **Database Integration**: PostgreSQL with Prisma ORM for type-safe queries
4. **Error Handling**: Comprehensive error handling with custom error classes
5. **Rate Limiting**: Protection against API abuse with configurable limits
6. **Logging System**: Winston logger for monitoring and debugging
7. **Input Validation**: Zod schemas for request validation
8. **Security**: Middleware with security headers and CORS handling
9. **Type Safety**: Full TypeScript implementation
10. **Scalable Structure**: Modular architecture for easy maintenance

## 📋 Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- Redis (optional, for advanced rate limiting)

## 🛠️ Installation

1. **Clone and Navigate**
   ```bash
   cd Saathi
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   ```

4. **Configure Environment Variables**
   Edit `.env` with your configuration:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/saathi"
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your-clerk-publishable-key"
   CLERK_SECRET_KEY="your-clerk-secret-key"
   CLERK_WEBHOOK_SECRET="your-webhook-secret"
   NODE_ENV="development"
   ```

5. **Database Setup**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

6. **Run Development Server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
Saathi/
├── src/
│   ├── app/
│   │   ├── api/                  # API routes
│   │   │   ├── auth/            # Authentication endpoints
│   │   │   ├── interviews/      # Interview management
│   │   │   ├── questions/       # Question management
│   │   │   ├── sessions/        # Session management
│   │   │   └── health/          # Health check
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── lib/
│   │   ├── auth.ts              # Authentication utilities
│   │   ├── errors.ts            # Error handling
│   │   ├── logger.ts            # Winston logger
│   │   ├── prisma.ts            # Database client
│   │   ├── rate-limit.ts        # Rate limiting
│   │   └── validations.ts       # Zod schemas
│   └── middleware.ts            # Request middleware
├── prisma/
│   └── schema.prisma            # Database schema
├── logs/                         # Application logs
├── .env.example
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication
Authentication is handled by Clerk. Users sign in via Clerk's UI components.
- Sign-in page: `/sign-in`
- Sign-up page: `/sign-up`
- Webhook for user sync: `POST /api/webhooks/clerk`

### Interviews
- `GET /api/interviews` - List all interviews (with filters)
- `POST /api/interviews` - Create new interview
- `GET /api/interviews/[id]` - Get interview details
- `PATCH /api/interviews/[id]` - Update interview
- `DELETE /api/interviews/[id]` - Delete interview
- `POST /api/interviews/[id]/start` - Start interview session

### Questions
- `GET /api/questions` - List questions (with filters)
- `POST /api/questions` - Create new question

### Sessions
- `GET /api/sessions` - List user sessions with analytics
- `POST /api/sessions/[sessionId]/responses` - Submit response
- `POST /api/sessions/[sessionId]/complete` - Complete session

### Health
- `GET /api/health` - API health check

## 🔒 Authentication

Authentication is handled by Clerk. All protected routes automatically require authentication via Clerk middleware. Users must be signed in through Clerk's authentication UI.

## 📊 Database Schema

The application uses the following main models:
- **User**: User accounts with authentication
- **Interview**: Interview templates
- **Question**: Question bank
- **InterviewSession**: Active interview sessions
- **Response**: User responses to questions

See [prisma/schema.prisma](prisma/schema.prisma) for complete schema.

## 🧪 Testing API

### Register User
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Create Interview (requires auth)
```bash
curl -X POST http://localhost:3000/api/interviews \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-token>" \
  -d '{
    "title": "Senior Developer Interview",
    "type": "TECHNICAL",
    "difficulty": "HARD",
    "duration": 60
  }'
```

## 🔧 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npx prisma studio` - Open Prisma Studio (database GUI)
- `npx prisma generate` - Generate Prisma Client
- `npx prisma db push` - Push schema to database

## 🌟 Key Improvements

1. **Robust Error Handling**: Custom error classes with proper HTTP status codes
2. **Type Safety**: Full TypeScript with Prisma-generated types
3. **Security**: JWT authentication, password hashing, rate limiting, security headers
4. **Logging**: Comprehensive logging with Winston
5. **Validation**: Request validation with Zod schemas
6. **Database**: Type-safe queries with Prisma ORM
7. **Scalability**: Modular architecture with separation of concerns
8. **Developer Experience**: Clear API structure and comprehensive documentation

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | Required |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key | Required |
| `CLERK_SECRET_KEY` | Clerk secret key | Required |
| `CLERK_WEBHOOK_SECRET` | Clerk webhook secret | Required |
| `REDIS_URL` | Redis connection string | Optional |
| `API_RATE_LIMIT` | Rate limit per window | 100 |
| `API_RATE_LIMIT_WINDOW` | Rate limit window (seconds) | 900 |
| `NODE_ENV` | Environment | development |

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Docker
```bash
docker build -t saathi .
docker run -p 3000:3000 saathi
```

## 📚 Next Steps

- [ ] Add AI-powered feedback using OpenAI/Anthropic APIs
- [ ] Implement real-time interview sessions with WebSockets
- [ ] Add video/audio recording capabilities
- [ ] Implement advanced analytics dashboard
- [ ] Add email notifications
- [ ] Create frontend interface
- [ ] Add comprehensive test suite
- [ ] Implement CI/CD pipeline

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🆘 Support

For issues and questions, please open an issue on GitHub.

---

**Built with ❤️ using Next.js, TypeScript, Prisma, and PostgreSQL**
# Sathi
