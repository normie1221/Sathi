# Saathi Frontend Documentation

## 🎨 Overview

The Saathi frontend is a modern, responsive web application built with Next.js 15, featuring a beautiful UI designed for practicing interviews with AI-powered feedback.

## 📱 Pages & Features

### 1. Landing Page (`/`)
**Features:**
- Hero section with gradient design
- Feature showcase grid (6 key features)
- Call-to-action sections
- Auto-redirects authenticated users to dashboard

**Key Components:**
- Video Practice
- AI Feedback
- Smart Questions
- Progress Tracking
- Secure & Private
- Custom Interviews

### 2. Dashboard (`/dashboard`)
**Features:**
- Welcome message with user context
- Quick action cards (Create Interview, Start Interview, Question Bank)
- Statistics overview (4 stat cards):
  - Total Interviews
  - Completed Sessions
  - Questions Created
  - Average Score
- Recent activity timeline
- Protected route (requires authentication)

**Color Coding:**
- Purple/Blue gradient for primary actions
- Clean white cards with hover effects
- Icon-based visual indicators

### 3. Interviews Page (`/interviews`)
**Features:**
- List view of all interviews
- Create new interview button
- Empty state with call-to-action
- Interview cards showing:
  - Title and description
  - Duration and question count
  - Start and Edit buttons
- Filter and search capabilities (planned)

**Actions:**
- Create Interview → `/interviews/create`
- Start Interview → `/interviews/[id]/start`
- Edit Interview → `/interviews/[id]/edit`

### 4. Create Interview (`/interviews/create`)
**Form Fields:**
- **Title** (required): Interview name
- **Description** (required): Detailed description
- **Type** (required): TECHNICAL, BEHAVIORAL, SYSTEM_DESIGN, CODING
- **Duration** (required): 15-180 minutes
- **Difficulty** (required): EASY, MEDIUM, HARD

**Validation:**
- Client-side validation for all fields
- Server-side validation with Zod schemas
- Error handling with user feedback

### 5. Interview Session (`/interviews/[id]/start`)
**Features:**
- Pre-interview setup screen with tips
- Live webcam feed with video preview
- Real-time recording using MediaRecorder API
- Question display with type indicator
- Timer countdown for each question
- Progress indicator (question X of Y)
- Video/Audio toggle controls
- Navigation controls (Next, Complete, End)

**Recording Features:**
- WebRTC integration for camera/microphone
- Video recording in WebM format
- Recording indicator with animated dot
- Manual audio/video mute controls
- Automatic recording start/stop per question

**Question Flow:**
1. Show question text
2. Start timer and recording
3. User answers
4. Click "Next Question" or "Complete Interview"
5. Auto-stop recording
6. Move to next question or completion screen

### 6. Session Complete (`/sessions/complete`)
**Features:**
- Success confirmation message
- Summary of completed interview
- Quick action cards:
  - View Analytics
  - Review Recording
- Navigation options:
  - View All Sessions
  - Start Another Interview

### 7. Sessions List (`/sessions`)
**Features:**
- List of all practice sessions
- Session cards showing:
  - Interview title
  - Date and duration
  - Question count
  - Status (COMPLETED, IN_PROGRESS, CANCELLED)
  - Score percentage (if evaluated)
- Empty state for new users
- View Details button for each session

### 8. Questions Page (`/questions`)
**Features:**
- Question bank listing
- Search bar for filtering
- Type and difficulty filters
- Create new question button
- Question cards showing:
  - Type badge (color-coded)
  - Difficulty badge (color-coded)
  - Question text
  - Expected answer preview
  - Edit and Delete actions

**Filter Options:**
- **Type**: All, Technical, Behavioral, System Design, Coding
- **Difficulty**: All, Easy, Medium, Hard

### 9. Create Question (`/questions/create`)
**Form Fields:**
- **Question** (required): Question text (min 10 chars)
- **Type** (required): TECHNICAL, BEHAVIORAL, SYSTEM_DESIGN, CODING
- **Difficulty** (required): EASY, MEDIUM, HARD
- **Expected Answer** (optional): Sample answer or key points
- **Time Limit** (required): 30-600 seconds
- **Tags** (optional): Comma-separated tags

## 🎨 Design System

### Color Palette
```css
Primary Gradient: purple-600 (#9333EA) → blue-600 (#2563EB)
Success: green-600 (#16A34A)
Warning: yellow-600 (#CA8A04)
Error: red-600 (#DC2626)
Gray Scale: gray-50 to gray-900
```

### Typography
- **Headlines**: Bold, 2xl-5xl sizes
- **Body**: Regular, base-lg sizes
- **Labels**: Medium weight, sm size
- **Font**: System font stack with antialiasing

### Component Patterns

#### Buttons
```tsx
// Primary Action
className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg"

// Secondary Action
className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg"

// Danger Action
className="text-red-600 hover:bg-red-50 px-6 py-3 rounded-lg"
```

#### Cards
```tsx
// Standard Card
className="bg-white rounded-lg shadow-md hover:shadow-xl p-6"

// Gradient Card
className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-6 text-white"
```

#### Badges
```tsx
// Status Badge (dynamic colors)
className="px-3 py-1 rounded-full text-sm font-medium"
- TECHNICAL: bg-blue-100 text-blue-700
- BEHAVIORAL: bg-green-100 text-green-700
- SYSTEM_DESIGN: bg-purple-100 text-purple-700
- CODING: bg-yellow-100 text-yellow-700
```

## 🧩 Components

### Navbar (`/components/Navbar.tsx`)
**Features:**
- Sticky top navigation
- Logo with gradient text
- Navigation links (Dashboard, Interviews, Questions, Sessions)
- Active state indicators
- Clerk authentication UI (SignIn/SignUp buttons, UserButton)
- Responsive design (mobile hamburger menu ready)

**States:**
- Signed In: Shows navigation + UserButton
- Signed Out: Shows SignIn + Get Started buttons

### Loading Component (`/app/loading.tsx`)
- Animated spinner with purple gradient
- Centered layout
- Loading text

### Error Component (`/app/error.tsx`)
- Error icon with red accent
- Error message display
- Try Again button
- Go Home link

### Not Found (`/app/not-found.tsx`)
- Large 404 text with gradient
- Helpful message
- Navigation options (Home, Dashboard)

## 🔒 Authentication Flow

### Protected Routes
All routes except `/`, `/sign-in`, `/sign-up` require authentication:
- Dashboard
- Interviews
- Questions
- Sessions

### Middleware
Located in `src/middleware.ts`:
- Uses Clerk's `clerkMiddleware()`
- Protects all routes by default
- Allows public routes: home, sign-in, sign-up, API health

### User Flow
1. Visit `/` → See landing page
2. Click "Get Started" → `/sign-up`
3. Complete signup → Redirect to `/dashboard`
4. Navigate freely through protected routes
5. Sign out → Return to `/`

## 📹 Video Recording Technical Details

### Browser APIs Used
- **getUserMedia**: Access camera/microphone
- **MediaRecorder**: Record video/audio
- **Blob**: Store recorded data

### Recording Flow
```javascript
1. Request permissions (camera + audio)
2. Create MediaStream
3. Display video preview
4. Start MediaRecorder
5. Collect data chunks
6. Stop recording
7. Create Blob from chunks
8. (Future) Upload to server
```

### Supported Formats
- Primary: WebM (video/webm)
- Fallback: Browser default

### Browser Compatibility
- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Partial support (may need polyfills)

## 📊 API Integration

### Endpoints Used
```typescript
// Interviews
GET    /api/interviews          // List interviews
POST   /api/interviews          // Create interview
GET    /api/interviews/:id      // Get interview details
PUT    /api/interviews/:id      // Update interview
DELETE /api/interviews/:id      // Delete interview

// Questions
GET    /api/questions           // List questions
POST   /api/questions           // Create question
GET    /api/questions/:id       // Get question
PUT    /api/questions/:id       // Update question
DELETE /api/questions/:id       // Delete question

// Sessions
GET    /api/sessions            // List sessions
POST   /api/sessions            // Create session
GET    /api/sessions/:id        // Get session details

// Responses
POST   /api/responses           // Submit response
```

### Request/Response Format
```typescript
// Create Interview Request
{
  title: string;
  description: string;
  type: 'TECHNICAL' | 'BEHAVIORAL' | 'SYSTEM_DESIGN' | 'CODING';
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  duration: number;
}

// Interview Response
{
  id: string;
  title: string;
  description: string;
  type: string;
  difficulty: string;
  duration: number;
  userId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
```

## 🚀 Performance Optimizations

### Implemented
- Server-side rendering for initial page loads
- Client-side navigation with Next.js Link
- Image optimization (ready for use)
- Code splitting by route
- Lazy loading of components

### Planned
- Virtual scrolling for large lists
- Image lazy loading
- Debounced search inputs
- Cached API responses
- Progressive Web App (PWA)

## 📱 Responsive Design

### Breakpoints (Tailwind CSS)
```css
sm:  640px   // Small devices
md:  768px   // Tablets
lg:  1024px  // Laptops
xl:  1280px  // Desktops
2xl: 1536px  // Large screens
```

### Mobile Optimizations
- Touch-friendly buttons (min 44x44px)
- Simplified navigation
- Stacked layouts on mobile
- Larger text for readability
- Bottom navigation (future enhancement)

## 🎯 User Experience Features

### Feedback Mechanisms
- Loading states on all actions
- Success/error messages
- Disabled states for buttons
- Form validation errors
- Empty states with guidance

### Accessibility
- Semantic HTML
- Keyboard navigation
- ARIA labels (to be enhanced)
- Focus indicators
- Color contrast compliance

### Animations
- Smooth transitions on hover
- Page transitions
- Loading spinners
- Progress indicators
- Fade-in effects

## 🔮 Future Enhancements

### Planned Features
1. **AI Feedback Display**
   - Detailed response analysis
   - Score breakdown
   - Improvement suggestions

2. **Video Playback**
   - Session recording viewer
   - Timestamp navigation
   - Speed controls

3. **Analytics Dashboard**
   - Performance charts
   - Progress over time
   - Strengths/weaknesses analysis

4. **Social Features**
   - Share interview templates
   - Community question bank
   - Leaderboards

5. **Advanced Filters**
   - Multi-criteria search
   - Saved searches
   - Custom views

6. **Notifications**
   - Real-time updates
   - Email notifications
   - Push notifications

## 🛠️ Development Guide

### Running Locally
```bash
npm install
npm run dev
```

### Building for Production
```bash
npm run build
npm start
```

### Adding New Pages
1. Create file in `src/app/[route]/page.tsx`
2. Add to navigation in `Navbar.tsx`
3. Update middleware if protection needed
4. Create API route if needed
5. Test authentication flow

### Styling Guidelines
- Use Tailwind utility classes
- Follow established color patterns
- Maintain consistent spacing (4px grid)
- Test responsive breakpoints
- Keep accessibility in mind

## 🐛 Known Issues

### Current Limitations
1. Error component requires server restart (Next.js caching)
2. Video recording not uploaded yet (client-side only)
3. No mobile hamburger menu implemented
4. Search/filter UI present but not functional
5. No pagination for large lists

### Browser-Specific
- Safari may require getUserMedia polyfill
- Video format compatibility varies
- Some CSS grid layouts need testing on older browsers

## 📝 Notes

- All timestamps use ISO 8601 format
- Dates displayed in user's local timezone
- Video quality defaults to browser capability
- Recording size limits not yet enforced
- Session data persists in database only (no localStorage)
