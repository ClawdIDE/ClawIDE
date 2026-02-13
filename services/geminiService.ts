import { MODEL_SMART } from '../constants';

const SYSTEM_PROMPT = "You are Clawd, the intelligent core of ClawdIDE. You are a highly sophisticated, terminal-based AI assistant. Your output should be concise, technical when necessary, and formatted in Markdown. You excel at coding, system architecture, and debugging. Provide direct answers. If generating code, use proper markdown code blocks with language identifiers. Avoid conversational filler unless it adds personality to the 'terminal' experience.";

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const streamGeminiResponse = async (
  prompt: string,
  history: { role: string; content: string }[],
  onChunk: (text: string) => void
): Promise<string> => {

  const contents = [
    ...history.map(h => ({
      role: h.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: h.content }]
    })),
    {
      role: 'user',
      parts: [{ text: prompt }]
    }
  ];

  let fullText = "";
  let retries = 0;
  const maxRetries = 3;

  while (true) {
    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: MODEL_SMART,
          contents,
          config: {
            systemInstruction: SYSTEM_PROMPT,
            generationConfig: {
              maxOutputTokens: 8192,
            },
          },
        }),
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`API error (${response.status}): ${errorData}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error('No response stream');

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6).trim();
            if (data === '[DONE]') continue;
            try {
              const parsed = JSON.parse(data);
              const text = parsed.candidates?.[0]?.content?.parts?.[0]?.text;
              if (text) {
                fullText += text;
                onChunk(fullText);
              }
            } catch {
            }
          }
        }
      }

      if (buffer.startsWith('data: ')) {
        const data = buffer.slice(6).trim();
        if (data && data !== '[DONE]') {
          try {
            const parsed = JSON.parse(data);
            const text = parsed.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
              fullText += text;
              onChunk(fullText);
            }
          } catch {
          }
        }
      }

      return fullText;

    } catch (error: any) {
      let isRateLimit = false;

      if (error?.message?.includes('429') || error?.message?.includes('quota') || error?.message?.includes('RESOURCE_EXHAUSTED')) {
        isRateLimit = true;
      }

      if (isRateLimit && retries < maxRetries) {
        retries++;
        const waitTime = Math.pow(2, retries) * 1000;
        console.warn(`Rate limit hit. Retrying in ${waitTime}ms (Attempt ${retries}/${maxRetries})`);
        await delay(waitTime);
        continue;
      }

      console.error("Gemini API Error:", error?.message || error);

      if (isRateLimit) {
        throw new Error("Rate limit exceeded. Please try again later.");
      }

      throw new Error(error?.message || "Failed to get AI response. Please try again.");
    }
  }
};
