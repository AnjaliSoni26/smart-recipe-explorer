require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function testGenAI() {
    try {
        console.log('🧪 Testing Google Generative AI...\n');

        const apiKey = process.env.GENAI_API_KEY;

        if (!apiKey) {
            console.log('❌ GENAI_API_KEY not found in .env');
            process.exit(1);
        }

        console.log('✅ GENAI_API_KEY found');
        console.log('   Key starts with:', apiKey.substring(0, 10) + '...\n');

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });

        console.log('⏳ Sending test request to Google GenAI...\n');

        const result = await model.generateContent('What is a simple pasta recipe? Give me a 2-line answer.');
        const response = result.response.text();

        console.log('✅ Google GenAI is WORKING!\n');
        console.log('Response received:');
        console.log('─'.repeat(60));
        console.log(response);
        console.log('─'.repeat(60));

        console.log('\n🎉 AI Integration Test: PASSED\n');
        process.exit(0);

    } catch (error) {
        console.log('\n❌ Error connecting to Google GenAI:');
        console.log('─'.repeat(60));
        console.log('Error Type:', error.name);
        console.log('Message:', error.message);
        console.log('─'.repeat(60));

        if (error.message.includes('API key')) {
            console.log('\n💡 Possible issues:');
            console.log('  - API key is invalid or expired');
            console.log('  - API is not enabled in Google Cloud Console');
            console.log('  - Rate limiting or quota exceeded');
        }

        process.exit(1);
    }
}

testGenAI();
