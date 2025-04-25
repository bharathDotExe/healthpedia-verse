
import { AnalysisResult } from "@/types/medical-report";

// Gemini API key
const GEMINI_API_KEY = "AIzaSyBFADTPspo4jInrCn-5tzsbrS_HzxDZHvI";

export const analyzeReportWithGemini = async (extractedText: string): Promise<AnalysisResult> => {
  // Prepare the prompt for Gemini
  const prompt = `
    You are a medical expert analyzing a medical report. Please analyze the following medical report text and provide:
    1. A simple explanation of what this report is about
    2. Identify any abnormal values and explain what they mean in simple language
    3. Provide recommendations based on the report
    4. A brief summary of the report's findings
    
    Format your response as JSON with the following structure:
    {
      "explanation": "string",
      "abnormalValues": [{"term": "string", "value": "string", "explanation": "string"}],
      "recommendations": ["string"],
      "summary": "string"
    }
    
    Here is the medical report text:
    ${extractedText}
  `;

  try {
    // Call the Gemini API with the correct endpoint (v1beta/models -> v1/models)
    const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 2048
        }
      })
    });

    if (!response.ok) {
      throw new Error(`API call failed: ${response.status}`);
    }

    const data = await response.json();
    
    // Extract and parse the JSON response from Gemini
    const geminiResponseText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!geminiResponseText) {
      throw new Error("Invalid response format from Gemini API");
    }
    
    const jsonMatch = geminiResponseText.match(/\{[\s\S]*\}/);
    
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    } else {
      // Fallback in case the API doesn't return valid JSON
      throw new Error("Could not parse API response");
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Return a fallback response
    return {
      explanation: "We couldn't analyze your report at this time. Our AI service is experiencing difficulties.",
      abnormalValues: [],
      recommendations: ["Please try again later or consult with a healthcare professional directly."],
      summary: "Analysis unavailable due to technical issues."
    };
  }
};
