import { useState } from 'react';
import TextField        from '@mui/material/TextField';
import InputAdornment   from '@mui/material/InputAdornment';
import SearchIcon       from '@mui/icons-material/Search';

import { chatHistory }   from '../constants/initialData';
import { useChatContext } from '../context/ChatContext';

export default function ChatSidebar() {
  const { activeChat, setActiveChat } = useChatContext();
  const [query, setQuery] = useState('');

  // Filter chats by search query
  const filtered = chatHistory.map(section => ({
    ...section,
    chats: section.chats.filter(c =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.preview.toLowerCase().includes(query.toLowerCase())
    ),
  })).filter(s => s.chats.length > 0);

  return (
    <div style={{
      width: 240, background: '#fff', display: 'flex', flexDirection: 'column',
      overflow: 'hidden', borderRight: '1px solid #f0f0f0', flexShrink: 0,
      animation: 'slideIn 0.2s ease',
    }}>
      {/* Title */}
      <div style={{ padding: '20px 16px 12px', borderBottom: '1px solid #f5f5f5' }}>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#1a1a2e', letterSpacing: '-0.3px' }}>
          Chat History
        </h2>
      </div>

      {/* Search */}
      <div style={{ padding: '10px 16px' }}>
        <TextField
          placeholder="Search chats..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          size="small"
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ fontSize: 15, color: '#bbb' }} />
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px', fontSize: 13,
              '& fieldset': { borderColor: '#eee' },
            },
            '& input': { padding: '8px 8px 8px 0' },
          }}
        />
      </div>

      {/* Chat list */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 8px' }}>
        {filtered.map(section => (
          <div key={section.section} style={{ marginBottom: 8 }}>
            <div style={{ padding: '8px 8px 4px' }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#999' }}>{section.section}</span>
            </div>
            {section.chats.map(chat => (
              <button
                key={chat.id}
                onClick={() => setActiveChat(chat.id)}
                style={{
                  width: '100%', padding: '9px 12px', borderRadius: 10, border: 'none',
                  cursor: 'pointer', textAlign: 'left',
                  background: activeChat === chat.id ? '#fff5f5' : 'transparent',
                  borderLeft: activeChat === chat.id ? '3px solid #e03131' : '3px solid transparent',
                  transition: 'all 0.15s', marginBottom: 2,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{
                    fontSize: 13, fontWeight: 600,
                    color: activeChat === chat.id ? '#e03131' : '#333',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 120,
                  }}>{chat.title}</span>
                  <span style={{ fontSize: 10, color: '#bbb' }}>{chat.time}</span>
                </div>
                <p style={{ margin: '2px 0 0', fontSize: 11, color: '#bbb', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {chat.preview}
                </p>
              </button>
            ))}
          </div>
        ))}

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '24px 16px', color: '#bbb', fontSize: 13 }}>
            No chats found
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ padding: 12, borderTop: '1px solid #f5f5f5', textAlign: 'center' }}>
        <p style={{ margin: 0, fontSize: 10, color: '#ccc' }}>Powered by</p>
        <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: '#e03131', letterSpacing: 1 }}>ROYX</p>
      </div>
    </div>
  );
}
