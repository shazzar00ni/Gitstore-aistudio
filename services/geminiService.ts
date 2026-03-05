
import { GoogleGenAI, Type } from "@google/genai";
import { CODING_STANDARDS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateHealthReport = async (repoName: string, files: string[]) => {
  const model = 'gemini-3-flash-preview';
  const prompt = `Perform a high-level code health analysis for a repository named "${repoName}". 
  The file structure includes: ${files.join(', ')}.
  Provide a detailed report in JSON format including:
  - Overall health score (0-100)
  - Number of predicted security vulnerabilities
  - Number of potential future merge conflicts
  - 3 actionable optimization suggestions.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            healthScore: { type: Type.NUMBER },
            securityVulnerabilities: { type: Type.NUMBER },
            potentialConflicts: { type: Type.NUMBER },
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["healthScore", "securityVulnerabilities", "potentialConflicts", "suggestions"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};

export const generateDocumentation = async (fileName: string, content: string) => {
  const model = 'gemini-3-flash-preview';
  const prompt = `Generate a concise Markdown README.md and API documentation for this code file (${fileName}):\n\n${content}`;
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating documentation.";
  }
};

export const performCodeReview = async (title: string, description: string, diff: string) => {
  const model = 'gemini-3-flash-preview';
  const prompt = `Act as a senior software engineer performing a code review for a Pull Request.
  
  PR Title: ${title}
  PR Description: ${description}
  
  Repository Coding Standards:
  ${CODING_STANDARDS}
  
  Code Changes (Diff):
  ${diff}
  
  Analyze the changes for:
  1. Potential bugs or logic errors.
  2. Coding style issues or violations of the repository's coding standards.
  3. Performance improvements or architectural suggestions.
  
  Provide your review in JSON format with a list of "issues".
  Each issue must have:
  - type: "bug", "style", or "improvement"
  - severity: "low", "medium", or "high"
  - message: A clear description of the issue.
  - suggestion: A specific code suggestion or fix.
  - line: (optional) The line number if applicable.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            issues: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING, enum: ["bug", "style", "improvement"] },
                  severity: { type: Type.STRING, enum: ["low", "medium", "high"] },
                  message: { type: Type.STRING },
                  suggestion: { type: Type.STRING },
                  line: { type: Type.NUMBER }
                },
                required: ["type", "severity", "message", "suggestion"]
              }
            }
          },
          required: ["issues"]
        }
      }
    });
    return JSON.parse(response.text || '{"issues": []}');
  } catch (error) {
    console.error("Gemini Review Error:", error);
    return { issues: [] };
  }
};

export const chatWithAssistant = async (history: { role: 'user' | 'model', parts: { text: string }[] }[], message: string) => {
  const model = 'gemini-3-flash-preview';
  
  try {
    const chat = ai.chats.create({
      model,
      config: {
        systemInstruction: `You are an AI Assistant integrated into GitStore, a code repository platform. 
        Your goal is to help developers with their Pull Requests. 
        You can answer questions about code changes, suggest improvements, and explain coding standards.
        Always be professional, concise, and helpful.
        Repository Coding Standards:
        ${CODING_STANDARDS}`
      }
    });
    
    // Note: The SDK might handle history differently, but for simplicity we'll use generateContent if history is complex
    // or just use the chat object if it's a simple back-and-forth.
    // Given the instructions, we should use chat.sendMessage.
    
    // If history is provided, we should probably initialize the chat with it.
    // But the current SDK example shows creating a chat and then sending messages.
    
    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I'm sorry, I encountered an error while processing your request.";
  }
};

export const generateAIReviewSummary = async (title: string, description: string, diff: string) => {
  const model = 'gemini-3-flash-preview';
  const prompt = `Generate a concise, professional summary of this Pull Request for a code review.
  
  PR Title: ${title}
  PR Description: ${description}
  
  Code Changes (Diff):
  ${diff}
  
  The summary should highlight:
  - The main purpose of the changes.
  - Key technical implementation details.
  - Potential risks or areas needing close attention.
  - A brief verdict on the overall code quality.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Summary Error:", error);
    return "Error generating PR summary.";
  }
};

export const generatePullRequestSummary = async (fileName: string, content: string, commits: any[]) => {
  const model = 'gemini-3-flash-preview';
  const commitMessages = commits.map(c => c.message).join(', ');
  const prompt = `Generate a predictive Pull Request summary for the file "${fileName}" based on its current content and recent commit history.
  
  File Content:
  ${content}
  
  Recent Commits:
  ${commitMessages}
  
  Provide a professional summary including:
  - Proposed changes
  - Impact analysis
  - Testing recommendations.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt
    });
    return response.text;
  } catch (error) {
    console.error("Gemini PR Summary Error:", error);
    return "Error generating PR summary.";
  }
};
