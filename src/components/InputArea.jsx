import { useRef }    from 'react';
import Tooltip       from '@mui/material/Tooltip';
import IconButton    from '@mui/material/IconButton';
import Divider       from '@mui/material/Divider';
import Chip          from '@mui/material/Chip';

import AttachFileIcon       from '@mui/icons-material/AttachFile';
import EmojiEmotionsOutlinedIcon from '@mui/icons-material/EmojiEmotionsOutlined';
import MicNoneIcon          from '@mui/icons-material/MicNone';
import SendIcon             from '@mui/icons-material/Send';
import CloseIcon            from '@mui/icons-material/Close';

import CustomerDropdown  from './CustomerDropdown';
import ModelDropdown     from './ModelDropdown';
import { useChatContext } from '../context/ChatContext';

export default function InputArea() {
  const { input, setInput, handleSendMessage, pendingFiles, attachFile, removeFile } = useChatContext();
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  function autoResize() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  }

  function handleFileChange(e) {
    const files = Array.from(e.target.files || []);
    files.forEach(f => attachFile(f));
    e.target.value = '';
  }

  const canSend = input.trim().length > 0 || pendingFiles.length > 0;

  return (
    <div style={{
      padding: '12px 16px',
      borderTop: '1px solid #f0f0f0',
      flexShrink: 0, background: '#fff',
      borderRadius: '0 0 16px 16px',
    }}>
      <div style={{
        border: '1.5px solid #e0e0e0',
        borderRadius: 16, background: '#fff',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      }}>

        {/* Pending file chips */}
        {pendingFiles.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, padding: '10px 14px 0' }}>
            {pendingFiles.map((f, i) => (
              <Chip
                key={i}
                label={f.name}
                size="small"
                onDelete={() => removeFile(i)}
                deleteIcon={<CloseIcon />}
                sx={{
                  fontSize: 11, background: '#fff0f0', color: '#c92a2a',
                  border: '1px solid #ffc9c9',
                  '& .MuiChip-deleteIcon': { fontSize: 13, color: '#e03131' },
                }}
              />
            ))}
          </div>
        )}

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={input}
          onChange={e => { setInput(e.target.value); autoResize(); }}
          onKeyDown={handleKeyDown}
          placeholder="How can I help you today?"
          rows={1}
          style={{
            width: '100%', border: 'none', outline: 'none', resize: 'none',
            fontSize: 14, lineHeight: 1.6, color: '#1a1a2e', background: 'transparent',
            padding: '14px 16px 6px', fontFamily: 'inherit',
            overflowY: 'auto', maxHeight: 160, display: 'block',
            borderRadius: '16px 16px 0 0',
          }}
        />

        {/* Toolbar */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '6px 10px 10px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {/* Customer selector */}
            <CustomerDropdown />

            <Divider orientation="vertical" flexItem sx={{ mx: 0.25, my: 0.75 }} />

            {/* Model selector */}
            <ModelDropdown />

            <Divider orientation="vertical" flexItem sx={{ mx: 0.5, my: 0.75 }} />

            {/* File attach */}
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf,.docx,.doc,.txt"
              style={{ display: 'none' }}
              onChange={handleFileChange}
            />
            <Tooltip title="Attach file">
              <IconButton size="small" sx={{ color: '#aaa', '&:hover': { color: '#555', background: '#f4f4f4' } }}
                onClick={() => fileInputRef.current?.click()}>
                <AttachFileIcon sx={{ fontSize: 17 }} />
              </IconButton>
            </Tooltip>

            <Tooltip title="Emoji">
              <IconButton size="small" sx={{ color: '#aaa', '&:hover': { color: '#555', background: '#f4f4f4' } }}>
                <EmojiEmotionsOutlinedIcon sx={{ fontSize: 17 }} />
              </IconButton>
            </Tooltip>

            <Tooltip title="Voice">
              <IconButton size="small" sx={{ color: '#aaa', '&:hover': { color: '#555', background: '#f4f4f4' } }}>
                <MicNoneIcon sx={{ fontSize: 17 }} />
              </IconButton>
            </Tooltip>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {!input && (
              <span style={{ fontSize: 11, color: '#ccc', userSelect: 'none' }}>Shift+Enter for new line</span>
            )}

            {/* Send button */}
            <Tooltip title="Send (Enter)">
              <span> {/* wrapper needed when disabled */}
                <IconButton
                  onClick={handleSendMessage}
                  disabled={!canSend}
                  size="small"
                  sx={{
                    width: 34, height: 34, borderRadius: '10px',
                    background: canSend ? 'linear-gradient(135deg,#e03131,#c92a2a)' : '#f0f0f0',
                    color: canSend ? '#fff' : '#bbb',
                    boxShadow: canSend ? '0 3px 10px rgba(224,49,49,0.3)' : 'none',
                    transition: 'all 0.2s',
                    '&:hover': canSend
                      ? { background: 'linear-gradient(135deg,#c92a2a,#b02020)', boxShadow: '0 4px 14px rgba(224,49,49,0.4)' }
                      : {},
                    '&.Mui-disabled': { background: '#f0f0f0', color: '#bbb' },
                  }}
                >
                  <SendIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </span>
            </Tooltip>
          </div>
        </div>
      </div>
    </div>
  );
}
