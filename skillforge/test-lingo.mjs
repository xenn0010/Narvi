import { LingoDotDevEngine } from "lingo.dev/sdk";
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '.env.local') });

console.log('🌍 Testing Lingo.dev Integration\n');
console.log('API Key present:', !!process.env.LINGO_API_KEY);
console.log('API Key starts with:', process.env.LINGO_API_KEY?.substring(0, 10) + '...\n');

// Initialize Lingo.dev
const lingo = new LingoDotDevEngine({
  apiKey: process.env.LINGO_API_KEY || '',
});

async function runTests() {
  try {
    // Test 1: Simple text translation
    console.log('Test 1: Simple Text Translation');
    console.log('─'.repeat(50));
    const text = "Hello, how are you?";
    console.log('Original (EN):', text);

    const result1 = await lingo.localizeText({
      text,
      targetLang: 'es',
      sourceLang: 'en',
    });

    console.log('Translated (ES):', result1);
    console.log('✅ Test 1 PASSED\n');

    // Test 2: Quiz translation
    console.log('Test 2: Quiz Translation');
    console.log('─'.repeat(50));
    const quizObject = {
      question: "What is the maximum amperage load for 14 AWG copper wire?",
      option1: "15 amps",
      option2: "20 amps",
      option3: "30 amps",
      option4: "40 amps",
      explanation: "14 AWG copper wire is rated for a maximum of 15 amps according to NEC Table 310.15(B)(16).",
    };

    console.log('Original Quiz:');
    console.log(JSON.stringify(quizObject, null, 2));

    const result2 = await lingo.localizeObject({
      object: quizObject,
      targetLang: 'es',
      sourceLang: 'en',
    });

    console.log('\nTranslated Quiz (Spanish):');
    console.log(JSON.stringify(result2, null, 2));
    console.log('✅ Test 2 PASSED\n');

    // Test 3: Batch translation
    console.log('Test 3: Batch Translation (Multiple Languages)');
    console.log('─'.repeat(50));
    const textToBatch = "Welcome to SkillForge!";
    console.log('Original:', textToBatch);

    const result3 = await lingo.batchLocalizeText({
      text: textToBatch,
      targetLangs: ['es', 'vi', 'fr'],
      sourceLang: 'en',
    });

    console.log('Spanish:', result3[0]);
    console.log('Vietnamese:', result3[1]);
    console.log('French:', result3[2]);
    console.log('✅ Test 3 PASSED\n');

    // Test 4: Chat translation
    console.log('Test 4: Chat Translation');
    console.log('─'.repeat(50));
    const chat = [
      { speaker: "Student", message: "Can you help me with wire sizing?" },
      { speaker: "Teacher", message: "Of course! What do you need to know?" }
    ];

    console.log('Original Chat:');
    console.log(JSON.stringify(chat, null, 2));

    const result4 = await lingo.localizeChat({
      chat,
      targetLang: 'es',
      sourceLang: 'en',
    });

    console.log('\nTranslated Chat (Spanish):');
    console.log(JSON.stringify(result4, null, 2));
    console.log('✅ Test 4 PASSED\n');

    console.log('═'.repeat(50));
    console.log('🎉 ALL TESTS PASSED!');
    console.log('═'.repeat(50));
    console.log('\nLingo.dev is working correctly!');
    console.log('You can now use translation in your SkillForge app.\n');

  } catch (error) {
    console.error('\n❌ TEST FAILED:');
    console.error(error.message);
    console.error('\nFull error:');
    console.error(error);
    process.exit(1);
  }
}

runTests();
