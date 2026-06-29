import express from 'express';
import auth from '../middleware/auth.js';
import User from '../models/User.js';
import fetch from 'node-fetch';

const router = express.Router();

const systemPrompt = `You are StudyFlow AI, a smart study assistant. Help students understand topics, summarize notes, create study plans, and answer academic questions. Be concise, clear and encouraging. Respond in the same language the user writes in.`;

async function callGemini(apiKey, message) {
  const models = ['gemini-2.0-flash', 'gemini-2.0-flash-lite', 'gemini-1.5-flash'];
  for (const model of models) {
    try {
      const r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: 'user', parts: [{ text: message }] }],
            generationConfig: { maxOutputTokens: 1024, temperature: 0.7 }
          })
        }
      );
      const data = await r.json();
      if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
        return data.candidates[0].content.parts[0].text;
      }
      if (data.error?.code === 429) continue; // retry next model
      if (data.error) throw new Error(data.error.message);
    } catch (err) {
      if (err.message?.includes('429')) continue;
      throw err;
    }
  }
  throw new Error('All Gemini models quota exceeded. Try again later.');
}

async function callOpenAI(apiKey, message) {
  const r = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: message }],
      max_tokens: 1024
    })
  });
  const data = await r.json();
  if (data.error) throw new Error(data.error.message);
  return data.choices[0].message.content;
}

async function callClaude(apiKey, message) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-3-haiku-20240307',
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: 'user', content: message }]
    })
  });
  const data = await r.json();
  if (data.error) throw new Error(data.error.message);
  return data.content[0].text;
}

// Chat
router.post('/chat', auth, async (req, res) => {
  const { message } = req.body;
  if (!message?.trim()) return res.status(400).json({ message: 'No message provided' });

  // Always fetch fresh user with aiConfig from DB
  const user = await User.findById(req.user._id).select('+aiConfig');
  const { provider, apiKey } = user?.aiConfig || {};

  if (!provider || !apiKey) {
    return res.status(400).json({ message: 'NO_AI_KEY', needsSetup: true });
  }

  try {
    let reply = '';
    if (provider === 'gemini') reply = await callGemini(apiKey, message);
    else if (provider === 'openai') reply = await callOpenAI(apiKey, message);
    else if (provider === 'claude') reply = await callClaude(apiKey, message);
    else return res.status(400).json({ message: 'Unknown AI provider' });

    res.json({ reply, provider });
  } catch (err) {
    console.error('AI error:', err.message);
    res.status(500).json({ message: `AI error: ${err.message}` });
  }
});

// Generate flashcards
router.post('/flashcards', auth, async (req, res) => {
  const { noteContent } = req.body;
  const user = await User.findById(req.user._id).select('+aiConfig');
  const { provider, apiKey } = user?.aiConfig || {};
  if (!provider || !apiKey) return res.status(400).json({ message: 'NO_AI_KEY', needsSetup: true });

  const prompt = `Generate exactly 5 flashcards from this content. Return ONLY a valid JSON array, no markdown:
[{"question":"...","answer":"..."}]
Content:\n${noteContent}`;

  try {
    let reply = '';
    if (provider === 'gemini') reply = await callGemini(apiKey, prompt);
    else if (provider === 'openai') reply = await callOpenAI(apiKey, prompt);
    else if (provider === 'claude') reply = await callClaude(apiKey, prompt);
    const clean = reply.replace(/```json|```/g, '').trim();
    const cards = JSON.parse(clean);
    res.json({ flashcards: cards });
  } catch (err) {
    res.status(500).json({ message: 'Failed to generate flashcards: ' + err.message });
  }
});

// Summarize
router.post('/summarize', auth, async (req, res) => {
  const { noteContent } = req.body;
  const user = await User.findById(req.user._id).select('+aiConfig');
  const { provider, apiKey } = user?.aiConfig || {};
  if (!provider || !apiKey) return res.status(400).json({ message: 'NO_AI_KEY', needsSetup: true });

  const prompt = `Summarize the following study notes in 3-5 clear bullet points. Be concise:\n\n${noteContent}`;

  try {
    let reply = '';
    if (provider === 'gemini') reply = await callGemini(apiKey, prompt);
    else if (provider === 'openai') reply = await callOpenAI(apiKey, prompt);
    else if (provider === 'claude') reply = await callClaude(apiKey, prompt);
    res.json({ summary: reply });
  } catch (err) {
    res.status(500).json({ message: 'Failed to summarize: ' + err.message });
  }
});

export default router;
