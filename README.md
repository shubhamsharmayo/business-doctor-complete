++ # Business Doctor - Complete Project Documentation
++ 
++ ## 📋 Project Overview
++ 
++ **Business Doctor** is a comprehensive business coaching platform that connects clients with business coaches. It provides AI-powered business planning tools, real-time chat functionality, project management, and subscription-based access to coaching services.
++ 
++ ### 🎯 Core Purpose
++ - **Clients**: Get AI-generated business plans, connect with coaches, manage projects
++ - **Coaches**: Onboard clients, chat in real-time, track client progress
++ - **Admins**: Manage users, subscriptions, and platform oversight
++ 
++ ---
++ 
++ ## 🏗️ Tech Stack
++ 
++ ### 🖥️ Backend (Node.js/Express)
++ | Category | Technology | Version |
++ |----------|------------|---------|
++ | **Runtime** | Node.js | ES Modules |
++ | **Framework** | Express.js | ^5.1.0 |
++ | **Database** | MongoDB + Mongoose | ^8.15.1 |
++ | **Authentication** | Clerk | ^2.1.0 / ^4.13.23 |
++ | **Real-time Chat** | Stream Chat | ^9.19.0 |
++ | **Payments** | Stripe | ^18.4.0 |
++ | **AI/ML** | OpenAI | ^5.5.0 |
++ | **Email** | Nodemailer | ^6.10.1 |
++ | **File Upload** | Multer | ^2.0.2 |
++ | **Security** | Helmet, CORS, bcryptjs, JWT | Latest |
++ | **Validation** | express-validator | ^7.2.1 |
++ | **Dev Tools** | Nodemon | ^3.1.10 |
++ 
++ ### 🌐 Frontend (React/TypeScript)
++ | Category | Technology | Version |
++ |----------|------------|---------|
++ | **Framework** | React | ^19.1.0 |
++ | **Build Tool** | Vite | ^6.3.5 |
++ | **Language** | TypeScript | ~5.8.3 |
++ | **Routing** | React Router | ^7.6.2 / ^7.8.2 |
++ | **State Management** | Zustand | ^5.0.5 |
++ | **Data Fetching** | TanStack Query (React Query) | ^5.80.10 |
++ | **Authentication** | Clerk React | ^5.32.0 |
++ | **UI Components** | Radix UI + shadcn/ui | Latest |
++ | **Styling** | Tailwind CSS | ^4.1.11 |
++ | **Icons** | Lucide React | ^0.515.0 |
++ | **Real-time Chat** | Stream Chat React | ^13.6.1 |
++ | **Payments** | Stripe.js | ^7.8.0 |
++ | **Local DB** | Dexie (IndexedDB) | ^4.0.11 |
++ | **Forms/Validation** | React Hook Form + Zod (implied) | - |
++ | **Animations** | Framer Motion | ^12.23.12 |
++ | **Markdown** | React Markdown | ^10.1.0 |
++ | **Emoji** | Emoji Mart / Emoji Picker React | Latest |
++ | **Testing** | Vitest, React Testing Library | Latest |
++ 
++ ### ☁️ Infrastructure & DevOps
++ - **Containerization**: Docker (Dockerfile present)
++ - **Deployment**: Vercel (vercel.json present), configurable for other platforms
++ - **Environment**: dotenv for configuration
++ - **Database**: MongoDB Atlas (production) / Local MongoDB (development)
++ - **External Services**: 
++   - Clerk (Authentication)
++   - Stream Chat (Real-time messaging)
++   - Stripe (Payments)
++   - OpenAI (AI Business Plan Generation)
++   - Python FastAPI Backend (AI processing - external service)
++ 
++ ---
++ 
++ ## 📁 Project Structure
++ 
++ ```
++ BusinessDoctor/
++ ├── businessdoctor_reactfrontend/          # Frontend (React + TypeScript + Vite)
++ │   ├── src/
++ │   │   ├── client/                        # Client-facing pages
++ │   │   │   ├── AiChat.tsx                 # AI Chat interface
++ │   │   │   ├── ChatFeature.tsx            # Chat component
++ │   │   │   ├── ClientDashboard.tsx        # Main client dashboard
++ │   │   │   ├── Clientlayout.tsx           # Client layout wrapper
++ │   │   │   ├── Coaches.tsx                # Coach listing
++ │   │   │   ├── Meeting.tsx                # Meeting scheduling
++ │   │   │   ├── NotFound.tsx               # 404 page
++ │   │   │   ├── PriceList.tsx              # Pricing display
++ │   │   │   ├── PricePage.tsx              # Pricing page
++ │   │   │   ├── SelectCoachDisplay.tsx     # Coach selection UI
++ │   │   │   └── SignupClient.tsx           # Client signup
++ │   │   ├── coach/                         # Coach-facing pages
++ │   │   │   ├── CoachDashboard.jsx         # Coach dashboard
++ │   │   │   ├── CoachLayout.jsx            # Coach layout
++ │   │   │   ├── CoachOnboarding.jsx        # Coach onboarding flow
++ │   │   │   └── CoachSignup.jsx            # Coach signup
++ │   │   ├── components/
++ │   │   │   ├── Client/                    # Client-specific components
++ │   │   │   │   ├── BusinessPlanProgress.tsx
++ │   │   │   │   ├── CoachList.tsx
++ │   │   │   │   ├── ProgressControl.tsx
++ │   │   │   │   └── Project Management/    # Project management components
++ │   │   │   │       ├── AssignedCoach.tsx
++ │   │   │   │       ├── BookingLists.tsx
++ │   │   │   │       ├── CoachSelection.tsx
++ │   │   │   │       ├── CreateProject.tsx
++ │   │   │   │       ├── PlanComparisonCard.tsx
++ │   │   │   │       ├── ProUpgradeBanner.tsx
++ │   │   │   │       ├── SelectProject.tsx
++ │   │   │   │       └── UpcomingEvents.tsx
++ │   │   │   ├── ui/                        # shadcn/ui components
++ │   │   │   │   ├── button.tsx
++ │   │   │   │   ├── dialog.tsx
++ │   │   │   │   ├── dropdown-menu.tsx
++ │   │   │   │   ├── input.tsx
++ │   │   │   │   ├── select.tsx
++ │   │   │   │   ├── separator.tsx
++ │   │   │   │   ├── sheet.tsx
++ │   │   │   │   ├── sidebar.tsx
++ │   │   │   │   ├── skeleton.tsx
++ │   │   │   │   └── tooltip.tsx
++ │   │   │   ├── AppSidebar.tsx
++ │   │   │   ├── Cancel.tsx
++ │   │   │   ├── InputBar.tsx
++ │   │   │   ├── LandingPage.tsx
++ │   │   │   ├── Loader.tsx
++ │   │   │   ├── MessageArea.tsx
++ │   │   │   ├── Onboard.tsx
++ │   │   │   ├── PriceCard.tsx
++ │   │   │   ├── Success.tsx
++ │   │   │   ├── ThemeToggle.tsx
++ │   │   │   └── TopMenubar.tsx
++ │   │   ├── context/
++ │   │   │   └── ThemeContext.tsx
++ │   │   ├── db/
++ │   │   │   └── dexieDB.js                 # IndexedDB wrapper (Dexie)
++ │   │   ├── hooks/
++ │   │   │   └── use-mobile.ts
++ │   │   ├── lib/
++ │   │   │   ├── api/
++ │   │   │   │   ├── api_base_url.ts        # API base URL config
++ │   │   │   │   ├── chat.ts                # Chat API calls
++ │   │   │   │   └── project-management.ts  # Project API calls
++ │   │   │   ├── services/
++ │   │   │   │   └── verifyUser.js          # User verification service
++ │   │   │   ├── toastUtils.ts              # Toast utilities
++ │   │   │   ├── types.ts                   # Shared TypeScript types
++ │   │   │   └── utils.ts                   # Utility functions
++ │   │   ├── Routes/
++ │   │   │   └── MainRoutes.tsx             # Main routing configuration
++ │   │   ├── store/
++ │   │   │   ├── projectStore.ts            # Zustand store for projects
++ │   │   │   └── useUserStore.ts            # Zustand store for user state
++ │   │   ├── types/
++ │   │   │   ├── chat.types.ts              # Chat TypeScript types
++ │   │   │   └── project.types.ts           # Project TypeScript types
++ │   │   ├── App.tsx
++ │   │   ├── main.tsx
++ │   │   └── index.css
++ │   ├── public/
++ │   ├── index.html
++ │   ├── package.json
++ │   ├── tsconfig.json
++ │   ├── vite.config.ts
++ │   ├── tailwind.config.js
++ │   └── vercel.json
++ │
++ └── server/
++     └── Business_Doctor_Node_Backend/       # Backend (Node.js + Express)
++         ├── controllers/
++         │   ├── chatSessionController.js   # Chat session management
++         │   ├── clientCoachChatController.js # Stream Chat token generation
++         │   ├── projectController.js       # Project CRUD & progress
++         │   ├── stripeController.js        # Stripe payment handling
++         │   └── user-controller.js         # User management
++         ├── middleware/
++         │   ├── requireAuth.js             # Clerk JWT verification
++         │   └── requirePayment.js          # Payment verification middleware
++         ├── models/
++         │   ├── ChatSessionModel.js        # Chat sessions with messages
++         │   ├── project-model.js           # Project schema with progress tracking
++         │   └── user-model.js              # User schema (Clerk integration)
++         ├── routes/
++         │   ├── chatRoutes.js              # Chat session routes
++         │   ├── projectRoutes.js           # Project routes
++         │   ├── stripeRoute.js             # Stripe payment routes
++         │   ├── user-route.js              # User management routes
++         │   └── userChatRoute.js           # Stream Chat token route
++         ├── utils/
++         │   └── emailService.js            # Email sending utility
++         ├── uploads/                       # File upload directory
++         ├── db.js                          # MongoDB connection
++         ├── clerk.js                       # Clerk client initialization
++         ├── server.js                      # Express app entry point
++         ├── package.json
++         ├── Dockerfile
++         └── .env                           # Environment variables
++ ```
++ 
++ ---
++ 
++ ## 🗄️ Database Schema (MongoDB/Mongoose)
++ 
++ ### 1. **User Model** (`models/user-model.js`)
++ ```javascript
++ {
++   clerkId: { type: String, required: true, unique: true },
++   name: { type: String, required: true, trim: true },
++   coachId: { type: String, trim: true },           // Assigned coach's Clerk ID
++   email: { type: String, required: true, lowercase: true, unique: true },
++   role: { type: String, enum: ['client', 'admin'], default: 'client' },
++   isPurchased: { type: Boolean, default: false },   // Subscription status
++   plan: { type: String, trim: true },               // 'basic' | 'pro'
++   imageUrl: { type: String, trim: true },
++   timestamps: true
++ }
++ ```
++ 
++ ### 2. **Project Model** (`models/project-model.js`)
++ ```javascript
++ {
++   project_name: { type: String, required: false },
++   clerk_id: { type: String, required: true },      // Client's Clerk ID
++   business_plan_generated: { type: Boolean, default: false },
++   progress: {
++     executive_summary: { type: String, enum: ['Not Started', 'In Progress', 'Completed'], default: 'Not Started' },
++     market_analysis: { type: String, enum: [...], default: 'Not Started' },
++     competitive_analysis: { type: String, enum: [...], default: 'Not Started' },
++     marketing_strategy: { type: String, enum: [...], default: 'Not Started' },
++     financial_projection: { type: String, enum: [...], default: 'Not Started' },
++     implementation_timeline: { type: String, enum: [...], default: 'Not Started' },
++   },
++   timestamps: true
++ }
++ ```
++ 
++ ### 3. **ChatSession Model** (`models/ChatSessionModel.js`)
++ ```javascript
++ {
++   clerk_id: { type: String, required: true },
++   project_id: { type: String, required: true },
++   all_summarised_data: { type: String, default: "" },
++   message_Data: {
++     chat_type: { type: String, required: true },    // e.g., 'business_plan', 'coach_chat'
++     messages: [{
++       id: { type: String, required: true },
++       content: { type: String, required: true },
++       isUser: { type: Boolean, required: true },
++       type: { type: String, default: "message" },
++       isLoading: { type: Boolean, default: false }
++     }],
++     type_summarised_data: { type: String, default: "" }
++   },
++   timestamps: true
++ }
++ ```
++ 
++ ---
++ 
++ ## 🔌 API Endpoints
++ 
++ **Base URL**: `http://localhost:5000/api/v1` (Development)
++ 
++ ### 🔐 Authentication Middleware
++ - `requireAuth` - Verifies Clerk JWT token, attaches `req.clerkUserId`
++ - `requirePayment` - Verifies user has active subscription (`isPurchased: true`)
++ 
++ ### 👤 User Routes (`/api/v1/user`)
++ | Method | Endpoint | Description | Auth | Payment Required |
++ |--------|----------|-------------|------|------------------|
++ | GET | `/find-user/:clerkId` | Get user by Clerk ID | ✅ | ❌ |
++ | POST | `/register` | Register new client | ✅ | ❌ |
++ | POST | `/assign-coach` | Assign coach to client | ✅ | ❌ |
++ | GET | `/find-email/:email` | Get user by email | ✅ | ❌ |
++ | POST | `/find-clients` | Get multiple clients by IDs | ✅ | ❌ |
++ 
++ ### 📁 Project Routes (`/api/v1/projects`)
++ | Method | Endpoint | Description | Auth | Payment Required |
++ |--------|----------|-------------|------|------------------|
++ | POST | `/create` | Create new project | ✅ | ✅ |
++ | GET | `/:clerkId` | Get all projects for user | ✅ | ✅ |
++ | PATCH | `/:projectId/updateProgress` | Update project progress | ✅ | ✅ |
++ 
++ **Progress Update Body Example:**
++ ```json
++ {
++   "executive_summary": "In Progress",
++   "market_analysis": "Completed"
++ }
++ ```
++ 
++ ### 💬 Chat Routes (`/api/v1/chats`)
++ | Method | Endpoint | Description | Auth | Payment Required |
++ |--------|----------|-------------|------|------------------|
++ | POST | `/chat-session/save/:clerk_id/:project_id/:chat_type` | Save/update chat session | ✅ | ✅ |
++ | GET | `/:clerk_id/:project_id/:chat_type` | Get chat session | ✅ | ✅ |
++ | PUT | `/save-type-summary/:clerk_id/:project_id/:chat_type` | Update summarized data | ✅ | ✅ |
++ 
++ **Chat Types**: `business_plan`, `coach_chat`, `general`
++ 
++ **Save Chat Body:**
++ ```json
++ {
++   "content": [
++     { "id": "msg_1", "content": "Hello", "isUser": true, "type": "message" }
++   ]
++ }
++ ```
++ 
++ ### 💰 Stripe Routes (`/api/v1/stripe`)
++ | Method | Endpoint | Description |
++ |--------|----------|-------------|
++ | POST | `/subscribe` | Create Stripe checkout session |
++ | GET | `/success` | Handle successful payment |
++ | GET | `/cancel` | Handle cancelled payment |
++ 
++ **Subscribe Body:**
++ ```json
++ { "plan": "basic", "clerkId": "user_clerk_id" }
++ ```
++ **Plans**: `basic` ($price_1S0fmxRXnjeDilLnLEcDxw0O), `pro` ($price_1S0fnMRXnjeDilLntsMOW1te)
++ 
++ ### 💬 User Chat Routes (`/api/v1/userchat`)
++ | Method | Endpoint | Description |
++ |--------|----------|-------------|
++ | GET | `/get-token?userId=<clerk_id>` | Get Stream Chat token |
++ 
++ ### 🤖 AI/External Routes (in server.js)
++ | Method | Endpoint | Description |
++ |--------|----------|-------------|
++ | POST | `/upload` | Upload file to Python AI backend |
++ | POST | `/query` | Send question to Python AI backend |
++ 
++ ---
++ 
++ ## 🔄 Application Workflow
++ 
++ ### 1. **User Onboarding Flow**
++ ```
++ Clerk Signup → Onboarding Form → Register in MongoDB → Assign Role (client/coach)
++ ```
++ 1. User signs up via **Clerk** (email/password, OAuth)
++ 2. Redirected to onboarding flow (`/onboard`)
++ 3. Client/Coach details collected
++ 4. `POST /api/v1/user/register` - Creates user in MongoDB with `clerkId`
++ 5. Coach onboarding includes additional profile setup
++ 
++ ### 2. **Subscription/Payment Flow**
++ ```
++ Select Plan → Stripe Checkout → Payment Success → Update User (isPurchased=true, plan) → Grant Access
++ ```
++ 1. Client selects plan (Basic/Pro) on pricing page
++ 2. `POST /api/v1/stripe/subscribe` creates Stripe Checkout Session
++ 3. User redirected to Stripe, completes payment
++ 4. Stripe redirects to `/success?session_id=...`
++ 5. `GET /api/v1/stripe/success` verifies payment, updates:
++    - MongoDB: `user.isPurchased = true`, `user.plan = 'basic'|'pro'`
++    - Clerk: `publicMetadata.isPurchased = true`, `publicMetadata.plan = 'basic'|'pro'`
++ 6. Middleware `requirePayment` checks `user.isPurchased` for protected routes
++ 
++ ### 3. **Project Management Flow**
++ ```
++ Create Project → AI Business Plan Generation → Track Progress (6 stages) → Coach Review
++ ```
++ 1. `POST /api/v1/projects/create` - Create project with name
++ 2. AI Chat generates business plan sections
++ 3. `PATCH /api/v1/projects/:projectId/updateProgress` - Update section progress
++ 4. Progress stages: `Not Started` → `In Progress` → `Completed`
++ 
++ ### 4. **AI Chat Flow**
++ ```
++ User Message → Frontend → Backend → Python AI Service → Response → Save to MongoDB
++ ```
++ 1. User types in chat (business plan, coach chat, etc.)
++ 2. Frontend calls `POST /api/v1/chats/chat-session/save/:clerk_id/:project_id/:chat_type`
++ 3. Backend saves/updates `ChatSession` in MongoDB
++ 4. For AI generation: `POST /query` → Python FastAPI backend → OpenAI → Response
++ 5. Summarized data stored in `type_summarised_data` and `all_summarised_data`
++ 
++ ### 5. **Coach-Client Chat Flow (Stream Chat)**
++ ```
++ Get Token → Connect to Stream → Real-time Messaging
++ ```
++ 1. Frontend calls `GET /api/v1/userchat/get-token?userId=<clerk_id>`
++ 2. Backend creates/updates user in Stream Chat, returns token
++ 3. Frontend initializes Stream Chat client with token
++ 4. Real-time messaging between coach and client
++ 
++ ### 6. **Coach Assignment Flow**
++ ```
++ Admin/Client selects coach → POST /assign-coach → User.coachId updated
++ ```
++ 
++ ---
++ 
++ ## 🔐 Authentication & Authorization
++ 
++ ### Clerk Integration
++ - **Frontend**: `@clerk/clerk-react` + `@clerk/react-router`
++ - **Backend**: `@clerk/backend` + `@clerk/clerk-sdk-node`
++ - **Token Verification**: Custom `requireAuth` middleware validates Bearer token
++ - **User Sync**: Clerk `clerkId` used as primary key in MongoDB
++ - **Metadata**: Payment status synced to Clerk `publicMetadata`
++ 
++ ### Role-Based Access
++ | Role | Access |
++ |------|--------|
++ | `client` | Projects, AI Chat, Coach Chat, Subscription |
++ | `coach` | Dashboard, Client Management, Chat |
++ | `admin` | Full access (via role field) |
++ 
++ ### Payment-Gated Routes
++ Middleware `requirePayment` protects:
++ - Project CRUD operations
++ - Chat sessions
++ - Business plan generation
++ 
++ ---
++ 
++ ## 💳 Payment Integration (Stripe)
++ 
++ ### Configuration
++ - **Mode**: One-time payment (not subscription)
++ - **Plans**: Basic, Pro
++ - **Price IDs**: Configured in `stripeController.js`
++ - **Webhooks**: Handled via success/cancel URLs
++ 
++ ### Flow
++ 1. Frontend: `POST /api/v1/stripe/subscribe` with `{ plan, clerkId }`
++ 2. Backend: Creates Stripe Checkout Session with metadata
++ 3. User pays on Stripe hosted page
++ 4. Success: `GET /api/v1/stripe/success?session_id=...`
++ 5. Backend: Updates MongoDB + Clerk metadata
++ 
++ ---
++ 
++ ## 🤖 AI Integration
++ 
++ ### Python FastAPI Backend (External)
++ - **Endpoints**: `/upload`, `/query`
++ - **Communication**: Node.js backend proxies requests via axios
++ - **File Upload**: Multer → FormData → Python service
++ - **Queries**: Direct POST to Python `/query` endpoint
++ 
++ ### OpenAI Integration
++ - **Package**: `openai` ^5.5.0
++ - **Usage**: Business plan generation, chat responses, summarization
++ 
++ ---
++ 
++ ## 💬 Real-time Chat (Stream Chat)
++ 
++ ### Setup
++ - **Client SDK**: `stream-chat-react` ^13.6.1
++ - **Server SDK**: `stream-chat` ^9.19.0
++ - **Token Generation**: `GET /api/v1/userchat/get-token`
++ 
++ ### Features
++ - Coach-Client direct messaging
++ - Channel-based conversations
++ - Rich media support (emojis, reactions, attachments)
++ - Typing indicators, read receipts
++ 
++ ---
++ 
++ ## 📦 Key Packages Summary
++ 
++ ### Backend Dependencies
++ ```json
++ {
++   "express": "^5.1.0",
++   "mongoose": "^8.15.1",
++   "@clerk/backend": "^2.1.0",
++   "@clerk/clerk-sdk-node": "^4.13.23",
++   "stream-chat": "^9.19.0",
++   "stripe": "^18.4.0",
++   "openai": "^5.5.0",
++   "nodemailer": "^6.10.1",
++   "multer": "^2.0.2",
++   "helmet": "^8.1.0",
++   "cors": "^2.8.5",
++   "bcryptjs": "^3.0.2",
++   "jsonwebtoken": "^9.0.2",
++   "axios": "^1.11.0",
++   "dotenv": "^16.5.0"
++ }
++ ```
++ 
++ ### Frontend Dependencies
++ ```json
++ {
++   "react": "^19.1.0",
++   "react-dom": "^19.1.0",
++   "react-router": "^7.6.2",
++   "react-router-dom": "^7.8.2",
++   "@tanstack/react-query": "^5.80.10",
++   "zustand": "^5.0.5",
++   "@clerk/clerk-react": "^5.32.0",
++   "@clerk/react-router": "^1.6.0",
++   "stream-chat": "^9.19.0",
++   "stream-chat-react": "^13.6.1",
++   "@stripe/stripe-js": "^7.8.0",
++   "stripe": "^18.5.0",
++   "dexie": "^4.0.11",
++   "axios": "^1.10.0",
++   "react-markdown": "^10.1.0",
++   "lucide-react": "^0.515.0",
++   "@radix-ui/react-*": "Latest",
++   "tailwindcss": "^4.1.11",
++   "framer-motion": "^12.23.12"
++ }
++ ```
++ 
++ ---
++ 
++ ## 🚀 Getting Started
++ 
++ ### Prerequisites
++ - Node.js 18+
++ - MongoDB (local or Atlas)
++ - Clerk Account
++ - Stripe Account
++ - Stream Chat Account
++ - OpenAI API Key
++ - Python AI Backend (separate service)
++ 
++ ### Backend Setup
++ ```bash
++ cd server/Business_Doctor_Node_Backend
++ npm install
++ cp .env.example .env  # Configure all environment variables
++ npm run dev           # Starts on port 5000 with nodemon
++ ```
++ 
++ **Required Environment Variables:**
++ ```env
++ MONGODB_URI_DEV=mongodb://localhost:27017/business_doctor
++ PORT=5000
++ 
++ # Clerk
++ CLERK_PUBLISHABLE_KEY=pk_test_...
++ CLERK_SECRET_KEY=sk_test_...
++ 
++ # Stripe
++ STRIPE_SECRET_KEY=sk_test_...
++ BASE_URL=http://localhost:5173
++ 
++ # Stream Chat
++ STREAM_API_KEY=...
++ STREAM_API_SECRET=...
++ 
++ # Email (Gmail SMTP)
++ SMTP_HOST=smtp.gmail.com
++ SMTP_PORT=465
++ SMTP_USER=...
++ SMTP_PASS=...
++ SMTP_FROM=...
++ 
++ # Python AI Backend
++ PYTHON_API_BASE=http://localhost:8000
++ ```
++ 
++ ### Frontend Setup
++ ```bash
++ cd businessdoctor_reactfrontend
++ npm install
++ cp .env.example .env  # Configure VITE_API_BASE_URL
++ npm run dev           # Starts on port 5173
++ ```
++ 
++ **Required Environment Variables:**
++ ```env
++ VITE_API_BASE_URL=http://localhost:5000/api/v1
++ VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
++ VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
++ VITE_STREAM_API_KEY=...
++ ```
++ 
++ ### Docker (Backend)
++ ```bash
++ cd server/Business_Doctor_Node_Backend
++ docker build -t business-doctor-backend .
++ docker run -p 5000:5000 --env-file .env business-doctor-backend
++ ```
++ 
++ ---
++ 
++ ## 📝 API Usage Examples
++ 
++ ### Create Project
++ ```bash
++ curl -X POST http://localhost:5000/api/v1/projects/create \
++   -H "Content-Type: application/json" \
++   -H "Authorization: Bearer <clerk_jwt_token>" \
++   -d '{"project_name": "My Business Plan", "clerk_id": "user_123"}'
++ ```
++ 
++ ### Update Progress
++ ```bash
++ curl -X PATCH http://localhost:5000/api/v1/projects/proj_123/updateProgress \
++   -H "Content-Type: application/json" \
++   -H "Authorization: Bearer <clerk_jwt_token>" \
++   -d '{"executive_summary": "In Progress", "market_analysis": "Completed"}'
++ ```
++ 
++ ### Save Chat Session
++ ```bash
++ curl -X POST http://localhost:5000/api/v1/chats/chat-session/save/user_123/proj_456/business_plan \
++   -H "Content-Type: application/json" \
++   -H "Authorization: Bearer <clerk_jwt_token>" \
++   -d '{"content": [{"id": "msg_1", "content": "Generate business plan", "isUser": true}]}'
++ ```
++ 
++ ### Create Stripe Checkout
++ ```bash
++ curl -X POST http://localhost:5000/api/v1/stripe/subscribe \
++   -H "Content-Type: application/json" \
++   -d '{"plan": "basic", "clerkId": "user_123"}'
++ ```
++ 
++ ---
++ 
++ ## 🧪 Testing
++ 
++ ### Frontend
++ ```bash
++ cd businessdoctor_reactfrontend
++ npm run test        # Vitest
++ npm run lint        # ESLint
++ ```
++ 
++ ### Backend
++ ```bash
++ cd server/Business_Doctor_Node_Backend
++ # Manual testing via Postman/curl recommended
++ # No automated tests configured yet
++ ```
++ 
++ ---
++ 
++ ## 📦 Deployment
++ 
++ ### Frontend (Vercel)
++ - Connect GitHub repo to Vercel
++ - Set environment variables in Vercel dashboard
++ - `vercel.json` handles SPA routing
++ - Build command: `npm run build`
++ - Output directory: `dist`
++ 
++ ### Backend (Docker/Cloud)
++ - Build Docker image from `Dockerfile`
++ - Deploy to: Railway, Render, Fly.io, AWS ECS, Google Cloud Run
++ - Set all environment variables
++ - Ensure MongoDB Atlas connection string is configured
++ 
++ ---
++ 
++ ## 🔧 Development Guidelines
++ 
++ ### Code Style
++ - **Frontend**: TypeScript strict mode, ESLint + Prettier
++ - **Backend**: ES Modules, modern async/await
++ - **Components**: shadcn/ui + Radix UI primitives
++ - **State**: Zustand for global, React Query for server state
++ 
++ ### Git Workflow
++ - Feature branches from `main`
++ - PR reviews required
++ - Conventional commits recommended
++ 
++ ### Adding New Features
++ 1. Create API routes in `routes/`
++ 2. Add controllers in `controllers/`
++ 3. Define Mongoose models in `models/`
++ 4. Create frontend API calls in `lib/api/`
++ 5. Build UI components in `components/`
++ 6. Add types in `types/`
++ 
++ ---
++ 
++ ## 🐛 Known Issues / TODOs
++ 
++ - [ ] Add automated backend tests (Jest/Mocha)
++ - [ ] Implement webhook handling for Stripe (more reliable than redirect)
++ - [ ] Add rate limiting middleware
++ - [ ] Implement request logging/monitoring
++ - [ ] Add API versioning strategy
++ - [ ] Coach dashboard - complete implementation
++ - [ ] Admin panel for user management
++ - [ ] Email notifications for key events
++ - [ ] File upload validation & sanitization
++ - [ ] Add OpenAPI/Swagger documentation
++ 
++ ---
++ 
++ ## 📄 License
++ 
++ ISC License - See individual package.json files for details.
++ 
++ ---
++ 
++ ## 🤝 Contributing
++ 
++ 1. Fork the repository
++ 2. Create feature branch (`git checkout -b feature/amazing-feature`)
++ 3. Commit changes (`git commit -m 'Add amazing feature'`)
++ 4. Push to branch (`git push origin feature/amazing-feature`)
++ 5. Open Pull Request
++ 
++ ---
++ 
++ ## 📞 Support
++ 
++ For questions or issues, please open a GitHub issue or contact the development team.
++ 
++ ---
++ 
++ *Last Updated: July 2026*
++ *Version: 1.0.0*
++ 
