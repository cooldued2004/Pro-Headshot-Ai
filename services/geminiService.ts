import { GoogleGenAI } from "@google/genai";
import { stripBase64Prefix } from "../utils/imageUtils";

// Initialize the client
// The API key must be obtained exclusively from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const LINKEDIN_PROMPT = `Transform the existing photo into a high-quality, professional LinkedIn headshot. Be sure to highlight the subject’s natural features (eyes, hair, skin tone, etc) with complimentary true-to-life colors and smooth, even lighting. Dress the subject in modern attire that's polished but approachable (avoid suits, ties, and collared shirts). Use a clean, neutral, quiet city scape background with soft depth of field to keep the focus on the subject while adding a subtle, contemporary look. Frame the image tightly on the head and upper shoulders. Ensure the final image is sharp, well-lit, and conveys confidence, professionalism, and approachability, while retaining the subject's natural features and look.`;

export const generateHeadshot = async (
  base64Image: string,
  mimeType: string
): Promise<string> => {
  try {
    const cleanBase64 = stripBase64Prefix(base64Image);

    // Using gemini-2.5-flash-image for efficient image editing/transformation
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: cleanBase64,
            },
          },
          {
            text: LINKEDIN_PROMPT,
          },
        ],
      },
    });

    // Parse the response to find the generated image
    // The model might return text and image, we need to find the image part
    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          const generatedMimeType = part.inlineData.mimeType || 'image/png';
          return `data:${generatedMimeType};base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("No image data found in the response.");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};