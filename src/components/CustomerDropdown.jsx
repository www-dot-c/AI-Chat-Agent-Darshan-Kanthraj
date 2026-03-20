import { useState } from 'react';
import Menu       from '@mui/material/Menu';
import MenuItem   from '@mui/material/MenuItem';
import Divider    from '@mui/material/Divider';
import CheckIcon  from '@mui/icons-material/Check';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import { customers }     from '../constants/initialData';
import { useChatContext } from '../context/ChatContext';

export default function CustomerDropdown() {
  const { selectedCustomer, setSelectedCustomer } = useChatContext();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const current = customers.find(c => c.id === selectedCustomer) || customers[0];

  return (
    <>
      <button
        onClick={e => setAnchorEl(e.currentTarget)}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: open ? '#f4f4f4' : 'none',
          border: 'none', cursor: 'pointer',
          padding: '5px 8px', borderRadius: 8,
          transition: 'background 0.15s',
          fontFamily: 'inherit',
        }}
        onMouseEnter={e => { if (!open) e.currentTarget.style.background = '#f4f4f4'; }}
        onMouseLeave={e => { if (!open) e.currentTarget.style.background = 'none'; }}
      >
        <CustomerAvatar customer={current} size={18} fontSize={8} />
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
            borderRadius: '12px', minWidth: 200, overflow: 'hidden',
            boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
            border: '1px solid #ececec',
            mb: 1,
          },
        }}
      >
        <div style={{ padding: '8px 12px 6px' }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Select Customer
          </span>
        </div>
        <Divider sx={{ mb: 0.5 }} />

        {customers.map(c => (
          <MenuItem
            key={c.id}
            selected={selectedCustomer === c.id}
            onClick={() => { setSelectedCustomer(c.id); setAnchorEl(null); }}
            sx={{
              mx: 0, borderRadius: 0,
              borderLeft: selectedCustomer === c.id ? `3px solid ${c.color}` : '3px solid transparent',
              background: selectedCustomer === c.id ? '#f8f8ff' : '#fff',
              '&.Mui-selected':       { background: '#f8f8ff !important' },
              '&.Mui-selected:hover': { background: '#f0f0ff !important' },
            }}
          >
            <CustomerAvatar customer={c} size={28} fontSize={10} />
            <span style={{ marginLeft: 10, fontSize: 13, fontWeight: selectedCustomer === c.id ? 700 : 500, color: selectedCustomer === c.id ? c.color : '#333' }}>
              {c.label}
            </span>
            {selectedCustomer === c.id && (
              <CheckIcon sx={{ ml: 'auto', fontSize: 14, color: c.color }} />
            )}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

function CustomerAvatar({ customer, size, fontSize }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: customer.color,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontSize, fontWeight: 700,
    }}>
      {customer.avatar}
    </div>
  );
}
