# ROYX AI Chat — React + MUI

## Quick Start

```bash
npm install
cp .env.example .env        # set VITE_API_URL
npm run dev
```

---

## Project Structure

```
src/
├── api/
│   └── chatService.js          # All backend HTTP calls
├── constants/
│   └── initialData.js          # Static seed data (messages, docs, customers, models)
├── context/
│   └── ChatContext.jsx         # Global state + sendMessage logic (React Context)
├── components/
│   ├── Header.jsx              # Top bar: logo, Online/AI Translator toggles, user chip
│   ├── NavBar.jsx              # Left vertical icon navigation pill
│   ├── ChatSidebar.jsx         # Collapsible chat history panel with search
│   ├── MessageList.jsx         # Scrollable message area + typing indicator
│   ├── MessageBubble.jsx       # Renders user/AI bubbles (plain text + structured)
│   ├── InputArea.jsx           # Textarea + file upload + Customer/Model dropdowns
│   ├── CustomerDropdown.jsx    # MUI Menu — selects active customer
│   ├── ModelDropdown.jsx       # MUI Menu — selects AI model
│   ├── DocumentsPanel.jsx      # Right sidebar with two document groups + search
│   ├── DocItem.jsx             # Single document row with hover-reveal delete
│   └── FileIcon.jsx            # PDF / DOC icon badge
├── theme.js                    # MUI theme (colors, typography, component overrides)
├── App.jsx                     # Root layout + ChatHeader + global Snackbar
└── main.jsx                    # ReactDOM entry with ThemeProvider + ChatProvider
```

---

## Backend API Contract

### POST `/api/chat`

**Request payload** — everything the AI needs to generate a reply:

```json
{
  "message":     "Tell me about the key terms",
  "model":       "claude-sonnet-4",
  "customer":    "alpha-tech",
  "history": [
    { "id": 1, "sender": "user", "text": "...", "time": "2:30 pm" },
    { "id": 2, "sender": "ai",   "text": "...", "time": "2:30 pm" }
  ],
  "attachments": [
    { "name": "sales_contract.pdf", "size": "452 KB", "type": "pdf" }
  ],
  "aiTranslator": false
}
```

**Expected response:**

```json
{
  "text": "Here is the AI reply...",
  "structured": null
}
```

OR with a structured response (rendered as a numbered list):

```json
{
  "text": "",
  "structured": {
    "intro": "Here's a summary of key terms:",
    "items": [
      { "label": "Parties:",       "text": "Alpha Tech and Beta Market." },
      { "label": "Payment Terms:", "text": "60% within 30 days." }
    ]
  }
}
```

### POST `/api/upload`

Accepts `multipart/form-data` with a `file` field.

**Expected response:**

```json
{ "name": "contract.pdf", "size": "452 KB", "type": "pdf" }
```

---

## Improvements Implemented

| # | Improvement | Where |
|---|-------------|-------|
| 1 | **Context-aware API payload** — every message send includes full history, model, customer, files, and translator state | `ChatContext.jsx`, `chatService.js` |
| 2 | **Optimistic UI with rollback** — user message appears instantly; reverts on backend error | `ChatContext.jsx` |
| 3 | **File attachment chips** — attach multiple files before sending; shown as removable chips above the textarea | `InputArea.jsx` |
| 4 | **Live chat search** — filters chat history as you type with empty-state message | `ChatSidebar.jsx` |
| 5 | **Document delete** — hover-reveal delete button on each document row | `DocItem.jsx` |
| 6 | **Global error Snackbar** — backend errors surfaced via MUI Alert/Snackbar | `App.jsx`, `ChatContext.jsx` |
| 7 | **MUI throughout** — Switch, Menu/MenuItem, Chip, Tooltip, IconButton, Avatar, Alert, Snackbar, TextField | All components |
| 8 | **Central MUI Theme** — consistent palette, typography, border-radius, component overrides | `theme.js` |
| 9 | **Prop-types validation** — runtime type checking on all data-heavy components | `MessageBubble.jsx`, `DocItem.jsx`, `FileIcon.jsx` |
| 10 | **Separated concerns** — API layer, data layer, state layer, and UI layer fully decoupled | Full project |
