import { NextResponse } from 'next/server';
import { SYSTEM_PROMPT } from '../../../src/utils/systemPrompt';

export const runtime = 'nodejs';

export async function POST(request) {
  try {
    const { messages } = await request.json();
    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'No hay mensajes para procesar.' }, { status: 400 });
    }
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) return NextResponse.json({ error: 'El asistente no está configurado todavía.' }, { status: 503 });

    const safeMessages = messages
      .filter((message) => message && ['user', 'assistant'].includes(message.role) && typeof message.content === 'string')
      .slice(-12)
      .map((message) => ({ role: message.role, content: message.content.slice(0, 4000) }));

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'openai/gpt-oss-20b', messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...safeMessages], temperature: 0.15, max_tokens: 700 }),
    });
    if (!response.ok) return NextResponse.json({ error: 'No se pudo consultar el asistente.' }, { status: 502 });
    const result = await response.json();
    const answer = result.choices?.[0]?.message?.content;
    if (!answer) return NextResponse.json({ error: 'El asistente no devolvió una respuesta.' }, { status: 502 });
    return NextResponse.json({ answer });
  } catch {
    return NextResponse.json({ error: 'No se pudo procesar la consulta.' }, { status: 500 });
  }
}
