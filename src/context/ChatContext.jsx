import { createContext, useContext, useState, useRef, useCallback } from 'react';
import PropTypes from 'prop-types';
import { sendChatMessage, uploadFile } from '../api/chatService';
import { initialMessages } from '../constants/initialData';

const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  // ── Messages & typing ──────────────────────────────────────────────────────
  const [messages, setMessages]       = useState(initialMessages);
  const [typing, setTyping]           = useState(false);

  // ── Input state ────────────────────────────────────────────────────────────
  const [input, setInput]             = useState('');
  const [pendingFiles, setPendingFiles] = useState([]); // files attached to current msg

  // ── Selector state ─────────────────────────────────────────────────────────
  const [selectedModel, setSelectedModel]       = useState('claude-sonnet-4');
  const [selectedCustomer, setSelectedCustomer] = useState('alpha-tech');

  // ── UI state ───────────────────────────────────────────────────────────────
  const [activeNav, setActiveNav]     = useState('chat');
  const [activeChat, setActiveChat]   = useState(1);
  const [online, setOnline]           = useState(true);
  const [aiTranslator, setAiTranslator] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // ── Feedback ───────────────────────────────────────────────────────────────
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'error' });

  // ── Scroll ref ─────────────────────────────────────────────────────────────
  const bottomRef = useRef(null);

  // ── Helpers ────────────────────────────────────────────────────────────────
  const showSnackbar = useCallback((message, severity = 'error') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const closeSnackbar = useCallback(() => {
    setSnackbar(s => ({ ...s, open: false }));
  }, []);

  // ── File attachment ────────────────────────────────────────────────────────
  const attachFile = useCallback(async (file) => {
    try {
      const meta = await uploadFile(file);
      setPendingFiles(prev => [...prev, meta]);
    } catch {
      // Fallback: add local file metadata without uploading
      setPendingFiles(prev => [...prev, {
        name: file.name,
        size: `${(file.size / 1024).toFixed(0)} KB`,
        type: file.name.endsWith('.pdf') ? 'pdf' : 'docx',
      }]);
    }
  }, []);

  const removeFile = useCallback((index) => {
    setPendingFiles(prev => prev.filter((_, i) => i !== index));
  }, []);

  // ── Send message ───────────────────────────────────────────────────────────
  const handleSendMessage = useCallback(async () => {
    if (!input.trim() && pendingFiles.length === 0) return;

    const t = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Add user message to chat immediately (optimistic update)
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: input,
      time: t,
      attachments: pendingFiles.length ? [...pendingFiles] : undefined,
    };

    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    const currentFiles = [...pendingFiles];
    setInput('');
    setPendingFiles([]);
    setTyping(true);

    try {
      // ── POST to backend ────────────────────────────────────────────────────
      // Full payload — backend receives everything it needs to generate a reply
      const response = await sendChatMessage({
        message:     currentInput,
        model:       selectedModel,
        customer:    selectedCustomer,
        history:     messages,          // full conversation history
        attachments: currentFiles,       // files attached in this turn
        aiTranslator,
      });

      setMessages(prev => [...prev, {
        id:         Date.now() + 1,
        sender:     'ai',
        text:       response.text       || '',
        structured: response.structured || null,
        time:       new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
    } catch (err) {
      console.error('Chat error:', err);
      showSnackbar(err.message || 'Failed to send message. Please try again.');

      // Remove optimistic user message on failure
      setMessages(prev => prev.filter(m => m.id !== userMsg.id));
      setInput(currentInput);
      setPendingFiles(currentFiles);
    } finally {
      setTyping(false);
    }
  }, [input, pendingFiles, selectedModel, selectedCustomer, messages, aiTranslator, showSnackbar]);

  // ── Context value ──────────────────────────────────────────────────────────
  const value = {
    // data
    messages, typing,
    input, setInput,
    pendingFiles, attachFile, removeFile,
    selectedModel, setSelectedModel,
    selectedCustomer, setSelectedCustomer,
    // ui
    activeNav, setActiveNav,
    activeChat, setActiveChat,
    online, setOnline,
    aiTranslator, setAiTranslator,
    sidebarOpen, setSidebarOpen,
    // feedback
    snackbar, closeSnackbar,
    // actions
    handleSendMessage,
    bottomRef,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

ChatProvider.propTypes = { children: PropTypes.node.isRequired };

export function useChatContext() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChatContext must be used within <ChatProvider>');
  return ctx;
}
