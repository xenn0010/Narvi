# 🌍 Lingo.dev Translation Integration

## Overview

SkillForge integrates **Lingo.dev** for instant, AI-powered translation of educational content. This enables students to learn in their native language (English, Spanish, Vietnamese, Chinese, French) and allows teachers to translate lessons instantly without copy-paste workflows.

## What is Lingo.dev?

Lingo.dev is an AI-powered localization toolkit that provides:
- **Instant translation** - Real-time content translation
- **Context-aware** - Understands technical terminology (NEC codes, electrical terms)
- **Structure preservation** - Maintains formatting in HTML, JSON, and objects
- **Chat translation** - Translates conversations while preserving speaker names
- **Batch translation** - Translate to multiple languages simultaneously

## Installation

Lingo.dev SDK is already installed:

```bash
npm install lingo.dev
```

## Configuration

Add your Lingo.dev API key to `.env.local`:

```bash
LINGO_API_KEY=your_lingo_api_key_here
```

**Get your API key:**
1. Go to [Lingo.dev Dashboard](https://lingo.dev)
2. Create a project or select existing project
3. Copy your API key from project settings
4. Add to `.env.local`

## Features Implemented

### 1. **Text Translation** 📝
Simple text translation with auto-language detection

**API Endpoint:**
```
POST /api/translate/text
Content-Type: application/json

{
  "text": "What is the maximum amperage for 14 AWG wire?",
  "targetLanguage": "es",
  "sourceLanguage": "en"  // optional, auto-detects if omitted
}

Response:
{
  "success": true,
  "translatedText": "¿Cuál es el amperaje máximo para cable 14 AWG?",
  "targetLanguage": "es",
  "originalText": "What is the maximum amperage for 14 AWG wire?"
}
```

### 2. **Quiz Translation** 🎓
Translates entire quiz questions including options and explanations

**API Endpoint:**
```
POST /api/translate/quiz
Content-Type: application/json

{
  "quiz": {
    "question": "What is the maximum amperage load for 14 AWG copper wire?",
    "options": ["15 amps", "20 amps", "30 amps", "40 amps"],
    "explanation": "14 AWG copper wire is rated for 15 amps...",
    "necReference": "NEC 310.15(B)(16)"
  },
  "targetLanguage": "es"
}

Response:
{
  "success": true,
  "translatedQuiz": {
    "question": "¿Cuál es la carga máxima de amperaje para cable de cobre 14 AWG?",
    "options": ["15 amperios", "20 amperios", "30 amperios", "40 amperios"],
    "explanation": "El cable de cobre 14 AWG está clasificado para 15 amperios...",
    "necReference": "NEC 310.15(B)(16)",
    "targetLanguage": "es"
  }
}
```

### 3. **Lesson Translation** 📚
Translates complete lesson modules including title, description, content, and objectives

**API Endpoint:**
```
POST /api/translate/lesson
Content-Type: application/json

{
  "lesson": {
    "title": "NEC Fundamentals - Wire Sizing",
    "description": "Learn how to properly size electrical conductors",
    "content": "Wire sizing is critical for electrical safety...",
    "objectives": [
      "Understand NEC ampacity tables",
      "Calculate wire size for circuits",
      "Apply safety factors"
    ]
  },
  "targetLanguage": "es"
}

Response:
{
  "success": true,
  "translatedLesson": {
    "title": "Fundamentos NEC - Dimensionamiento de Cables",
    "description": "Aprende a dimensionar correctamente los conductores eléctricos",
    "content": "El dimensionamiento de cables es crítico para la seguridad eléctrica...",
    "objectives": [
      "Comprender las tablas de amperaje del NEC",
      "Calcular el tamaño del cable para circuitos",
      "Aplicar factores de seguridad"
    ],
    "targetLanguage": "es"
  }
}
```

## Translation Functions

### Available Functions in `lib/translation/lingo.ts`:

```typescript
// 1. Simple text translation
translateText({
  text: string,
  targetLanguage: 'es' | 'en' | 'vi' | 'zh' | 'fr',
  sourceLanguage?: string
})

// 2. Object translation (preserves structure)
translateObject({
  data: Record<string, any>,
  targetLanguage: 'es' | 'en' | 'vi' | 'zh' | 'fr',
  sourceLanguage?: string
})

// 3. Multi-language translation
translateToMultipleLanguages({
  text: string,
  targetLanguages: Array<'es' | 'en' | 'vi' | 'zh' | 'fr'>,
  sourceLanguage?: string
})

// 4. Chat message translation
translateChat({
  messages: Array<{ speaker: string, message: string }>,
  targetLanguage: 'es' | 'en' | 'vi' | 'zh' | 'fr',
  sourceLanguage?: string
})

// 5. HTML translation (preserves markup)
translateHtml({
  html: string,
  targetLanguage: 'es' | 'en' | 'vi' | 'zh' | 'fr',
  sourceLanguage?: string
})

// 6. Quiz translation
translateQuiz({
  quiz: {
    question: string,
    options: string[],
    explanation: string,
    necReference?: string
  },
  targetLanguage: 'es' | 'en' | 'vi' | 'zh' | 'fr'
})

// 7. Lesson translation
translateLesson({
  lesson: {
    title: string,
    description: string,
    content: string,
    objectives?: string[]
  },
  targetLanguage: 'es' | 'en' | 'vi' | 'zh' | 'fr'
})
```

## Supported Languages

| Language | Code | Status |
|----------|------|--------|
| English | `en` | ✅ Fully supported |
| Spanish | `es` | ✅ Fully supported |
| Vietnamese | `vi` | ✅ Fully supported |
| Chinese | `zh` | ✅ Fully supported |
| French | `fr` | ✅ Fully supported |

## Use Cases

### For Students:
1. **Quiz Questions** - See quiz questions in native language
2. **Explanations** - Understand complex NEC concepts in Spanish/Vietnamese
3. **Lesson Content** - Read learning materials in preferred language
4. **Real-time Toggle** - Switch between languages with one click

### For Teachers:
1. **Lesson Translation** - Translate entire lessons to multiple languages
2. **Student Communication** - Translate messages to students' native languages
3. **Content Creation** - Create content once, translate instantly
4. **Compliance Export** - Generate multilingual reports for NCCER/RAPIDS

## Integration Examples

### Student Dashboard - Real-time Translation

```typescript
'use client';

import { useState } from 'react';

export default function QuizComponent() {
  const [language, setLanguage] = useState<'en' | 'es'>('en');
  const [translatedQuiz, setTranslatedQuiz] = useState(null);

  const translateQuizToSpanish = async () => {
    const response = await fetch('/api/translate/quiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        quiz: originalQuiz,
        targetLanguage: 'es'
      })
    });

    const data = await response.json();
    if (data.success) {
      setTranslatedQuiz(data.translatedQuiz);
      setLanguage('es');
    }
  };

  return (
    <div>
      <button onClick={translateQuizToSpanish}>
        🌍 Ver en Español
      </button>
      {/* Display quiz */}
    </div>
  );
}
```

### Teacher Dashboard - Translate Lesson Content

```typescript
const handleTranslateLesson = async (lesson, targetLang) => {
  try {
    const response = await fetch('/api/translate/lesson', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        lesson,
        targetLanguage: targetLang
      })
    });

    const data = await response.json();
    if (data.success) {
      // Save translated lesson to database
      await saveLesson(data.translatedLesson);
      alert(`Lesson translated to ${targetLang}!`);
    }
  } catch (error) {
    console.error('Translation failed:', error);
  }
};
```

## File Structure

```
skillforge/
├── lib/translation/
│   └── lingo.ts              # Lingo.dev service functions
├── app/api/translate/
│   ├── text/route.ts         # Text translation endpoint
│   ├── quiz/route.ts         # Quiz translation endpoint
│   └── lesson/route.ts       # Lesson translation endpoint
└── .env.local                # LINGO_API_KEY configuration
```

## Performance

**Translation Speed:**
- Simple text: ~200-500ms
- Quiz (4 options + explanation): ~800ms-1.5s
- Full lesson: ~1-3s depending on content length
- Batch (multiple languages): ~2-5s

**Caching Strategy:**
- Cache translated content in database
- Use SWR for client-side caching
- Pre-translate common content during build

## Cost Optimization

**Lingo.dev Pricing:**
- Free tier: 100,000 characters/month
- Paid: $0.20 per 1M characters

**Optimization Tips:**
1. Cache translations in database
2. Pre-translate common content (quizzes, lessons)
3. Only translate on-demand for user-generated content
4. Batch translate during off-peak hours

## Error Handling

All translation functions include error handling:

```typescript
try {
  const result = await translateText({
    text: 'Hello',
    targetLanguage: 'es'
  });
  console.log(result.translatedText); // "Hola"
} catch (error) {
  console.error('Translation failed:', error);
  // Fallback to original language or show error message
}
```

## Testing Translation

### Test the API endpoint:

```bash
# Test text translation
curl -X POST http://localhost:3000/api/translate/text \
  -H "Content-Type: application/json" \
  -d '{"text":"Hello, how are you?","targetLanguage":"es"}'

# Test quiz translation
curl -X POST http://localhost:3000/api/translate/quiz \
  -H "Content-Type: application/json" \
  -d '{"quiz":{"question":"What is NEC?","options":["National Electrical Code","..."]},"targetLanguage":"es"}'
```

## Benefits

### For Trade Schools:
- **Inclusivity** - Support non-English speaking students
- **Compliance** - Meet multilingual requirements
- **Retention** - Reduce dropout rates among ESL students
- **Scalability** - Expand to new communities easily

### Technical Benefits:
- **No Copy-Paste** - Translate directly in the app
- **Context-Aware** - Understands electrical terminology
- **Structure Preservation** - Maintains formatting
- **Instant** - Real-time translation, no waiting

## Future Enhancements

- ✅ Auto-detect student's preferred language
- ✅ Pre-translate all quiz banks
- ✅ Voice translation (TTS in multiple languages)
- ✅ Translation memory for consistency
- ✅ Custom glossary for NEC terms
- ✅ Vietnamese and Chinese support for diverse communities

## Support

For Lingo.dev issues:
1. Check API key is correct in `.env.local`
2. Verify Lingo.dev dashboard shows active project
3. Review API quota/limits
4. Check browser console for errors
5. Contact Lingo.dev support: https://lingo.dev/support

## Documentation

- **Lingo.dev Docs**: https://docs.lingo.dev
- **JavaScript SDK**: https://docs.lingo.dev/setup/sdk
- **API Reference**: https://docs.lingo.dev/api
- **NPM Package**: https://www.npmjs.com/package/lingo.dev

---

🌍 **Lingo.dev makes SkillForge accessible to trade students worldwide!**
