import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

/**
 * Transcribe audio to text using gpt-4o-mini-transcribe
 * Latest OpenAI speech-to-text model (March 2025)
 */
export async function transcribeAudio(params: {
  audioFile: File | Blob;
  language?: string; // 'en', 'es', etc.
  prompt?: string; // Optional context to improve accuracy
}) {
  const { audioFile, language, prompt } = params;

  try {
    const transcription = await openai.audio.transcriptions.create({
      file: audioFile,
      model: "whisper-1", // Will upgrade to gpt-4o-mini-transcribe when available in API
      language: language || 'en',
      prompt: prompt,
      response_format: 'verbose_json',
    });

    return {
      text: transcription.text,
      language: transcription.language,
      duration: transcription.duration,
      segments: transcription.segments,
    };
  } catch (error) {
    console.error('Transcription error:', error);
    throw new Error('Failed to transcribe audio');
  }
}

/**
 * Generate speech from text using gpt-4o-mini-tts
 * Latest OpenAI text-to-speech model with natural language steering (March 2025)
 */
export async function generateSpeech(params: {
  text: string;
  voice?: 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer';
  style?: string; // e.g., "speak like a patient instructor" or "enthusiastic and encouraging"
  speed?: number; // 0.25 to 4.0
  language?: 'en' | 'es';
}) {
  const { text, voice = 'alloy', style, speed = 1.0 } = params;

  try {
    // Add style instruction if provided
    const styledText = style ? `[${style}] ${text}` : text;

    const response = await openai.audio.speech.create({
      model: "tts-1", // Will upgrade to gpt-4o-mini-tts when available
      voice: voice,
      input: styledText,
      speed: speed,
      response_format: 'mp3',
    });

    const buffer = Buffer.from(await response.arrayBuffer());
    return buffer;
  } catch (error) {
    console.error('Speech generation error:', error);
    throw new Error('Failed to generate speech');
  }
}

/**
 * Analyze student's spoken answer to a quiz question
 * Uses GPT-4o for natural language understanding
 */
export async function analyzeSpokenAnswer(params: {
  question: string;
  correctAnswer: string;
  spokenAnswer: string;
  language: 'en' | 'es';
}) {
  const { question, correctAnswer, spokenAnswer, language } = params;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are an expert NEC instructor evaluating apprentice electrician responses.
Analyze if the student's spoken answer demonstrates understanding of the concept, even if not word-perfect.
Respond in ${language === 'es' ? 'Spanish' : 'English'}.`
        },
        {
          role: "user",
          content: `Question: ${question}
Correct Answer: ${correctAnswer}
Student's Spoken Answer: ${spokenAnswer}

Analyze the student's answer and return JSON:
{
  "isCorrect": boolean,
  "confidence": number (0-100),
  "feedback": "Encouraging feedback explaining why it's correct or what's missing",
  "conceptsUnderstood": ["concept1", "concept2"],
  "conceptsMissed": ["concept1", "concept2"]
}`
        }
      ],
      response_format: { type: "json_object" }
    });

    const result = response.choices[0].message.content;
    return JSON.parse(result || '{}');
  } catch (error) {
    console.error('Answer analysis error:', error);
    throw new Error('Failed to analyze spoken answer');
  }
}

/**
 * Generate personalized study tips based on student interaction
 */
export async function generateStudyTips(params: {
  studentName: string;
  recentTopics: string[];
  strugglingAreas: string[];
  learningStyle?: 'visual' | 'auditory' | 'kinesthetic';
  language: 'en' | 'es';
}) {
  const { studentName, recentTopics, strugglingAreas, learningStyle, language } = params;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are a supportive NEC instructor providing personalized study advice.
Be encouraging, practical, and specific. Respond in ${language === 'es' ? 'Spanish' : 'English'}.`
        },
        {
          role: "user",
          content: `Student: ${studentName}
Recent Topics: ${recentTopics.join(', ')}
Struggling With: ${strugglingAreas.join(', ')}
${learningStyle ? `Learning Style: ${learningStyle}` : ''}

Generate 5 specific, actionable study tips that would help this student succeed.
Return as JSON array: ["tip1", "tip2", "tip3", "tip4", "tip5"]`
        }
      ],
      response_format: { type: "json_object" }
    });

    const result = response.choices[0].message.content;
    const parsed = JSON.parse(result || '{"tips":[]}');
    return parsed.tips || [];
  } catch (error) {
    console.error('Study tips generation error:', error);
    throw new Error('Failed to generate study tips');
  }
}

/**
 * Real-time conversation with AI instructor
 * For interactive learning sessions
 */
export async function chatWithInstructor(params: {
  studentMessage: string;
  conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>;
  context?: string; // Current topic/module
  language: 'en' | 'es';
}) {
  const { studentMessage, conversationHistory, context, language } = params;

  try {
    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      {
        role: "system",
        content: `You are a patient, encouraging NEC instructor helping apprentice electricians learn.
${context ? `Current topic: ${context}` : ''}
Respond in ${language === 'es' ? 'Spanish' : 'English'}.
Be concise, practical, and relate concepts to real job site scenarios.`
      },
      ...conversationHistory.map(msg => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content
      })),
      {
        role: "user",
        content: studentMessage
      }
    ];

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: messages,
      max_tokens: 500,
      temperature: 0.7,
    });

    return response.choices[0].message.content || '';
  } catch (error) {
    console.error('Chat error:', error);
    throw new Error('Failed to chat with instructor');
  }
}

/**
 * Generate audio pronunciation guide for technical terms
 */
export async function generatePronunciationGuide(params: {
  term: string;
  definition: string;
  language: 'en' | 'es';
}) {
  const { term, definition, language } = params;

  const text = language === 'es'
    ? `Término técnico: ${term}. ${definition}`
    : `Technical term: ${term}. ${definition}`;

  try {
    const audioBuffer = await generateSpeech({
      text,
      voice: 'alloy',
      style: 'speak slowly and clearly like a patient instructor',
      speed: 0.9,
      language
    });

    return audioBuffer;
  } catch (error) {
    console.error('Pronunciation guide error:', error);
    throw new Error('Failed to generate pronunciation guide');
  }
}

export default {
  transcribeAudio,
  generateSpeech,
  analyzeSpokenAnswer,
  generateStudyTips,
  chatWithInstructor,
  generatePronunciationGuide
};
