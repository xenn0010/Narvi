# 🤖 AI Integration Documentation

## Overview

SkillForge integrates cutting-edge AI models from Google Gemini and OpenAI to provide personalized learning experiences for trade school students and actionable insights for teachers.

## Architecture

### AI Models Used

#### **Google Gemini** (Quiz & Content Generation)
- **Model**: Gemini 2.0 Flash Experimental
- **Use Cases**:
  - Personalized quiz question generation
  - Student progress insights
  - Class performance analysis
  - Educational content creation

#### **OpenAI** (Voice & Interaction)
- **Speech-to-Text**: Whisper v3 (will upgrade to gpt-4o-mini-transcribe)
- **Text-to-Speech**: TTS-1 (will upgrade to gpt-4o-mini-tts)
- **Chat/Analysis**: GPT-4o-mini
- **Use Cases**:
  - Voice transcription for spoken answers
  - Text-to-speech for audio explanations
  - Real-time AI instructor chat
  - Natural language answer analysis

## Features

### For Students

#### 1. **AI-Personalized Quizzes** 🎓
- **Component**: `AIQuiz.tsx`
- **API Route**: `/api/quiz/generate`
- **Powered by**: Gemini 2.5 Flash

**Features**:
- Dynamically generates NEC code questions based on:
  - Student's current progress level (0-100%)
  - Difficulty (beginner/intermediate/advanced)
  - Language preference (English/Spanish)
  - Previous mistakes and weak areas
- Provides detailed explanations with NEC code references
- Audio explanations using OpenAI TTS
- Adaptive difficulty based on performance

**How it works**:
```typescript
// Generates a quiz based on student level
const quiz = await generateQuiz({
  topic: 'Wire Ampacity and Sizing',
  difficulty: 'intermediate',
  language: 'en',
  studentLevel: 45,
  previousMistakes: ['grounding', 'GFCI requirements']
});
```

#### 2. **Voice Chat with AI Instructor** 🎙️
- **Component**: `VoiceChat.tsx`
- **API Routes**:
  - `/api/speech/transcribe` (Speech → Text)
  - `/api/chat/instructor` (AI Response)
  - `/api/speech/synthesize` (Text → Speech)
- **Powered by**: OpenAI GPT-4o + Whisper + TTS

**Features**:
- Voice or text input
- Real-time AI instructor responses
- Audio playback of AI responses
- Context-aware conversations about current topic
- Multilingual support

**How it works**:
1. Student speaks or types a question
2. Audio is transcribed to text (Whisper)
3. GPT-4o generates instructor response
4. Response is converted to speech (TTS)
5. Auto-plays audio while showing text

### For Teachers

#### 3. **AI-Powered Class Insights** 📊
- **Component**: `AIInsights.tsx`
- **API Route**: `/api/insights/class`
- **Powered by**: Gemini 2.5 Flash

**Features**:
- Comprehensive class performance analysis
- At-risk student identification
- Personalized intervention recommendations
- Celebrates class achievements
- Actionable next steps

**Insights Include**:
- **Class Overview**: Summary of overall performance
- **Celebrate Wins**: Positive achievements to recognize
- **Class Strengths**: What's working well
- **At-Risk Recommendations**: General strategies for struggling students
- **Personalized Interventions**: Specific actions for each at-risk student

**How it works**:
```typescript
const analysis = await analyzeClassProgress({
  students: [
    { name: 'Juan', progress: 45, hours: 520, status: 'at-risk' },
    // ... more students
  ],
  teacherName: 'Ms. Rodriguez'
});
```

## API Endpoints

### Quiz Generation
```
POST /api/quiz/generate
Content-Type: application/json

{
  "topic": "Wire Ampacity and Sizing",
  "difficulty": "intermediate",
  "language": "en",
  "studentLevel": 45,
  "previousMistakes": ["grounding"]
}

Response:
{
  "success": true,
  "quiz": {
    "question": "What is the maximum...",
    "options": ["15 amps", "20 amps", ...],
    "correctIndex": 0,
    "explanation": "14 AWG copper wire...",
    "necReference": "NEC 310.15(B)(16)",
    "difficulty": "intermediate",
    "topic": "Wire Ampacity and Sizing"
  }
}
```

### Student Insights
```
POST /api/insights/student
Content-Type: application/json

{
  "studentName": "Juan Garcia",
  "progress": 45,
  "hoursLogged": 520,
  "recentQuizScores": [85, 92, 78, 88],
  "weakAreas": ["grounding", "GFCI"],
  "language": "en"
}

Response:
{
  "success": true,
  "insights": {
    "motivation": "You're making great progress...",
    "strengths": ["Wire sizing", "Circuit calculations"],
    "focusAreas": ["Grounding concepts", "GFCI applications"],
    "nextSteps": ["Review NEC Article 250", ...],
    "estimatedJourneymanDate": "December 2026"
  }
}
```

### Class Analysis
```
POST /api/insights/class
Content-Type: application/json

{
  "students": [...],
  "teacherName": "Ms. Rodriguez"
}

Response:
{
  "success": true,
  "analysis": {
    "classOverview": "Your class is performing above average...",
    "atRiskRecommendations": [...],
    "classStrengths": [...],
    "suggestedInterventions": [
      {
        "studentName": "Juan Garcia",
        "issue": "Low engagement, missing assignments",
        "recommendation": "Schedule 1-on-1 check-in..."
      }
    ],
    "celebrateWins": [...]
  }
}
```

### Speech Transcription
```
POST /api/speech/transcribe
Content-Type: multipart/form-data

FormData:
  audio: [File/Blob]
  language: "en"
  prompt: "NEC code question about wire sizing"

Response:
{
  "success": true,
  "text": "What is the maximum amperage for 14 AWG wire?",
  "language": "en",
  "duration": 3.2,
  "segments": [...]
}
```

### Speech Synthesis
```
POST /api/speech/synthesize
Content-Type: application/json

{
  "text": "14 AWG copper wire is rated for 15 amps...",
  "voice": "alloy",
  "style": "speak like a patient instructor",
  "language": "en"
}

Response: audio/mpeg (MP3 file)
```

### AI Instructor Chat
```
POST /api/chat/instructor
Content-Type: application/json

{
  "message": "Can you explain grounding?",
  "history": [
    { "role": "user", "content": "Hi" },
    { "role": "assistant", "content": "Hello! How can I help?" }
  ],
  "context": "NEC Fundamentals",
  "language": "en"
}

Response:
{
  "success": true,
  "response": "Grounding is a crucial safety concept..."
}
```

## Environment Variables

Add these to your `.env.local`:

```bash
# Gemini API
GEMINI_API_KEY=your_gemini_api_key

# OpenAI API
OPENAI_API_KEY=your_openai_api_key

# Stack Auth (already configured)
NEXT_PUBLIC_STACK_PROJECT_ID=...
NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY=...
STACK_SECRET_SERVER_KEY=...
```

## File Structure

```
skillforge/
├── lib/ai/
│   ├── gemini.ts          # Gemini AI utilities
│   └── openai.ts          # OpenAI utilities
├── app/api/
│   ├── quiz/generate/     # Quiz generation endpoint
│   ├── insights/
│   │   ├── student/       # Student insights endpoint
│   │   └── class/         # Class analysis endpoint
│   ├── speech/
│   │   ├── transcribe/    # Speech-to-text endpoint
│   │   └── synthesize/    # Text-to-speech endpoint
│   └── chat/instructor/   # AI chat endpoint
├── components/
│   ├── AIQuiz.tsx         # AI quiz component
│   ├── AIInsights.tsx     # Teacher insights component
│   └── VoiceChat.tsx      # Voice interaction component
└── app/
    ├── student/dashboard/ # Student dashboard with AI features
    └── teacher/dashboard/ # Teacher dashboard with AI insights
```

## Usage Examples

### Student Dashboard
```tsx
import AIQuiz from '@/components/AIQuiz';
import VoiceChat from '@/components/VoiceChat';

// In component:
<AIQuiz
  studentProgress={45}
  language="en"
  onQuizComplete={(correct, topic) => {
    // Track student performance
  }}
/>

<VoiceChat
  language="es"
  currentTopic="NEC Fundamentals"
/>
```

### Teacher Dashboard
```tsx
import AIInsights from '@/components/AIInsights';

// In component:
<AIInsights
  students={studentsList}
  teacherName="Ms. Rodriguez"
/>
```

## AI Model Details

### Gemini 2.5 Flash
- **Speed**: Very fast (optimized for real-time generation)
- **Context Window**: 1 million tokens
- **Multimodal**: Text, images, audio, video understanding
- **Cost**: Optimized for production use
- **Best For**: Quiz generation, content analysis, insights

### OpenAI Models
- **Whisper v3**: State-of-the-art speech recognition
  - Accuracy: 95%+ across languages
  - Supports 50+ languages
- **TTS-1**: Natural sounding voice synthesis
  - 6 voice options
  - Steerable with natural language
- **GPT-4o-mini**: Fast, cost-effective reasoning
  - 128K context window
  - JSON mode support

## Personalization Features

### Student-Level Personalization
1. **Adaptive Difficulty**: Questions adjust based on progress %
2. **Weakness Targeting**: Focuses on areas where student struggles
3. **Language**: Full English/Spanish support
4. **Learning Style**: Voice, text, or visual preferences

### Teacher-Level Personalization
1. **Class-Specific Analysis**: Tailored to your students
2. **Actionable Insights**: Specific interventions per student
3. **Data-Driven**: Based on actual progress and engagement
4. **Time-Saving**: Automates assessment and planning

## Future Enhancements

### Planned Features
- ✅ Gemini 2.5 Flash Image for visual diagrams
- ✅ Veo 2 for instructional videos
- ✅ Real-time voice mode (OpenAI Realtime API)
- ✅ Multi-turn quiz conversations
- ✅ Progress prediction and forecasting
- ✅ Peer comparison analytics
- ✅ Custom quiz creation by teachers
- ✅ Student study plan generation

## Performance Considerations

### Caching
- Quiz responses cached per topic/difficulty
- Student insights regenerated on data changes
- Audio files cached with SWR strategy

### Cost Optimization
- Use GPT-4o-mini instead of GPT-4o for cost savings
- Batch quiz generation where possible
- Cache TTS audio for common phrases
- Limit context window size for chat

### Rate Limiting
- Implement per-user rate limits
- Queue non-urgent requests
- Graceful degradation when API unavailable

## Testing

Run the development server:
```bash
npm run dev
```

Test endpoints:
```bash
# Test quiz generation
curl -X POST http://localhost:3000/api/quiz/generate \
  -H "Content-Type: application/json" \
  -d '{"topic":"Wire Sizing","difficulty":"beginner","language":"en"}'

# Test class insights
curl -X POST http://localhost:3000/api/insights/class \
  -H "Content-Type: application/json" \
  -d '{"students":[...],"teacherName":"Test Teacher"}'
```

## Support

For issues or questions:
- Check API logs in development console
- Verify environment variables are set
- Ensure API keys have correct permissions
- Review rate limits and quotas

## License

This AI integration is part of SkillForge and follows the same license terms.
