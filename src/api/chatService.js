/**
 * chatService.js
 *
 * Centralizes all backend communication.
 * Set VITE_API_URL in your .env file:
 *   VITE_API_URL=https://your-backend.com/api
 */

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

/**
 * Sends the user message along with the full conversation context to the backend.
 *
 * Payload shape sent to POST /chat:
 * {
 *   message:     string          — current user message
 *   model:       string          — selected AI model id
 *   customer:    string          — selected customer id
 *   history:     Message[]       — full message history for context
 *   attachments: Attachment[]    — files attached in this turn
 *   aiTranslator: boolean        — whether the AI translator is enabled
 * }
 *
 * Expected response shape from backend:
 * {
 *   text:       string           — AI reply text
 *   structured: object | null    — optional structured response (see MessageBubble)
 * }
 */
export async function sendChatMessage({ message, model, customer, history, attachments = [], aiTranslator }) {
  const res = await fetch(`${BASE_URL}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, model, customer, history, attachments, aiTranslator }),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || `Server error: ${res.status}`);
  }

  return res.json(); // { text, structured? }
}

/**
 * Uploads a file attachment and returns metadata.
 * POST /upload  (multipart/form-data)
 */
export async function uploadFile(file) {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch(`${BASE_URL}/upload`, { method: 'POST', body: formData });
  if (!res.ok) throw new Error(`Upload failed: ${res.status}`);
  return res.json(); // { name, size, type, url }
}
