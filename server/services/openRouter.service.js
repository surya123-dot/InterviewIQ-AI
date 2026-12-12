
import axios from "axios";

export const askAi = async (messages) => {
  try {
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      throw new Error("Messages must be a non-empty array");
    }

    const systemMessages = messages
      .filter((msg) => msg.role === "system")
      .map((msg) => msg.content)
      .join("\n");

    const contents = messages
      .filter((msg) => msg.role !== "system")
      .map((msg) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [
          {
            text: Array.isArray(msg.content)
              ? msg.content.map((part) => part.text || "").join("\n")
              : String(msg.content ?? "")
          }
        ]
      }));

    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        ...(systemMessages && {
          systemInstruction: {
            parts: [{ text: systemMessages }]
          }
        }),
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 4096
        }
      },
      {
        headers: {
          "x-goog-api-key": process.env.GEMINI_API_KEY,
          "Content-Type": "application/json"
        }
      }
    );

    const content = response.data?.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("");

    if (!content || !content.trim()) {
      throw new Error("Gemini returned an empty response");
    }

    return content;

  } catch (error) {
    console.error(
      "Gemini API error:",
      error.response?.data || error.message
    );

    throw new Error("Failed to get response from Gemini API");
  }
};
