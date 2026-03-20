import { useState }  from 'react';
import Tooltip       from '@mui/material/Tooltip';
import IconButton    from '@mui/material/IconButton';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import PropTypes     from 'prop-types';
import FileIcon      from './FileIcon';

export default function DocItem({ doc, onDelete }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 9,
        padding: '7px 6px', borderRadius: 8, cursor: 'pointer',
        background: hovered ? '#f9f9f9' : 'transparent',
        transition: 'background 0.15s',
      }}
    >
      <FileIcon type={doc.type} />

      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{
          margin: 0, fontSize: 11.5, fontWeight: 600, color: '#333',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>{doc.name}</p>
        <p style={{ margin: 0, fontSize: 10.5, color: '#bbb' }}>{doc.size}</p>
      </div>

      {hovered && (
        <Tooltip title="Remove">
          <IconButton
            size="small"
            onClick={() => onDelete?.(doc)}
            sx={{ color: '#ddd', '&:hover': { color: '#e03131', background: '#fff0f0' }, p: 0.3 }}
          >
            <DeleteOutlineIcon sx={{ fontSize: 14 }} />
          </IconButton>
        </Tooltip>
      )}
    </div>
  );
}

DocItem.propTypes = {
  doc: PropTypes.shape({
    name: PropTypes.string.isRequired,
    size: PropTypes.string.isRequired,
    type: PropTypes.oneOf(['pdf', 'docx']).isRequired,
  }).isRequired,
  onDelete: PropTypes.func,
};
