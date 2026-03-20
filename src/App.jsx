import Snackbar  from '@mui/material/Snackbar';
import Alert     from '@mui/material/Alert';
import MuiAvatar from '@mui/material/Avatar';
import Tooltip   from '@mui/material/Tooltip';

import { useChatContext } from './context/ChatContext';

import NavBar          from './components/NavBar';
import Header          from './components/Header';
import ChatSidebar     from './components/ChatSidebar';
import MessageList     from './components/MessageList';
import InputArea       from './components/InputArea';
import DocumentsPanel  from './components/DocumentsPanel';

export default function App() {
  const { sidebarOpen, snackbar, closeSnackbar } = useChatContext();

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: '100vh', background: '#eef0f4',
      fontFamily: '"DM Sans", "Segoe UI", sans-serif',
      overflow: 'hidden',
    }}>
      {/* ── Full-width header ─────────────────────────────────────── */}
      <Header />

      {/* ── Body row ──────────────────────────────────────────────── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0 }}>

        {/* Left icon nav */}
        <NavBar />

        {/* Chat history sidebar (collapsible) */}
        {sidebarOpen && <ChatSidebar />}

        {/* Main content area */}
        <div style={{ flex: 1, display: 'flex', gap: 12, padding: 12, overflow: 'auto', minWidth: 0 }}>

          {/* Chat card */}
          <div style={{
            flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column',
            background: '#fff', borderRadius: 16,
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          }}>
            {/* Chat header */}
            <ChatHeader />

            {/* Scrollable messages */}
            <MessageList />

            {/* Input toolbar */}
            <InputArea />
          </div>

          {/* Documents panel */}
          <DocumentsPanel />
        </div>
      </div>

      {/* ── Global error / success snackbar ───────────────────────── */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={closeSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={closeSnackbar} severity={snackbar.severity} variant="filled" sx={{ borderRadius: 2 }}>
          {snackbar.message}
        </Alert>
      </Snackbar>

      <style>{`
        @keyframes bounce {
          0%,60%,100% { transform: translateY(0); }
          30%          { transform: translateY(-6px); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-10px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar       { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #e8e8e8; border-radius: 4px; }
      `}</style>
    </div>
  );
}

/** Chat panel header — avatar, title, action buttons */
function ChatHeader() {
  return (
    <div style={{
      padding: '12px 20px', borderBottom: '1px solid #f0f0f0', flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      borderRadius: '16px 16px 0 0',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ position: 'relative' }}>
          <MuiAvatar sx={{ width: 34, height: 34, bgcolor: '#3b5bdb', fontSize: 11, fontWeight: 700 }}>
            1:1
          </MuiAvatar>
          <div style={{
            position: 'absolute', bottom: 0, right: 0,
            width: 9, height: 9, borderRadius: '50%',
            background: '#2f9e44', border: '2px solid #fff',
          }} />
        </div>
        <span style={{ fontSize: 15, fontWeight: 700, color: '#1a1a2e' }}>1:1 Chat</span>
      </div>

      <div style={{ display: 'flex', gap: 4 }}>
        <Tooltip title="Settings">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth="2" style={{ cursor: 'pointer', padding: 6 }}>
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
        </Tooltip>
        <Tooltip title="More options">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth="2" style={{ cursor: 'pointer', padding: 6 }}>
            <circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>
          </svg>
        </Tooltip>
      </div>
    </div>
  );
}
