// Gemini AI service for scenario evaluation
import dotenv from 'dotenv';
dotenv.config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = 'gemini-3-flash-preview';
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

export const evaluateScenarioPerformance = async (scenarioInfo, decisionsHistory, totalXp, isFailed) => {
  if (!GEMINI_API_KEY) {
    throw new Error('Gemini API key not configured');
  }

  // Build the prompt focusing on decisions made
  const prompt = `You are an expert technical evaluator for ${scenarioInfo.role} analyzing decision-making during an incident response scenario.

**Scenario:** ${scenarioInfo.title} (${scenarioInfo.difficulty} difficulty)
${scenarioInfo.description}

**Decisions Made:**
${decisionsHistory.map((decision, index) => `
${index + 1}. **Situation:** ${decision.stepContext}
   **Action Taken:** ${decision.optionText}
`).join('\n')}

**Your Task:**
Analyze these decisions and provide:

1. **Performance Score** (0-100): Rate the overall decision-making quality
2. **Decision Analysis** (2-3 paragraphs): Evaluate the decision-making pattern, highlighting what was done well and what could be improved
3. **Key Strengths** (2-3 points): Specific good decisions made
4. **Areas for Improvement** (2-3 points): What could have been done better
5. **Final Recommendation**: Advice for handling similar scenarios

Focus on real-world incident response best practices for ${scenarioInfo.role}. Be encouraging but honest.`;

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Gemini API error:', errorData);
      throw new Error(`Gemini API error: ${errorData.error?.message || response.statusText}`);
    }

    const data = await response.json();
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
      console.error('Invalid Gemini response:', data);
      throw new Error('Invalid response from Gemini API');
    }

    const evaluationText = data.candidates[0].content.parts[0].text;
    return evaluationText;

  } catch (error) {
    console.error('Gemini API evaluation error:', error);
    throw error;
  }
};
