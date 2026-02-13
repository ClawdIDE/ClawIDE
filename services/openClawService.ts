import { DEFAULT_LATENCY } from '../constants';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const generateResponse = (prompt: string): string => {
    const p = prompt.toLowerCase();
    
    if (p.includes('hello') || p.includes('hi')) {
        return "Greetings. OpenClaw Neural Link active. How can I assist you with your code today?";
    }
    
    if (p.includes('help')) {
        return "I can assist with:\n- **Code Analysis**: Paste code to debug.\n- **Generation**: Ask me to write scripts.\n- **System Info**: Query environment status.\n\nTry running `LS` or `EXPLORE` to view files.";
    }

    if (p.includes('status')) {
        return "## System Status\n- **Core**: OpenClaw v1.0\n- **Memory**: 64TB Virtual Heap\n- **Connection**: Stable\n- **Load**: 12%";
    }

    if (p.includes('react') || p.includes('component')) {
        return "Here is a standard functional component structure:\n\n```tsx\nimport React from 'react';\n\ninterface Props {\n  title: string;\n}\n\nexport const Component: React.FC<Props> = ({ title }) => {\n  return (\n    <div className=\"p-4 border rounded\">\n      <h1 className=\"font-bold\">{title}</h1>\n    </div>\n  );\n};\n```";
    }

    if (p.includes('function') || p.includes('code')) {
        return "Generating snippet...\n\n```javascript\nfunction calculateMetrics(data) {\n  return data.reduce((acc, curr) => acc + curr, 0);\n}\n```\n\nThis function aggregates the input data stream.";
    }

    return `Analysis complete for: "${prompt}".\n\nProcessing your request through the OpenClaw runtime environment. Use the file system commands like \`LS\`, \`CAT\`, or \`RUN\` to interact with the environment.`;
};

export const streamOpenClawResponse = async (
  prompt: string,
  history: { role: string; content: string }[],
  onChunk: (text: string) => void
): Promise<string> => {
  
  await delay(600 + Math.random() * 800);

  const responseText = generateResponse(prompt);
  
  let currentText = "";
  const chars = responseText.split("");
  
  for (let i = 0; i < chars.length; i++) {
    currentText += chars[i];
    onChunk(currentText);
    
    await delay(Math.random() * 20 + 5); 
  }
  
  return responseText;
};
