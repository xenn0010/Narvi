# 🛠️ SPONSOR TOOL INTEGRATION GUIDE

This document explains how to integrate each sponsor tool into SkillForge for the hackathon demo.

---

## 1. 🔐 STACK AUTH - Authentication & RBAC

### Setup Steps

1. **Create Stack Auth Account**
   - Visit https://stack-auth.com
   - Create new project: "SkillForge"
   - Get your Project ID and Secret Key

2. **Install SDK**
```bash
npm install @stackframe/stack
```

3. **Add to Environment**
```bash
NEXT_PUBLIC_STACK_PROJECT_ID=your_project_id
STACK_SECRET_KEY=your_secret_key
```

4. **Configure Roles**
In Stack Auth dashboard:
- Create "student" role with permissions: `view_own_data`, `submit_quiz`
- Create "teacher" role with permissions: `view_all_students`, `export_data`, `manage_content`

5. **Implementation**

Create `lib/stack-auth.ts`:
```typescript
import { StackServerApp } from "@stackframe/stack";

export const stackServerApp = new StackServerApp({
  tokenStore: "nextjs-cookie",
  urls: {
    signIn: "/signin",
    afterSignIn: "/dashboard",
    afterSignOut: "/",
  },
});
```

Create `app/signin/page.tsx`:
```typescript
'use client';
import { useStackApp, useUser } from "@stackframe/stack";

export default function SignIn() {
  const app = useStackApp();
  const user = useUser();

  if (user) {
    return <div>Already signed in!</div>;
  }

  return (
    <div>
      <button onClick={() => app.signInWithOAuth("google")}>
        Sign in with Google
      </button>
    </div>
  );
}
```

Protect routes in `app/student/dashboard/page.tsx`:
```typescript
import { stackServerApp } from "@/lib/stack-auth";

export default async function StudentDashboard() {
  const user = await stackServerApp.getUser();
  if (!user || !user.hasRole("student")) {
    redirect("/signin");
  }
  // ... rest of component
}
```

### Demo Talking Points
- "Stack Auth handles all authentication with RBAC—students and teachers have completely different permissions"
- "OAuth login with Google for quick onboarding"
- "Each trade school is an organization, teachers manage students within their org"

---

## 2. 🌍 LINGO.DEV - Multilingual Platform

### Setup Steps

1. **Create Lingo Account**
   - Visit https://lingo.dev
   - Create project: "SkillForge"
   - Get API key

2. **Install SDK**
```bash
npm install @lingo-dev/next
```

3. **Add to Environment**
```bash
LINGO_API_KEY=your_lingo_api_key
```

4. **Configure**

Create `lingo.config.ts`:
```typescript
import { defineConfig } from '@lingo-dev/next';

export default defineConfig({
  sourceLocale: 'en',
  targetLocales: ['es', 'vi'],
  apiKey: process.env.LINGO_API_KEY,
});
```

Update `next.config.ts`:
```typescript
import { lingoCompiler } from '@lingo-dev/next';

const nextConfig = {
  // ... other config
};

export default lingoCompiler.next(nextConfig);
```

5. **Create Translation Files**

`locales/en.json`:
```json
{
  "student.title": "Student Learning Hub",
  "student.progress": "Progress: {{percent}}% to Journeyman",
  "quiz.question": "What is the maximum amperage load for 14 AWG copper wire?",
  "quiz.correct": "✅ Correct!",
  "quiz.incorrect": "❌ Incorrect"
}
```

`locales/es.json`:
```json
{
  "student.title": "Centro de Aprendizaje del Estudiante",
  "student.progress": "Progreso: {{percent}}% a Oficial",
  "quiz.question": "¿Cuál es la carga máxima de amperaje para cable de cobre 14 AWG?",
  "quiz.correct": "✅ ¡Correcto!",
  "quiz.incorrect": "❌ Incorrecto"
}
```

6. **Use in Components**
```typescript
'use client';
import { useTranslation } from '@lingo-dev/next';

export default function StudentDashboard() {
  const { t, locale, setLocale } = useTranslation();

  return (
    <div>
      <button onClick={() => setLocale(locale === 'en' ? 'es' : 'en')}>
        🌐 {locale === 'en' ? 'ES' : 'EN'}
      </button>
      <h1>{t('student.title')}</h1>
    </div>
  );
}
```

7. **AI Content Translation**

Create `lib/translate-content.ts`:
```typescript
import { lingoDotDev } from '@lingo-dev/sdk';

export async function translateContent(text: string, targetLocale: string) {
  return await lingoDotDev.localizeObject(text, {
    sourceLocale: 'en',
    targetLocale,
    context: 'trade education, electrical codes, NEC terminology'
  });
}
```

### Demo Talking Points
- "40% of trade workers speak Spanish—click this dropdown, entire platform switches instantly"
- "Lingo.dev understands trade terminology—doesn't translate 'hot wire' literally"
- "Teachers upload lesson PDFs, auto-translate to Spanish without creating separate materials"

---

## 3. 🌊 S2.DEV - Durable Event Streaming

### Setup Steps

1. **Create s2 Account**
   - Visit https://s2.dev
   - Create project: "SkillForge"
   - Get Client ID and Secret

2. **Install SDK**
```bash
npm install s2-sdk-js
```

3. **Add to Environment**
```bash
S2_CLIENT_ID=your_client_id
S2_SECRET_KEY=your_secret_key
```

4. **Initialize Client**

Create `lib/s2-client.ts`:
```typescript
import { S2Client } from 's2-sdk-js';

export const s2 = new S2Client({
  clientId: process.env.S2_CLIENT_ID!,
  secretKey: process.env.S2_SECRET_KEY!,
});
```

5. **Student Progress Stream**

Create API route `app/api/student/progress/route.ts`:
```typescript
import { s2 } from '@/lib/s2-client';
import { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
  const { studentId, event, data } = await req.json();

  // Append to durable stream
  await s2.append('student-progress', {
    studentId,
    event, // 'quiz_completed', 'hours_logged', 'module_completed'
    data,
    timestamp: Date.now(),
  });

  return new Response('OK');
}
```

6. **Teacher Dashboard Subscribe**

In `app/teacher/dashboard/page.tsx`:
```typescript
'use client';
import { useEffect, useState } from 'react';

export default function TeacherDashboard() {
  const [updates, setUpdates] = useState([]);

  useEffect(() => {
    const eventSource = new EventSource('/api/teacher/stream');

    eventSource.onmessage = (event) => {
      const update = JSON.parse(event.data);
      setUpdates(prev => [update, ...prev].slice(0, 5));
    };

    return () => eventSource.close();
  }, []);

  return (
    <div>
      <h2>🔴 LIVE STUDENT ACTIVITY</h2>
      {updates.map(update => (
        <div key={update.id}>
          {update.studentName} {update.action}
        </div>
      ))}
    </div>
  );
}
```

Create `app/api/teacher/stream/route.ts`:
```typescript
import { s2 } from '@/lib/s2-client';

export async function GET() {
  const stream = new ReadableStream({
    async start(controller) {
      const subscription = s2.subscribe('student-progress', {
        onMessage: (message) => {
          const data = `data: ${JSON.stringify(message)}\n\n`;
          controller.enqueue(new TextEncoder().encode(data));
        },
      });
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}
```

### Demo Talking Points
- "s2 handles durable streaming—watch this: [complete module in another window]"
- "See? Teacher dashboard updates instantly without refreshing"
- "Perfect for tracking 8,000 apprenticeship hours—immutable audit trail for NCCER compliance"

---

## 4. 🌵 CACTUS COMPUTE - On-Device AI

### Setup Steps

1. **Install SDK**
```bash
npm install @cactus/react-native
```

2. **Download Model**
```bash
# Download TinyLlama model for NEC codes
wget https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF/resolve/main/tinyllama-1.1b-chat-v1.0.Q4_K_M.gguf -O models/tinyllama-nec-codes.gguf
```

3. **Initialize (React Native)**

Create `lib/cactus.ts`:
```typescript
import { CactusLM } from '@cactus/react-native';

let model: CactusLM | null = null;

export async function initCactus() {
  if (model) return model;

  model = await CactusLM.init({
    model: 'tinyllama-nec-codes.gguf',
    n_ctx: 2048,
  });

  return model;
}

export async function queryOffline(question: string) {
  const cactus = await initCactus();

  const answer = await cactus.completion([
    { role: 'system', content: 'You are an expert on NEC electrical codes. Provide concise answers.' },
    { role: 'user', content: question }
  ], {
    n_predict: 100,
    temperature: 0.3,
  });

  return answer;
}
```

4. **Mobile Component**

```typescript
'use client';
import { queryOffline } from '@/lib/cactus';
import { useState } from 'react';

export default function OfflineQuiz() {
  const [answer, setAnswer] = useState('');

  const handleAsk = async () => {
    const result = await queryOffline('What wire gauge for 50 amp circuit?');
    setAnswer(result);
  };

  return (
    <div>
      <div className="bg-green-500/20 border border-green-400/50 rounded-xl p-4">
        <div className="font-bold">🌵 OFFLINE MODE AVAILABLE</div>
        <div className="text-sm">Powered by Cactus Compute - Works without WiFi</div>
      </div>
      <button onClick={handleAsk}>Ask Offline</button>
      {answer && <div>{answer}</div>}
    </div>
  );
}
```

### Demo Talking Points
- "Trade students are on construction sites—ladders, rooftops—no WiFi"
- "Cactus Compute runs AI tutor directly on their phone"
- "They can lookup NEC codes while working—no internet needed, doesn't drain battery"

---

## 5. 🤖 RANDOM LABS - AI Development Assistant

### Setup Steps

1. **Install Slate CLI**
```bash
npm install -g @randomlabs/slate-cli
```

2. **Initialize in Project**
```bash
cd skillforge
slate init
```

3. **Usage During Development**

Generate components:
```bash
slate "create a student progress dashboard component with progress bars and live updates"
```

Add features:
```bash
slate "add export to CSV functionality to teacher dashboard with NCCER format"
```

Refactor code:
```bash
slate "refactor this component to use TypeScript strict mode"
```

4. **Document AI Contributions**

In commit messages:
```bash
git commit -m "feat: add teacher dashboard

Generated with Random Labs Slate:
- StudentGrid component
- LiveUpdatesFeed component
- CSV export logic

Co-Authored-By: Slate AI <noreply@randomlabs.dev>"
```

### Demo Talking Points
- "We used Random Labs Slate to build components 3x faster"
- "It lives in our codebase and generates production-ready code"
- "Check our GitHub commits—you can see Slate's AI contributions"
- "Saved us hours on boilerplate, let us focus on business logic"

---

## 🎬 INTEGRATION CHECKLIST FOR DEMO

### Pre-Demo Setup
- [ ] All API keys in `.env.local`
- [ ] Stack Auth roles configured (student, teacher)
- [ ] Lingo.dev has EN/ES translations uploaded
- [ ] s2.dev stream is active and tested
- [ ] Cactus model downloaded (or show badge/UI)
- [ ] Git commits show Random Labs usage

### During Demo
1. **Home Page** - Show all 5 sponsor logos
2. **Student Portal**:
   - [ ] Login via Stack Auth
   - [ ] Take quiz, show AI explanation
   - [ ] Toggle language (Lingo.dev)
   - [ ] Point to offline mode badge (Cactus)
   - [ ] Show live hours update (s2.dev)
3. **Teacher Portal**:
   - [ ] Login as teacher (Stack Auth RBAC)
   - [ ] Show live activity feed (s2.dev streaming)
   - [ ] Trigger new update in student view → appears instantly
   - [ ] Click "Translate Content" (Lingo.dev demo)
   - [ ] Click "Export to NCCER" (CSV download)
4. **Code Walkthrough**:
   - [ ] Show Stack Auth integration
   - [ ] Show Lingo.dev config
   - [ ] Show s2.dev streaming setup
   - [ ] Show Cactus offline code
   - [ ] Show git commits with Random Labs

### Post-Demo Q&A
- **"Why Stack Auth?"** - RBAC for students/teachers, org management per school
- **"Why Lingo.dev?"** - 40% of workforce speaks Spanish, trade-specific terminology
- **"Why s2.dev?"** - Real-time updates critical for teacher workload, audit trail for compliance
- **"Why Cactus?"** - Construction sites have no WiFi, students need offline code lookup
- **"Why Random Labs?"** - Built faster, focused on business logic not boilerplate

---

## 🚀 DEPLOYMENT

### Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod

# Add environment variables in Vercel dashboard
# - NEXT_PUBLIC_STACK_PROJECT_ID
# - STACK_SECRET_KEY
# - LINGO_API_KEY
# - S2_CLIENT_ID
# - S2_SECRET_KEY
```

### Environment Variables
Make sure all sponsor API keys are set in Vercel dashboard under Settings → Environment Variables.

---

## 📊 SCORING MAXIMIZATION

**Technical (5/5):**
- ✅ Multi-user with RBAC (Stack Auth)
- ✅ Real-time streaming (s2.dev)
- ✅ Multilingual AI (Lingo.dev)
- ✅ On-device inference (Cactus)
- ✅ AI-assisted dev (Random Labs)

**Creativity (5/5):**
- ✅ Only trades-focused LMS in hackathon
- ✅ Offline mode unique to construction sites
- ✅ Hits 5 prompts simultaneously

**Applicability (5/5):**
- ✅ 680K apprentices need this NOW
- ✅ 47% dropout = clear pain point
- ✅ Multilingual = underserved market

**Fundability (5/5):**
- ✅ Clear B2B model ($100/student)
- ✅ $68M TAM
- ✅ Retention = revenue for schools

**+25% Tool Bonus:**
- ✅ All 5 sponsors deeply integrated

**Target Score: 25/20** 🏆

---

Good luck! 🔥
