import MuiAvatar from '@mui/material/Avatar';
import PropTypes  from 'prop-types';
import FileIcon   from './FileIcon';

export default function MessageBubble({ msg }) {
  const isUser = msg.sender === 'user';

  return (
    <div style={{
      display: 'flex',
      flexDirection: isUser ? 'row-reverse' : 'row',
      alignItems: 'flex-start', gap: 10,
    }}>
      {/* AI avatar */}
      {!isUser && (
        <MuiAvatar sx={{ width: 32, height: 32, bgcolor: '#3b5bdb', fontSize: 12, fontWeight: 700 }}>
          AI
        </MuiAvatar>
      )}

      <div style={{
        maxWidth: '68%', display: 'flex', flexDirection: 'column', gap: 5,
        alignItems: isUser ? 'flex-end' : 'flex-start',
      }}>

        {/* User message bubble */}
        {isUser && msg.text && (
          <div style={{
            background: 'linear-gradient(135deg,#e03131,#c92a2a)', color: '#fff',
            borderRadius: '16px 4px 16px 16px', padding: '11px 15px',
            fontSize: 13.5, lineHeight: 1.5,
            boxShadow: '0 4px 12px rgba(224,49,49,0.2)',
          }}>
            {msg.text}
          </div>
        )}

        {/* Attachments */}
        {msg.attachments && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            {msg.attachments.map(att => (
              <div key={att.name} style={{
                background: 'rgba(224,49,49,0.12)', backdropFilter: 'blur(4px)',
                border: '1px solid rgba(224,49,49,0.2)', borderRadius: 10,
                padding: '7px 12px', display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <FileIcon type={att.type} />
                <span style={{ fontSize: 12, color: '#c92a2a', fontWeight: 500, flex: 1 }}>{att.name}</span>
                <span style={{ fontSize: 11, color: '#aaa' }}>{att.time}</span>
              </div>
            ))}
          </div>
        )}

        {/* AI plain text message */}
        {!isUser && !msg.structured && msg.text && (
          <div style={{
            background: '#fff', borderRadius: '4px 16px 16px 16px',
            padding: '11px 15px', fontSize: 13.5, lineHeight: 1.6, color: '#333',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)', whiteSpace: 'pre-line',
          }}>
            {msg.text}
          </div>
        )}

        {/* AI structured message */}
        {!isUser && msg.structured && (
          <div style={{
            background: '#fff', borderRadius: '4px 16px 16px 16px',
            padding: '13px 16px', fontSize: 13.5, color: '#333',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)', maxWidth: 420,
          }}>
            <p style={{ margin: '0 0 10px', lineHeight: 1.5, color: '#555' }}>
              {msg.structured.intro}
            </p>
            <ol style={{ margin: 0, padding: '0 0 0 18px', display: 'flex', flexDirection: 'column', gap: 7 }}>
              {msg.structured.items.map((item, i) => (
                <li key={i} style={{ lineHeight: 1.5 }}>
                  <strong style={{ color: '#1a1a2e' }}>{item.label}</strong>{' '}
                  <span style={{ color: '#666' }}>{item.text}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        <span style={{ fontSize: 11, color: '#bbb', padding: '0 4px' }}>{msg.time}</span>
      </div>
    </div>
  );
}

MessageBubble.propTypes = {
  msg: PropTypes.shape({
    id:         PropTypes.number.isRequired,
    sender:     PropTypes.oneOf(['user', 'ai']).isRequired,
    text:       PropTypes.string,
    time:       PropTypes.string.isRequired,
    attachments: PropTypes.array,
    structured: PropTypes.shape({
      intro: PropTypes.string,
      items: PropTypes.arrayOf(PropTypes.shape({
        label: PropTypes.string,
        text:  PropTypes.string,
      })),
    }),
  }).isRequired,
};
