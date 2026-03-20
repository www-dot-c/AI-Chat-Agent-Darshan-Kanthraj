import { useState }    from 'react';
import TextField       from '@mui/material/TextField';
import InputAdornment  from '@mui/material/InputAdornment';
import SearchIcon      from '@mui/icons-material/Search';

import { docs1, docs2 }  from '../constants/initialData';
import DocItem           from './DocItem';

export default function DocumentsPanel() {
  const [group1, setGroup1] = useState(docs1);
  const [group2, setGroup2] = useState(docs2);
  const [query,  setQuery]  = useState('');

  function filterDocs(docs) {
    if (!query.trim()) return docs;
    return docs.filter(d => d.name.toLowerCase().includes(query.toLowerCase()));
  }

  return (
    <div style={{
      width: 240, flexShrink: 0, background: '#fff', borderRadius: 16,
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      display: 'flex', flexDirection: 'column', overflowY: 'auto',
    }}>
      {/* Group 1 header */}
      <SectionHeader title="Documents" />
      <div style={{ padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {filterDocs(group1).map(doc => (
          <DocItem
            key={doc.name} doc={doc}
            onDelete={d => setGroup1(prev => prev.filter(x => x.name !== d.name))}
          />
        ))}
      </div>

      {/* Group 2 header + search */}
      <SectionHeader title="Documents" withTopBorder />
      <div style={{ padding: '0 10px 6px' }}>
        <TextField
          placeholder="Search documents..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          size="small"
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ fontSize: 13, color: '#bbb' }} />
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '8px', fontSize: 11.5,
              '& fieldset': { borderColor: '#eee' },
            },
            '& input': { padding: '6px 6px 6px 0' },
          }}
        />
      </div>
      <div style={{ padding: '0 10px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {filterDocs(group2).map(doc => (
          <DocItem
            key={doc.name} doc={doc}
            onDelete={d => setGroup2(prev => prev.filter(x => x.name !== d.name))}
          />
        ))}
      </div>
    </div>
  );
}

function SectionHeader({ title, withTopBorder }) {
  return (
    <div style={{
      padding: '14px 16px 10px',
      borderTop:    withTopBorder ? '1px solid #f0f0f0' : 'none',
      borderBottom: '1px solid #f5f5f5',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    }}>
      <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#1a1a2e' }}>{title}</h3>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2">
        <line x1="3" y1="12" x2="21" y2="12"/>
        <line x1="3" y1="6"  x2="21" y2="6"/>
        <line x1="3" y1="18" x2="21" y2="18"/>
      </svg>
    </div>
  );
}
