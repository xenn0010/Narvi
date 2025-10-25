# 🚀 SkillForge Quick Start Guide

## What You Have Now

SkillForge is a fully-integrated AI-powered LMS for trade school students (electricians) with role-based authentication and cutting-edge AI features.

## Features Implemented

### ✅ Authentication & Roles (Stack Auth)
- Sign in / Sign up flow
- Role selection (Student vs Teacher)
- Protected routes based on role
- User metadata storage

### ✅ Student Dashboard
- **AI-Powered Quiz Generation** (Gemini 2.5 Flash)
  - Personalized questions based on progress
  - Adaptive difficulty
  - NEC code references
  - Audio explanations (OpenAI TTS)
  - English/Spanish support

- **Voice Chat with AI Instructor** (OpenAI GPT-4o + TTS + Whisper)
  - Speak or type questions
  - Real-time AI responses
  - Audio playback
  - Context-aware conversations

- Progress tracking
- Hours logging
- Language toggle (EN/ES)
- Sign out

### ✅ Teacher Dashboard
- **AI Class Insights** (Gemini 2.5 Flash)
  - Automated class performance analysis
  - At-risk student identification
  - Personalized intervention recommendations
  - Celebration of wins
  - Actionable next steps

- Student overview table
- Live activity feed (simulated s2.dev)
- Export to NCCER (CSV)
- Content translation (planned Lingo.dev)
- Sign out

## Getting Started

### 1. Install Dependencies
```bash
cd skillforge
npm install
```

### 2. Set Up Environment Variables

Create `.env.local` in the root directory:

```bash
# Stack Auth (Already configured)
NEXT_PUBLIC_STACK_PROJECT_ID=609636dd-1edf-441f-a77e-f6795f98f9f6
NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY=pck_5cp6t3yn0npz3vddtatnyz5hzs0ed6rb638jzzw5e5gj0
STACK_SECRET_SERVER_KEY=ssk_y2xvy2rp8n9prf30ek21807n5j1ngkx4qrvpzdt2r5v5g

# AI APIs (ADD YOUR KEYS)
GEMINI_API_KEY=your_actual_gemini_api_key_here
OPENAI_API_KEY=your_actual_openai_api_key_here

# Optional - Future Integration
LINGO_API_KEY=your_lingo_api_key
S2_CLIENT_ID=your_s2_client_id
S2_SECRET_KEY=your_s2_secret_key
```

**How to get API keys:**

**Gemini API Key:**
1. Go to https://aistudio.google.com/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy and paste into `.env.local`

**OpenAI API Key:**
1. Go to https://platform.openai.com/api-keys
2. Sign in or create account
3. Click "Create new secret key"
4. Copy and paste into `.env.local`
5. Add credits to your account (https://platform.openai.com/settings/organization/billing)

### 3. Run Development Server
```bash
npm run dev
```

Open http://localhost:3000

## Test the Flow

### As a Student:
1. Click "Sign In / Sign Up"
2. Create account or sign in
3. Select "I'm a Student"
4. You'll see the student dashboard with:
   - AI-generated quiz (click to generate new questions)
   - Voice chat interface (speak or type to ask questions)
   - Progress tracker
   - Hours logged

**Try This:**
- Generate a new AI quiz question
- Select an answer and hear the audio explanation
- Click the microphone to ask a question by voice
- Type a question about NEC codes

### As a Teacher:
1. Sign out (if logged in as student)
2. Sign in again
3. Select "I'm a Teacher"
4. You'll see the teacher dashboard with:
   - AI insights button
   - Student overview table
   - Live activity feed
   - Export and translate options

**Try This:**
- Click "Generate Insights" to get AI analysis
- Review personalized interventions for at-risk students
- Check celebration wins
- Export student data to CSV

## Architecture

```
┌─────────────────────────────────────────────┐
│           Stack Auth (Authentication)        │
│   - User login/signup                        │
│   - Role-based access (student/teacher)     │
└──────────────────┬──────────────────────────┘
                   │
        ┌──────────┴──────────┐
        │                     │
┌───────▼────────┐  ┌────────▼────────┐
│    STUDENT     │  │     TEACHER     │
│   Dashboard    │  │    Dashboard    │
└───────┬────────┘  └────────┬────────┘
        │                     │
┌───────▼────────────────────▼────────┐
│         AI Services Layer            │
│  ┌────────────┐    ┌──────────────┐│
│  │   Gemini   │    │   OpenAI     ││
│  │  2.5 Flash │    │   GPT-4o     ││
│  │            │    │   Whisper    ││
│  │ - Quizzes  │    │   TTS        ││
│  │ - Insights │    │ - Voice Chat ││
│  │ - Analysis │    │ - Synthesis  ││
│  └────────────┘    └──────────────┘│
└─────────────────────────────────────┘
```

## API Routes

All AI features are accessible via REST APIs:

- `POST /api/quiz/generate` - Generate personalized quiz
- `POST /api/insights/student` - Get student insights
- `POST /api/insights/class` - Get class analysis
- `POST /api/speech/transcribe` - Speech to text
- `POST /api/speech/synthesize` - Text to speech
- `POST /api/chat/instructor` - Chat with AI

## Tech Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| Next.js 16 | Framework | ^16.0.0 |
| React 19 | UI Library | ^19.2.0 |
| Tailwind CSS 4 | Styling | ^4.1.16 |
| Stack Auth | Authentication | ^2.8.46 |
| Google Gemini | Quiz & Insights | 2.0-flash-exp |
| OpenAI | Voice & Chat | Latest |
| TypeScript | Type Safety | ^5.9.3 |

## File Structure

```
skillforge/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── role-selection/page.tsx     # Role selection
│   ├── student/dashboard/page.tsx  # Student dashboard
│   ├── teacher/dashboard/page.tsx  # Teacher dashboard
│   ├── handler/[...stack]/page.tsx # Auth handler
│   └── api/                        # AI API routes
│       ├── quiz/generate/
│       ├── insights/student/
│       ├── insights/class/
│       ├── speech/transcribe/
│       ├── speech/synthesize/
│       └── chat/instructor/
├── components/
│   ├── AIQuiz.tsx                  # AI quiz component
│   ├── AIInsights.tsx              # Teacher insights
│   ├── VoiceChat.tsx               # Voice interaction
│   └── Sidebar.tsx                 # Navigation sidebar
├── lib/ai/
│   ├── gemini.ts                   # Gemini utilities
│   └── openai.ts                   # OpenAI utilities
├── stack.ts                        # Stack Auth config
└── .env.local                      # Environment variables
```

## Sponsor Tools Integration

| Tool | Status | Purpose |
|------|--------|---------|
| ✅ **Stack Auth** | Integrated | Authentication & RBAC |
| ✅ **Gemini 2.5** | Integrated | Quiz generation, insights |
| ✅ **OpenAI** | Integrated | Voice chat, TTS, transcription |
| ⏳ **Lingo.dev** | Planned | Multilingual translation |
| ⏳ **s2.dev** | Simulated | Real-time streaming |
| ⏳ **Cactus** | Planned | Offline AI models |

## Customization

### Change Student Progress
Edit `app/student/dashboard/page.tsx`:
```tsx
<AIQuiz
  studentProgress={45}  // Change this value (0-100)
  language={language}
  ...
/>
```

### Change Quiz Topics
Edit `components/AIQuiz.tsx`:
```tsx
const topics = [
  'Wire Ampacity and Sizing',
  'Circuit Breaker Selection',
  // Add your topics here
];
```

### Change Voice Style
Edit `components/VoiceChat.tsx`:
```tsx
style: 'speak like a patient instructor'  // Change this
// Examples: 'enthusiastic and encouraging', 'calm and professional'
```

## Troubleshooting

### Quiz not generating?
- Check GEMINI_API_KEY is set correctly
- Verify API key has quota remaining
- Check browser console for errors

### Voice chat not working?
- Ensure OPENAI_API_KEY is set
- Grant microphone permissions in browser
- Check OpenAI account has credits

### Authentication issues?
- Verify all Stack Auth env vars are set
- Check Stack Auth dashboard configuration
- Clear browser cookies and try again

## Next Steps

1. **Add More Topics**: Expand quiz topic list
2. **Integrate Lingo.dev**: Real multilingual translation
3. **Connect s2.dev**: Live student activity streaming
4. **Add Database**: Store quiz results and progress
5. **Deploy**: Vercel, Railway, or your preferred platform

## Support

For issues:
1. Check console logs (browser & server)
2. Verify environment variables
3. Review API quotas and limits
4. Check [AI_INTEGRATION.md](./AI_INTEGRATION.md) for details

## Production Deployment

Before deploying:
1. Set all environment variables in hosting platform
2. Update Stack Auth URLs to production domain
3. Set up proper error tracking (Sentry, etc.)
4. Configure rate limiting
5. Add analytics (PostHog, etc.)

## Cost Estimates

**Gemini API** (Free tier available):
- First 1M tokens/day: Free
- After: $0.075 per 1M tokens

**OpenAI API** (Pay as you go):
- GPT-4o-mini: $0.15 per 1M input tokens
- Whisper: $0.006 per minute
- TTS: $15 per 1M characters

**Stack Auth** (Free tier):
- Up to 10K MAU: Free
- After: $0.02 per MAU

**Estimated monthly cost for 100 active students:**
- ~$5-15 depending on usage

---

🎉 **You're all set!** Start the dev server and explore the features.
