import { useEffect }  from 'react';
import MuiAvatar     from '@mui/material/Avatar';
import { useChatContext } from '../context/ChatContext';
import MessageBubble from './MessageBubble';

export default function MessageList() {
  const { messages, typing, bottomRef } = useChatContext();

  // Auto-scroll on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing, bottomRef]);

  return (
    <div style={{
      flex: 1, overflowY: 'auto', padding: 20,
      display: 'flex', flexDirection: 'column', gap: 16,
      background: '#f8f9fb',
    }}>
      {messages.map(msg => (
        <MessageBubble key={msg.id} msg={msg} />
      ))}

      {/* Typing indicator */}
      {typing && <TypingIndicator />}

      <div ref={bottomRef} />
    </div>
  );
}

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
      <MuiAvatar sx={{ width: 32, height: 32, bgcolor: '#3b5bdb', fontSize: 12, fontWeight: 700 }}>
        AI
      </MuiAvatar>
      <div style={{
        background: '#fff', borderRadius: '4px 16px 16px 16px',
        padding: '13px 16px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        display: 'flex', gap: 5, alignItems: 'center',
      }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            width: 7, height: 7, borderRadius: '50%', background: '#e03131',
            animation: 'bounce 1.2s infinite',
            animationDelay: `${i * 0.2}s`,
          }} />
        ))}
      </div>
    </div>
  );
}
