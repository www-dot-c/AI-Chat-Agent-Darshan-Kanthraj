import { useState }  from 'react';
import Menu          from '@mui/material/Menu';
import MenuItem      from '@mui/material/MenuItem';
import Chip          from '@mui/material/Chip';
import Divider       from '@mui/material/Divider';
import CheckIcon     from '@mui/icons-material/Check';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';

import { models }        from '../constants/initialData';
import { useChatContext } from '../context/ChatContext';

export default function ModelDropdown() {
  const { selectedModel, setSelectedModel } = useChatContext();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const current = models.find(m => m.id === selectedModel) || models[1];

  return (
    <>
      <button
        onClick={e => setAnchorEl(e.currentTarget)}
        style={{
          display: 'flex', alignItems: 'center', gap: 5,
          background: open ? '#f4f4f4' : 'none',
          border: 'none', cursor: 'pointer',
          padding: '5px 8px', borderRadius: 8,
          fontFamily: 'inherit',
          transition: 'background 0.15s',
        }}
        onMouseEnter={e => { if (!open) e.currentTarget.style.background = '#f4f4f4'; }}
        onMouseLeave={e => { if (!open) e.currentTarget.style.background = 'none'; }}
      >
        <PlayCircleOutlineIcon sx={{ fontSize: 16, color: '#e03131' }} />
        <span style={{ fontSize: 12.5, fontWeight: 600, color: '#333', whiteSpace: 'nowrap' }}>
          {current.label}
        </span>
        <ExpandMoreIcon sx={{ fontSize: 14, color: '#aaa', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
      </button>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        /* Open upward */
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
        transformOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        PaperProps={{
          sx: {
            borderRadius: '12px', minWidth: 220, overflow: 'hidden',
            boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
            border: '1px solid #ececec',
            mb: 1,
          },
        }}
      >
        <div style={{ padding: '8px 12px 6px' }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Select Model
          </span>
        </div>
        <Divider sx={{ mb: 0.5 }} />

        {models.map(m => (
          <MenuItem
            key={m.id}
            selected={selectedModel === m.id}
            onClick={() => { setSelectedModel(m.id); setAnchorEl(null); }}
            sx={{
              mx: 0, borderRadius: 0, justifyContent: 'space-between',
              borderLeft: selectedModel === m.id ? '3px solid #e03131' : '3px solid transparent',
              background: selectedModel === m.id ? '#fff8f8' : '#fff',
              '&.Mui-selected':       { background: '#fff8f8 !important' },
              '&.Mui-selected:hover': { background: '#fff0f0 !important' },
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <PlayCircleOutlineIcon sx={{ fontSize: 16, color: selectedModel === m.id ? '#e03131' : '#ccc' }} />
              <span style={{ fontSize: 13, fontWeight: selectedModel === m.id ? 700 : 500, color: selectedModel === m.id ? '#e03131' : '#333' }}>
                {m.label}
              </span>
            </div>
            <Chip
              label={m.badge}
              size="small"
              sx={{
                fontSize: 10, height: 20, fontWeight: 600,
                background: selectedModel === m.id ? '#ffe8e8' : '#f4f4f4',
                color:      selectedModel === m.id ? '#e03131' : '#999',
                border: 'none',
              }}
            />
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
