# Hogle - Project Structure Documentation

## Overview
This document outlines the architecture, design decisions, and structure of the Hogle application. It serves as a guide for developers to understand the codebase organization and contribute effectively.

---

## Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [Directory Structure](#directory-structure)
3. [Design Patterns](#design-patterns)
4. [Technology Stack](#technology-stack)
5. [Key Components](#key-components)
6. [Data Flow](#data-flow)
7. [API Structure](#api-structure)
8. [Scalability Considerations](#scalability-considerations)

---

## Architecture Overview

### High-Level Architecture
```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                             │
│                      (Next.js 15 App)                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │Dashboard │  │ Content  │  │Analytics │  │  Agent   │   │
│  │  Page    │  │  Upload  │  │   Page   │  │ Training │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          │ API Calls
                          │
┌─────────────────────────▼───────────────────────────────────┐
│                      API Routes Layer                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Social  │  │  Agent   │  │ Content  │  │Analytics │   │
│  │   API    │  │   API    │  │   API    │  │   API    │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          │ Service Layer
                          │
┌─────────────────────────▼───────────────────────────────────┐
│                      Services Layer                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Platform     │  │  AI Service  │  │  Blockchain  │     │
│  │  Service     │  │              │  │   Service    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          │ External APIs
                          │
┌─────────────────────────▼───────────────────────────────────┐
│                  External Integrations                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ X (Tw)   │  │  TikTok  │  │Instagram │  │   Base   │   │
│  │   API    │  │   API    │  │   API    │  │  Chain   │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## Directory Structure

```
hog/
├── public/                          # Static assets
│   ├── file.svg
│   ├── globe.svg
│   └── ...
│
├── src/
│   ├── app/                         # Next.js App Router pages
│   │   ├── api/                     # API routes
│   │   │   ├── agent/
│   │   │   │   └── train/
│   │   │   │       └── route.ts     # Agent training endpoint
│   │   │   ├── analytics/
│   │   │   │   └── get/
│   │   │   │       └── route.ts     # Analytics data endpoint
│   │   │   ├── blockchain/
│   │   │   │   └── connect/
│   │   │   │       └── route.ts     # Wallet connection endpoint
│   │   │   ├── content/
│   │   │   │   └── upload/
│   │   │   │       └── route.ts     # Content upload endpoint
│   │   │   └── social/
│   │   │       └── connect/
│   │   │           └── route.ts     # Social media connection
│   │   │
│   │   ├── dashboard/               # Dashboard page
│   │   │   └── page.tsx
│   │   ├── agent-training/          # AI agent training page
│   │   │   └── page.tsx
│   │   ├── analytics/               # Analytics page
│   │   │   └── page.tsx
│   │   ├── content-upload/          # Content upload page
│   │   │   └── page.tsx
│   │   ├── settings/                # Settings page
│   │   │   └── page.tsx
│   │   ├── favicon.ico
│   │   ├── globals.css              # Global styles
│   │   ├── layout.tsx               # Root layout
│   │   └── page.tsx                 # Home page
│   │
│   ├── components/                  # React components
│   │   ├── agent/
│   │   │   └── AgentCard.tsx        # AI agent display card
│   │   ├── analytics/               # Analytics components
│   │   ├── layout/
│   │   │   └── Header.tsx           # Main navigation header
│   │   ├── ui/                      # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   └── Card.tsx
│   │   └── upload/
│   │       └── PlatformSelector.tsx # Platform selection component
│   │
│   ├── config/                      # Configuration files
│   │   └── constants.ts             # App constants and config
│   │
│   ├── lib/                         # Utility functions
│   │   └── (future utilities)
│   │
│   ├── services/                    # Business logic services
│   │   ├── aiService.ts             # AI-related operations
│   │   └── platformService.ts       # Platform integration logic
│   │
│   └── types/                       # TypeScript type definitions
│       └── index.ts                 # Core type definitions
│
├── .gitignore
├── next.config.ts                   # Next.js configuration
├── next-env.d.ts
├── package.json
├── postcss.config.mjs
├── PROJECT_STRUCTURE.md             # This file
├── README.md
├── ROADMAP.md                       # Product roadmap
└── tsconfig.json                    # TypeScript configuration
```

---

## Design Patterns

### 1. Component Architecture

#### Atomic Design Principles
- **Atoms**: Basic UI components (Button, Card, Input)
- **Molecules**: Combinations of atoms (StatCard, PlatformSelector)
- **Organisms**: Complex components (AgentCard, Header)
- **Templates**: Page layouts
- **Pages**: Full pages with business logic

#### Component Structure
```typescript
// Standard component structure
interface ComponentProps {
  // Props definition
}

export default function Component({ props }: ComponentProps) {
  // State management
  // Side effects
  // Event handlers
  // Render
}
```

### 2. Service Layer Pattern

Services encapsulate business logic and external integrations:

```typescript
// Example: PlatformService
export class PlatformService {
  static async publishContent() { }
  static async fetchAnalytics() { }
  static async engage() { }
}
```

**Benefits:**
- Separation of concerns
- Reusability across different parts of the app
- Easier testing and mocking
- Centralized integration logic

### 3. API Route Pattern

```typescript
// Standard API route structure
export async function POST(request: Request) {
  try {
    // 1. Parse request
    // 2. Validate input
    // 3. Process business logic
    // 4. Return response
    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}
```

### 4. Type-First Development

All data structures are defined in `src/types/index.ts`:
- Ensures type safety across the application
- Self-documenting code
- Better IDE support
- Easier refactoring

---

## Technology Stack

### Frontend
- **Next.js 15**: React framework with App Router
- **React 19**: UI library
- **TypeScript 5**: Type safety
- **Tailwind CSS 4**: Utility-first CSS framework

### Backend (API Routes)
- **Next.js API Routes**: Serverless functions
- **Node.js**: Runtime environment

### Future Integrations
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **AI**: OpenAI API / Anthropic Claude
- **Blockchain**: Ethers.js / Web3.js for Base
- **File Storage**: AWS S3 / Cloudinary
- **Caching**: Redis
- **Queue**: Bull / BullMQ

---

## Key Components

### 1. Header Component
**Location**: `src/components/layout/Header.tsx`

Provides main navigation across the application.

**Features:**
- Responsive design (mobile menu)
- Active route highlighting
- Quick access to all main sections

### 2. Card Components
**Location**: `src/components/ui/Card.tsx`

Reusable card components for consistent UI.

**Variants:**
- `Card`: General purpose card
- `StatCard`: Displays metrics with trends

### 3. AgentCard Component
**Location**: `src/components/agent/AgentCard.tsx`

Displays AI agent information and controls.

**Features:**
- Agent personality display
- Training data status
- Action buttons (train, activate/deactivate)

### 4. PlatformSelector Component
**Location**: `src/components/upload/PlatformSelector.tsx`

Multi-platform selection for content upload.

**Features:**
- Visual platform icons
- Multi-select functionality
- Platform constraints display

---

## Data Flow

### Content Upload Flow
```
User (Content Upload Page)
    │
    ├─> Select Platform(s)
    ├─> Upload Media File
    ├─> Write Caption
    ├─> Add Hashtags
    └─> Schedule/Post Now
         │
         ▼
    API: /api/content/upload
         │
         ├─> Upload to Storage
         ├─> Process Media (optimize)
         ├─> Store Metadata
         └─> Queue for Publishing
              │
              ▼
    PlatformService.publishContent()
         │
         ├─> X API
         ├─> TikTok API
         └─> Instagram API
```

### AI Agent Training Flow
```
User (Agent Training Page)
    │
    ├─> Configure Personality
    ├─> Add Training Data
    └─> Initiate Training
         │
         ▼
    API: /api/agent/train
         │
         ├─> Validate Data
         ├─> Process Training Samples
         └─> Call AI Service
              │
              ▼
    AIService.trainAgent()
         │
         ├─> Fine-tune Model
         ├─> Update Agent Config
         └─> Store Results
```

### Analytics Flow
```
User (Analytics Page)
    │
    ├─> Select Platform(s)
    ├─> Select Time Range
    └─> Request Data
         │
         ▼
    API: /api/analytics/get
         │
         ├─> Fetch from Cache (if available)
         ├─> Fetch from Database
         └─> Fetch from Platform APIs
              │
              ▼
    PlatformService.fetchAnalytics()
         │
         ├─> Aggregate Data
         ├─> Calculate Metrics
         └─> Generate Insights (AI)
              │
              ▼
    AIService.generateInsights()
         │
         └─> Return Actionable Insights
```

---

## API Structure

### RESTful Conventions

All API routes follow REST principles:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/social/connect` | Connect social media account |
| POST | `/api/social/disconnect` | Disconnect account |
| GET | `/api/social/accounts` | Get connected accounts |
| POST | `/api/agent/train` | Train AI agent |
| GET | `/api/agent/get` | Get agent details |
| POST | `/api/content/upload` | Upload content |
| POST | `/api/content/schedule` | Schedule post |
| GET | `/api/analytics/get` | Get analytics data |
| POST | `/api/blockchain/connect` | Connect wallet |

### Response Format

All API responses follow this structure:

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
```

**Success Response:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Detailed error message"
}
```

---

## Scalability Considerations

### 1. Code Organization
- **Modular structure**: Easy to add new platforms or features
- **Separation of concerns**: UI, business logic, and data access are separate
- **Type safety**: Reduces runtime errors and improves maintainability

### 2. Performance Optimization
- **Server Components**: Use Next.js server components for better performance
- **Code Splitting**: Automatic with Next.js App Router
- **Image Optimization**: Next.js Image component
- **Lazy Loading**: Dynamic imports for heavy components

### 3. Database Strategy (Future)
- **Connection Pooling**: Efficient database connections
- **Indexing**: Optimize queries with proper indexes
- **Caching**: Redis for frequently accessed data
- **Read Replicas**: For scaling read operations

### 4. API Rate Limiting
- **Platform APIs**: Respect rate limits of social media platforms
- **Internal APIs**: Implement rate limiting to prevent abuse
- **Queue System**: Process background jobs efficiently

### 5. Error Handling
- **Graceful Degradation**: App continues to work even if one platform fails
- **Error Logging**: Track errors for debugging (future: Sentry)
- **User Feedback**: Clear error messages for users

### 6. Security
- **Environment Variables**: Sensitive data in env vars
- **API Authentication**: JWT tokens for user authentication
- **Input Validation**: Validate all user inputs
- **CORS**: Proper CORS configuration
- **Rate Limiting**: Prevent abuse

---

## Development Workflow

### Getting Started
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Adding a New Page
1. Create page in `src/app/[page-name]/page.tsx`
2. Add route to `Header.tsx` navigation
3. Create necessary components in `src/components/`
4. Update types in `src/types/index.ts` if needed

### Adding a New API Route
1. Create route in `src/app/api/[category]/[action]/route.ts`
2. Define request/response types
3. Add route constant to `src/config/constants.ts`
4. Implement business logic in services

### Adding a New Platform
1. Add platform type to `src/types/index.ts`
2. Update `SUPPORTED_PLATFORMS` in `src/config/constants.ts`
3. Create OAuth flow in `src/app/api/social/connect/route.ts`
4. Implement platform-specific methods in `src/services/platformService.ts`
5. Update UI components to support new platform

---

## Testing Strategy (Future)

### Unit Tests
- Test individual components
- Test service functions
- Test utility functions

### Integration Tests
- Test API routes
- Test service integrations
- Test database operations

### E2E Tests
- Test critical user flows
- Test multi-platform posting
- Test agent training process

---

## Deployment

### Vercel (Recommended)
```bash
# Deploy to Vercel
vercel

# Deploy to production
vercel --prod
```

### Environment Variables
Required environment variables (to be set in production):

```env
# Database
DATABASE_URL=

# Authentication
NEXTAUTH_SECRET=
NEXTAUTH_URL=

# Social Media APIs
TWITTER_CLIENT_ID=
TWITTER_CLIENT_SECRET=
TIKTOK_CLIENT_KEY=
TIKTOK_CLIENT_SECRET=
INSTAGRAM_CLIENT_ID=
INSTAGRAM_CLIENT_SECRET=

# AI Services
OPENAI_API_KEY=

# Blockchain
BASE_RPC_URL=
HOGLE_TOKEN_ADDRESS=

# Storage
AWS_ACCESS_KEY=
AWS_SECRET_KEY=
S3_BUCKET_NAME=
```

---

## Future Enhancements

### Near Term
- [ ] Add database layer (Prisma + PostgreSQL)
- [ ] Implement authentication (NextAuth)
- [ ] Create middleware for API protection
- [ ] Add real platform integrations
- [ ] Implement file upload to cloud storage

### Medium Term
- [ ] Add WebSocket for real-time updates
- [ ] Implement background job processing
- [ ] Add caching layer (Redis)
- [ ] Create admin dashboard
- [ ] Add monitoring and analytics

### Long Term
- [ ] Migrate to microservices architecture
- [ ] Implement advanced AI models
- [ ] Add mobile apps (React Native)
- [ ] Create plugin system
- [ ] Build developer API

---

## Contributing

### Code Style
- Use TypeScript for all new files
- Follow existing component patterns
- Use Tailwind CSS for styling
- Keep components small and focused
- Write descriptive commit messages

### Pull Request Process
1. Create feature branch from `main`
2. Implement changes
3. Update documentation if needed
4. Create PR with clear description
5. Request review
6. Address feedback
7. Merge to `main`

---

## Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

### Social Media APIs
- [X (Twitter) API](https://developer.twitter.com/en/docs)
- [TikTok API](https://developers.tiktok.com/)
- [Instagram API](https://developers.facebook.com/docs/instagram-api)

### Blockchain
- [Base Network](https://base.org)
- [Ethers.js](https://docs.ethers.org/)

---

## Contact & Support

For questions or issues, please:
- Open an issue on GitHub
- Contact the team via Discord
- Email: support@hogle.ai

---

*Last Updated: January 2025*
*Version: 1.0*

