import { GoogleGenerativeAI } from "@google/generative-ai";
import OpenAI from 'openai';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '.env.local') });

console.log('\n🤖 SkillForge AI Backend System Test\n');
console.log('═'.repeat(60));

// Check API keys
console.log('\n📋 API Key Status:');
console.log('─'.repeat(60));
console.log('Gemini API Key:', process.env.GEMINI_API_KEY ? `✅ Present (${process.env.GEMINI_API_KEY.substring(0, 10)}...)` : '❌ Missing');
console.log('OpenAI API Key:', process.env.OPENAI_API_KEY ? `✅ Present (${process.env.OPENAI_API_KEY.substring(0, 10)}...)` : '❌ Missing');
console.log('Stack Auth Project ID:', process.env.NEXT_PUBLIC_STACK_PROJECT_ID ? '✅ Present' : '❌ Missing');

// Initialize AI clients
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || '' });

async function testGeminiQuizGeneration() {
  console.log('\n\n🎓 Test 1: Gemini Quiz Generation');
  console.log('═'.repeat(60));

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    const prompt = `You are an expert NEC (National Electrical Code) instructor creating personalized quiz questions for trade students.

Generate 1 multiple-choice quiz question with the following requirements:

TOPIC: Wire Ampacity and Sizing
DIFFICULTY: beginner
STUDENT LEVEL: 15% progress to journeyman
LANGUAGE: English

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
  "difficulty": "beginner",
  "topic": "Wire Ampacity and Sizing"
}`;

    console.log('Sending request to Gemini 2.0 Flash...');
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Extract JSON
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in response');
    }

    const quiz = JSON.parse(jsonMatch[0]);

    console.log('\n✅ Quiz Generated Successfully!\n');
    console.log('Question:', quiz.question);
    console.log('\nOptions:');
    quiz.options.forEach((opt, i) => {
      console.log(`  ${String.fromCharCode(65 + i)}) ${opt}${i === quiz.correctIndex ? ' ✓' : ''}`);
    });
    console.log('\nCorrect Answer:', String.fromCharCode(65 + quiz.correctIndex));
    console.log('Explanation:', quiz.explanation);
    console.log('NEC Reference:', quiz.necReference);

    return { success: true, quiz };
  } catch (error) {
    console.error('\n❌ Gemini Test FAILED:');
    console.error('Error:', error.message);
    return { success: false, error: error.message };
  }
}

async function testGeminiInsights() {
  console.log('\n\n📊 Test 2: Gemini Class Insights');
  console.log('═'.repeat(60));

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    const students = [
      { name: 'Juan Garcia', progress: 45, hours: 520, status: 'at-risk', lastActivity: '3 days ago' },
      { name: 'Maria Lopez', progress: 95, hours: 1240, status: 'excellent', lastActivity: '5 minutes ago' }
    ];

    const prompt = `You are an expert educational consultant analyzing a trade school class.

TEACHER: Ms. Rodriguez
TOTAL STUDENTS: 2
AVERAGE PROGRESS: 70%
AT-RISK STUDENTS: 1

AT-RISK STUDENT DETAILS:
- Juan Garcia: 45% progress, 520 hours, last active 3 days ago

Provide actionable insights and recommendations for the teacher.

Return ONLY valid JSON in this exact format:
{
  "classOverview": "Brief summary of class performance",
  "atRiskRecommendations": ["Specific action 1", "Specific action 2"],
  "classStrengths": ["Strength 1", "Strength 2"],
  "celebrateWins": ["Win 1", "Win 2"]
}`;

    console.log('Analyzing class with Gemini...');
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in response');
    }

    const insights = JSON.parse(jsonMatch[0]);

    console.log('\n✅ Insights Generated Successfully!\n');
    console.log('Class Overview:', insights.classOverview);
    console.log('\nAt-Risk Recommendations:');
    insights.atRiskRecommendations.forEach((rec, i) => {
      console.log(`  ${i + 1}. ${rec}`);
    });
    console.log('\nCelebrate Wins:');
    insights.celebrateWins.forEach((win, i) => {
      console.log(`  🎉 ${win}`);
    });

    return { success: true, insights };
  } catch (error) {
    console.error('\n❌ Gemini Insights Test FAILED:');
    console.error('Error:', error.message);
    return { success: false, error: error.message };
  }
}

async function testOpenAIChat() {
  console.log('\n\n💬 Test 3: OpenAI Chat (GPT-4o-mini)');
  console.log('═'.repeat(60));

  try {
    console.log('Sending chat request to GPT-4o-mini...');

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a patient NEC instructor helping apprentice electricians learn. Be concise and practical."
        },
        {
          role: "user",
          content: "Can you explain what GFCI stands for and when it's required?"
        }
      ],
      max_tokens: 200,
    });

    const answer = response.choices[0].message.content;

    console.log('\n✅ Chat Response Generated!\n');
    console.log('Student Question: "Can you explain what GFCI stands for and when it\'s required?"');
    console.log('\nAI Instructor Response:');
    console.log(answer);

    return { success: true, response: answer };
  } catch (error) {
    console.error('\n❌ OpenAI Chat Test FAILED:');
    console.error('Error:', error.message);
    return { success: false, error: error.message };
  }
}

async function testOpenAITTS() {
  console.log('\n\n🔊 Test 4: OpenAI Text-to-Speech');
  console.log('═'.repeat(60));

  try {
    console.log('Generating speech audio...');

    const response = await openai.audio.speech.create({
      model: "tts-1",
      voice: "alloy",
      input: "Welcome to SkillForge! Let's learn about electrical codes together.",
    });

    const buffer = Buffer.from(await response.arrayBuffer());

    console.log('\n✅ Audio Generated Successfully!');
    console.log('Audio size:', buffer.length, 'bytes');
    console.log('Format: MP3');
    console.log('Voice: Alloy');

    return { success: true, audioSize: buffer.length };
  } catch (error) {
    console.error('\n❌ OpenAI TTS Test FAILED:');
    console.error('Error:', error.message);
    return { success: false, error: error.message };
  }
}

async function runAllTests() {
  const results = {
    geminiQuiz: null,
    geminiInsights: null,
    openaiChat: null,
    openaiTTS: null
  };

  // Test Gemini
  if (process.env.GEMINI_API_KEY) {
    results.geminiQuiz = await testGeminiQuizGeneration();
    results.geminiInsights = await testGeminiInsights();
  } else {
    console.log('\n⚠️  Skipping Gemini tests - API key not found');
  }

  // Test OpenAI
  if (process.env.OPENAI_API_KEY) {
    results.openaiChat = await testOpenAIChat();
    results.openaiTTS = await testOpenAITTS();
  } else {
    console.log('\n⚠️  Skipping OpenAI tests - API key not found');
  }

  // Summary
  console.log('\n\n📈 Test Summary');
  console.log('═'.repeat(60));

  const tests = [
    { name: 'Gemini Quiz Generation', result: results.geminiQuiz },
    { name: 'Gemini Class Insights', result: results.geminiInsights },
    { name: 'OpenAI Chat', result: results.openaiChat },
    { name: 'OpenAI Text-to-Speech', result: results.openaiTTS }
  ];

  tests.forEach(test => {
    if (!test.result) {
      console.log(`⊘ ${test.name}: Skipped (no API key)`);
    } else if (test.result.success) {
      console.log(`✅ ${test.name}: PASSED`);
    } else {
      console.log(`❌ ${test.name}: FAILED`);
    }
  });

  const passedTests = tests.filter(t => t.result?.success).length;
  const totalTests = tests.filter(t => t.result !== null).length;

  console.log('\n' + '═'.repeat(60));
  console.log(`🎯 Results: ${passedTests}/${totalTests} tests passed`);
  console.log('═'.repeat(60) + '\n');

  if (passedTests === totalTests && totalTests > 0) {
    console.log('🎉 ALL TESTS PASSED! Your AI backend is working perfectly!\n');
  } else if (passedTests > 0) {
    console.log('⚠️  Some tests passed. Check failed tests above.\n');
  } else {
    console.log('❌ No tests passed. Check your API keys and configuration.\n');
  }
}

runAllTests().catch(console.error);
