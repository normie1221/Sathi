# Saathi API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication

Authentication is handled by **Clerk**. All protected endpoints automatically verify authentication through Clerk middleware.

### Getting Started with Clerk
1. Sign up at [clerk.com](https://clerk.com)
2. Create a new application
3. Get your API keys from the dashboard
4. Add keys to `.env` file

### Authentication Flow
- Users sign in via Clerk's UI: `/sign-in`
- Users sign up via Clerk's UI: `/sign-up`
- Sessions are automatically managed by Clerk
- All API routes are protected by default (except public routes)

---

## Endpoints

### Health Check

#### GET /health
Check API status (Public route).

**Response:**
```json
{
  "status": "ok",
  "message": "Saathi API is running",
  "timestamp": "2026-01-15T10:30:00.000Z",
  "version": "1.0.0"
}
```

---

### Webhooks

#### POST /webhooks/clerk
Clerk webhook for user synchronization. This endpoint syncs user data from Clerk to your database.

**Headers:**
```
svix-id: <webhook-id>
svix-timestamp: <timestamp>
svix-signature: <signature>
```

**Events Handled:**
- `user.created` - Creates user in database
- `user.updated` - Updates user information
- `user.deleted` - Removes user from database

---

### Interviews

#### GET /interviews
Get all interviews for the authenticated user.

**Query Parameters:**
- `type` (optional): Filter by interview type (TECHNICAL, BEHAVIORAL, SYSTEM_DESIGN, CODING)
- `difficulty` (optional): Filter by difficulty (EASY, MEDIUM, HARD)

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "interviews": [
    {
      "id": "uuid",
      "title": "Senior Developer Interview",
      "description": "Interview for senior position",
      "type": "TECHNICAL",
      "difficulty": "HARD",
      "duration": 60,
      "isActive": true,
      "createdAt": "2026-01-15T10:30:00.000Z",
      "updatedAt": "2026-01-15T10:30:00.000Z",
      "_count": {
        "questions": 5
      }
    }
  ]
}
```
Authentication:** Required (automatic via Clerk)
**Headers:**
```
Authorization: Bearer <token>
``Authentication:** Required (automatic via Clerk)json
{
  "title": "Senior Developer Interview",
  "description": "Interview for senior position",
  "type": "TECHNICAL",
  "difficulty": "HARD",
  "duration": 60
}
```

**Response:**
```json
{
  "message": "Interview created successfully",
  "interview": {
    "id": "uuid",
    "title": "Senior Developer Interview",
    "type": "TECHNICAL",
    "difficulty": "HARD",
    "duration": 60
  }
}
```

#### GET /interviews/[id]
Get specific interview details.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "interview": {
    "id": "uuid",
    "title": "Senior Developer Interview",
    "type": "TECHNICAL",
    "questions": [
      {
        "id": "uuid",
        "order": 1,
        "question": {
          "id": "uuid",
          "text": "Explain closures in JavaScript",
          "type": "TECHNICAL",
          "difficulty": "MEDIUM"
        }
      }
    ]
  }
}
```

#### PATCH /interviews/[id]
Update interview details.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "Updated Title",
  "isActive": false
}
```

#### DELETE /interviews/[id]
Delete an interview.

**Headers:**
```
Authorization: Bearer <token>
```

---

### Interview Sessions

#### POST /interviews/[id]/start
Start an interview session.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "message": "Interview session started",
  "session": {
    "id": "uuid",
    "userId": "uuid",
    "interviewId": "uuid",
    "status": "IN_PROGRESS",
    "startedAt": "2026-01-15T10:30:00.000Z",
    "interview": {
      "title": "Senior Developer Interview",
      "questions": []
    }
  }
}
```

#### GET /sessions
Get all sessions for authenticated user with analytics.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "sessions": [],
  "stats": {
    "totalSessions": 10,
    "completedSessions": 7,
    "inProgressSessions": 1,
    "averageScore": 85.5
  }
}
```

#### POST /sessions/[sessionId]/responses
Submit a response to a question.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "interviewId": "uuid",
  "questionId": "uuid",
  "answer": "Closures are functions that have access to variables from an outer function...",
  "timeSpent": 120
}
```

**Response:**
```json
{
  "message": "Response submitted successfully",
  "response": {
    "id": "uuid",
    "answer": "...",
    "timeSpent": 120
  }
}
```

#### POST /sessions/[sessionId]/complete
Complete an interview session.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "message": "Interview session completed",
  "session": {
    "id": "uuid",
    "status": "COMPLETED",
    "completedAt": "2026-01-15T11:30:00.000Z",
    "score": 85.5,
    "feedback": "Interview completed successfully"
  }
}
```

---

### Questions

#### GET /questions
Get all questions.

**Query Parameters:**
- `type` (optional): Filter by type
- `difficulty` (optional): Filter by difficulty

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "questions": [
    {
      "id": "uuid",
      "text": "Explain closures",
      "type": "TECHNICAL",
      "difficulty": "MEDIUM",
      "rubric": ["Clear explanation", "Examples provided"]
    }
  ]
}
```

#### POST /questions
Create a new question.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "text": "Explain closures in JavaScript",
  "type": "TECHNICAL",
  "difficulty": "MEDIUM",
  "expectedAnswer": "A closure is a function...",
  "rubric": ["Clear explanation", "Examples provided"]
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "error": "Error message",
  "details": []
}
```

### Common Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request / Validation Error
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict (e.g., user already exists)
- `429` - Too Many Requests (rate limit)
- `500` - Internal Server Error

## Rate Limiting

API is rate-limited to 100 requests per 15 minutes per IP address.

## Data Types

### InterviewType
- `TECHNICAL`
- `BEHAVIORAL`
- `SYSTEM_DESIGN`
- `CODING`

### Difficulty
- `EASY`
- `MEDIUM`
- `HARD`

### SessionStatus
- `IN_PROGRESS`
- `COMPLETED`
- `ABANDONED`

### Role
- `USER`
- `ADMIN`
