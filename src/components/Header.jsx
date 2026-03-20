import Switch    from '@mui/material/Switch';
import Divider   from '@mui/material/Divider';
import Tooltip   from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';

import SearchIcon    from '@mui/icons-material/Search';
import MenuIcon      from '@mui/icons-material/Menu';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import { useChatContext } from '../context/ChatContext';

export default function Header() {
  const { online, setOnline, aiTranslator, setAiTranslator, setSidebarOpen } = useChatContext();

  return (
    <div style={{
      height: 58, flexShrink: 0,
      position: 'sticky', top: 0, zIndex: 30,
      background: '#fff',
      borderBottom: '1px solid #f0f0f0',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
      display: 'flex', alignItems: 'center',
      padding: '0 20px', gap: 0,
    }}>
      {/* Logo */}
      <div style={{
        width: 32, height: 32, borderRadius: 9, marginRight: 10, flexShrink: 0,
        background: 'linear-gradient(135deg,#e03131,#c92a2a)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 3px 8px rgba(224,49,49,0.3)',
      }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
        </svg>
      </div>

      <Tooltip title="Toggle sidebar">
        <IconButton onClick={() => setSidebarOpen(v => !v)} size="small" sx={{ color: '#aaa', mr: 0.5 }}>
          <MenuIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      <div style={{ flex: 1 }} />

      {/* Online toggle */}
      <TogglePill
        label="Online"
        checked={online}
        onChange={setOnline}
        activeColor="#2f9e44"
        activeBg="#f4fcf6"
        activeBorder="#c3f0cc"
        activeTextColor="#2f9e44"
      />

      <Divider orientation="vertical" flexItem sx={{ mx: 1.5, my: 1 }} />

      {/* AI Translator toggle */}
      <TogglePill
        label="AI Translator"
        checked={aiTranslator}
        onChange={setAiTranslator}
        activeColor="#e03131"
        activeBg="#fff5f5"
        activeBorder="#ffc9c9"
        activeTextColor="#e03131"
      />

      <Divider orientation="vertical" flexItem sx={{ mx: 1.5, my: 1 }} />

      <Tooltip title="Search">
        <IconButton size="small" sx={{ color: '#aaa' }}>
          <SearchIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      <Divider orientation="vertical" flexItem sx={{ mx: 1.5, my: 1 }} />

      {/* User profile chip */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer',
        background: '#fafafa', border: '1px solid #ebebeb',
        borderRadius: 10, padding: '5px 12px',
      }}>
        <div style={{
          width: 28, height: 28, borderRadius: '50%',
          background: 'linear-gradient(135deg,#e03131,#c92a2a)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontWeight: 700, fontSize: 12,
        }}>A</div>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#333' }}>Andru</span>
        <ExpandMoreIcon sx={{ fontSize: 14, color: '#aaa' }} />
      </div>
    </div>
  );
}

/** Reusable labeled toggle pill */
function TogglePill({ label, checked, onChange, activeColor, activeBg, activeBorder, activeTextColor }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      background: checked ? activeBg : '#fafafa',
      border: `1px solid ${checked ? activeBorder : '#ebebeb'}`,
      borderRadius: 10, padding: '6px 14px', transition: 'all 0.2s',
    }}>
      <span style={{ fontSize: 13, fontWeight: 600, color: checked ? activeTextColor : '#888' }}>
        {label}
      </span>
      <Switch
        checked={checked}
        onChange={e => onChange(e.target.checked)}
        size="small"
        sx={{
          '& .MuiSwitch-track':      { backgroundColor: checked ? activeColor : '#ddd', opacity: 1 },
          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: activeColor },
        }}
      />
    </div>
  );
}
