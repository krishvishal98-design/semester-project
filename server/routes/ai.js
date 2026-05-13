import express from 'express';
import Groq from 'groq-sdk';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

router.post('/chat', async (req, res) => {
  try {
    const { message, history, context } = req.body;
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

    // Construct a context-aware system prompt
    let systemPrompt = "You are Flowqit AI, a premium productivity assistant. You have full access to the user's workspace. ";
    
    if (context) {
      systemPrompt += `\n\nCURRENT CONTEXT:
User: ${context.user?.name}
Projects: ${JSON.stringify(context.projects)}
Tasks: ${JSON.stringify(context.tasks)}

Use this data to provide specific advice. If the user asks about their tasks or projects, refer to this data. Keep responses professional and concise.`;
    } else {
      systemPrompt += "Help users manage tasks and projects with professional advice.";
    }

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: systemPrompt
        },
        ...(history || []).map(msg => ({
          role: msg.role === 'assistant' ? 'assistant' : 'user',
          content: msg.content,
        })),
        {
          role: "user",
          content: message,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 1024,
    });

    const text = completion.choices[0]?.message?.content || "";
    res.json({ text });
  } catch (error) {
    console.error('Groq API Error:', error);
    res.status(500).json({ message: 'AI Assistant Error: ' + error.message });
  }
});

export default router;
