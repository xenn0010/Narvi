import { LingoDotDevEngine } from "lingo.dev/sdk";

// Initialize Lingo.dev translation engine
const lingoDotDev = new LingoDotDevEngine({
  apiKey: process.env.LINGO_API_KEY || '',
});

/**
 * Translate simple text to target language
 */
export async function translateText(params: {
  text: string;
  targetLanguage: 'es' | 'en' | 'vi' | 'zh' | 'fr';
  sourceLanguage?: string;
}) {
  const { text, targetLanguage, sourceLanguage } = params;

  try {
    const result = await lingoDotDev.localizeText({
      text,
      targetLang: targetLanguage,
      sourceLang: sourceLanguage || 'auto', // Auto-detect source language
    });

    return {
      translatedText: result,
      targetLanguage,
      originalText: text
    };
  } catch (error) {
    console.error('Lingo.dev text translation error:', error);
    throw new Error('Failed to translate text');
  }
}

/**
 * Translate an entire object (JSON) with nested values
 * Perfect for quiz questions, student data, etc.
 */
export async function translateObject(params: {
  data: Record<string, any>;
  targetLanguage: 'es' | 'en' | 'vi' | 'zh' | 'fr';
  sourceLanguage?: string;
}) {
  const { data, targetLanguage, sourceLanguage } = params;

  try {
    const result = await lingoDotDev.localizeObject({
      object: data,
      targetLang: targetLanguage,
      sourceLang: sourceLanguage || 'auto',
    });

    return {
      translatedData: result,
      targetLanguage,
      originalData: data
    };
  } catch (error) {
    console.error('Lingo.dev object translation error:', error);
    throw new Error('Failed to translate object');
  }
}

/**
 * Translate to multiple languages at once
 * Useful for creating multilingual content
 */
export async function translateToMultipleLanguages(params: {
  text: string;
  targetLanguages: Array<'es' | 'en' | 'vi' | 'zh' | 'fr'>;
  sourceLanguage?: string;
}) {
  const { text, targetLanguages, sourceLanguage } = params;

  try {
    const results = await lingoDotDev.batchLocalizeText({
      text,
      targetLangs: targetLanguages,
      sourceLang: sourceLanguage || 'auto',
    });

    return targetLanguages.map((lang, index) => ({
      language: lang,
      translatedText: results[index],
      originalText: text
    }));
  } catch (error) {
    console.error('Lingo.dev batch translation error:', error);
    throw new Error('Failed to batch translate');
  }
}

/**
 * Translate chat messages while preserving speaker names
 * Perfect for student-teacher chat or forum discussions
 */
export async function translateChat(params: {
  messages: Array<{
    speaker: string;
    message: string;
  }>;
  targetLanguage: 'es' | 'en' | 'vi' | 'zh' | 'fr';
  sourceLanguage?: string;
}) {
  const { messages, targetLanguage, sourceLanguage } = params;

  try {
    const result = await lingoDotDev.localizeChat({
      chat: messages,
      targetLang: targetLanguage,
      sourceLang: sourceLanguage || 'auto',
    });

    return {
      translatedMessages: result,
      targetLanguage,
      originalMessages: messages
    };
  } catch (error) {
    console.error('Lingo.dev chat translation error:', error);
    throw new Error('Failed to translate chat');
  }
}

/**
 * Translate HTML content while preserving markup
 * Perfect for lesson content, documentation, etc.
 */
export async function translateHtml(params: {
  html: string;
  targetLanguage: 'es' | 'en' | 'vi' | 'zh' | 'fr';
  sourceLanguage?: string;
}) {
  const { html, targetLanguage, sourceLanguage } = params;

  try {
    const result = await lingoDotDev.localizeHtml({
      html,
      targetLang: targetLanguage,
      sourceLang: sourceLanguage || 'auto',
    });

    return {
      translatedHtml: result,
      targetLanguage,
      originalHtml: html
    };
  } catch (error) {
    console.error('Lingo.dev HTML translation error:', error);
    throw new Error('Failed to translate HTML');
  }
}

/**
 * Translate quiz question with all options and explanation
 */
export async function translateQuiz(params: {
  quiz: {
    question: string;
    options: string[];
    explanation: string;
    necReference?: string;
  };
  targetLanguage: 'es' | 'en' | 'vi' | 'zh' | 'fr';
}) {
  const { quiz, targetLanguage } = params;

  try {
    const quizObject = {
      question: quiz.question,
      option1: quiz.options[0],
      option2: quiz.options[1],
      option3: quiz.options[2],
      option4: quiz.options[3],
      explanation: quiz.explanation,
      necReference: quiz.necReference || ''
    };

    const translated = await lingoDotDev.localizeObject({
      object: quizObject,
      targetLang: targetLanguage,
      sourceLang: 'en',
    });

    return {
      question: translated.question,
      options: [
        translated.option1,
        translated.option2,
        translated.option3,
        translated.option4
      ],
      explanation: translated.explanation,
      necReference: translated.necReference,
      targetLanguage
    };
  } catch (error) {
    console.error('Lingo.dev quiz translation error:', error);
    throw new Error('Failed to translate quiz');
  }
}

/**
 * Translate lesson/module content
 */
export async function translateLesson(params: {
  lesson: {
    title: string;
    description: string;
    content: string;
    objectives?: string[];
  };
  targetLanguage: 'es' | 'en' | 'vi' | 'zh' | 'fr';
}) {
  const { lesson, targetLanguage } = params;

  try {
    const lessonObject = {
      title: lesson.title,
      description: lesson.description,
      content: lesson.content,
      objective1: lesson.objectives?.[0] || '',
      objective2: lesson.objectives?.[1] || '',
      objective3: lesson.objectives?.[2] || '',
    };

    const translated = await lingoDotDev.localizeObject({
      object: lessonObject,
      targetLang: targetLanguage,
      sourceLang: 'en',
    });

    return {
      title: translated.title,
      description: translated.description,
      content: translated.content,
      objectives: [
        translated.objective1,
        translated.objective2,
        translated.objective3
      ].filter(obj => obj.length > 0),
      targetLanguage
    };
  } catch (error) {
    console.error('Lingo.dev lesson translation error:', error);
    throw new Error('Failed to translate lesson');
  }
}

export default {
  translateText,
  translateObject,
  translateToMultipleLanguages,
  translateChat,
  translateHtml,
  translateQuiz,
  translateLesson
};
