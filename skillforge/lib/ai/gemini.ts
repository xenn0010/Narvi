import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// Gemini 2.5 Flash for text generation (quiz generation, content creation)
export const geminiFlash = genAI.getGenerativeModel({
  model: "gemini-2.0-flash-exp"
});

// Gemini 2.5 Flash Image for image generation
export const geminiImage = genAI.getGenerativeModel({
  model: "gemini-2.0-flash-exp" // Will use for image understanding, native image gen when available
});

/**
 * Generate personalized NEC quiz questions for a student
 */
export async function generateQuiz(params: {
  topic: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  language: 'en' | 'es';
  studentLevel?: number; // 0-100 progress percentage
  previousMistakes?: string[]; // Topics student struggled with
}) {
  const { topic, difficulty, language, studentLevel, previousMistakes } = params;

  const prompt = `You are an expert NEC (National Electrical Code) instructor creating personalized quiz questions for trade students.

Generate 1 multiple-choice quiz question with the following requirements:

TOPIC: ${topic}
DIFFICULTY: ${difficulty}
STUDENT LEVEL: ${studentLevel || 0}% progress to journeyman
LANGUAGE: ${language === 'es' ? 'Spanish' : 'English'}
${previousMistakes && previousMistakes.length > 0 ? `FOCUS AREAS (student struggled with): ${previousMistakes.join(', ')}` : ''}

The question should:
1. Be relevant to electrical apprenticeship training
2. Reference specific NEC codes and tables
3. Be practical and applicable to real job sites
4. Have 4 answer options with only 1 correct answer
5. Include a detailed explanation referencing NEC code sections

Return ONLY valid JSON in this exact format:
{
  "question": "The question text here",
  "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
  "correctIndex": 0,
  "explanation": "Detailed explanation with NEC reference",
  "necReference": "NEC 310.15(B)(16)",
  "difficulty": "${difficulty}",
  "topic": "${topic}"
}`;

  const result = await geminiFlash.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  // Extract JSON from response (handle markdown code blocks)
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('Failed to generate valid quiz question');
  }

  return JSON.parse(jsonMatch[0]);
}

/**
 * Generate personalized learning insights for a student
 */
export async function generateStudentInsights(params: {
  studentName: string;
  progress: number;
  hoursLogged: number;
  recentQuizScores: number[];
  weakAreas: string[];
  language: 'en' | 'es';
}) {
  const { studentName, progress, hoursLogged, recentQuizScores, weakAreas, language } = params;

  const avgScore = recentQuizScores.length > 0
    ? recentQuizScores.reduce((a, b) => a + b, 0) / recentQuizScores.length
    : 0;

  const prompt = `You are an expert NEC instructor providing personalized guidance to apprentice electricians.

STUDENT PROFILE:
- Name: ${studentName}
- Progress: ${progress}% to Journeyman
- Hours Logged: ${hoursLogged} / 8,000
- Average Quiz Score: ${avgScore.toFixed(1)}%
- Weak Areas: ${weakAreas.join(', ')}
- Language: ${language === 'es' ? 'Spanish' : 'English'}

Generate personalized, encouraging insights and recommendations for this student in ${language === 'es' ? 'Spanish' : 'English'}.

Return ONLY valid JSON in this exact format:
{
  "motivation": "Brief encouraging message (2-3 sentences)",
  "strengths": ["Strength 1", "Strength 2"],
  "focusAreas": ["Area 1 to improve", "Area 2 to improve"],
  "nextSteps": ["Action 1", "Action 2", "Action 3"],
  "estimatedJourneymanDate": "Estimated date based on current pace"
}`;

  const result = await geminiFlash.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('Failed to generate student insights');
  }

  return JSON.parse(jsonMatch[0]);
}

/**
 * Analyze teacher's class and provide insights
 */
export async function analyzeClassProgress(params: {
  students: Array<{
    name: string;
    progress: number;
    hours: number;
    status: 'on-track' | 'at-risk' | 'excellent';
    lastActivity: string;
  }>;
  teacherName: string;
}) {
  const { students, teacherName } = params;

  const atRiskStudents = students.filter(s => s.status === 'at-risk');
  const avgProgress = students.reduce((sum, s) => sum + s.progress, 0) / students.length;

  const prompt = `You are an expert educational consultant analyzing a trade school class.

TEACHER: ${teacherName}
TOTAL STUDENTS: ${students.length}
AVERAGE PROGRESS: ${avgProgress.toFixed(1)}%
AT-RISK STUDENTS: ${atRiskStudents.length}

AT-RISK STUDENT DETAILS:
${atRiskStudents.map(s => `- ${s.name}: ${s.progress}% progress, ${s.hours} hours, last active ${s.lastActivity}`).join('\n')}

Provide actionable insights and recommendations for the teacher.

Return ONLY valid JSON in this exact format:
{
  "classOverview": "Brief summary of class performance",
  "atRiskRecommendations": ["Specific action 1", "Specific action 2", "Specific action 3"],
  "classStrengths": ["Strength 1", "Strength 2"],
  "suggestedInterventions": [
    {
      "studentName": "Student name",
      "issue": "Specific issue",
      "recommendation": "Specific action to take"
    }
  ],
  "celebrateWins": ["Win 1", "Win 2"]
}`;

  const result = await geminiFlash.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('Failed to generate class analysis');
  }

  return JSON.parse(jsonMatch[0]);
}

/**
 * Generate visual diagram explanation for NEC concepts
 */
export async function generateConceptImage(params: {
  concept: string;
  description: string;
  language: 'en' | 'es';
}) {
  const { concept, description, language } = params;

  const prompt = `Create a clear, educational diagram illustrating this electrical concept for apprentice electricians:

CONCEPT: ${concept}
DESCRIPTION: ${description}
LANGUAGE: ${language === 'es' ? 'Spanish' : 'English'}

The image should:
- Be technical but easy to understand
- Use standard electrical symbols
- Include labels in ${language === 'es' ? 'Spanish' : 'English'}
- Follow NEC standards
- Be suitable for job site reference`;

  // Note: Gemini 2.5 Flash Image generation - currently using text model
  // When image generation API is available, this will generate actual images
  const result = await geminiFlash.generateContent(prompt);
  const response = await result.response;

  return {
    concept,
    description: response.text(),
    imageUrl: null, // Will be populated when image generation API is available
    language
  };
}

export default {
  generateQuiz,
  generateStudentInsights,
  analyzeClassProgress,
  generateConceptImage
};
