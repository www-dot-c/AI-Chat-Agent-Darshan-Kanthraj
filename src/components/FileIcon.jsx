import PropTypes from 'prop-types';

export default function FileIcon({ type, size = 32 }) {
  const isPdf = type === 'pdf';
  return (
    <div style={{
      width: size, height: size * 1.125, borderRadius: 4, flexShrink: 0,
      background: isPdf ? '#fff0f0' : '#f0f4ff',
      border: `1.5px solid ${isPdf ? '#ffcccc' : '#c5d5ff'}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <span style={{ fontSize: 9, fontWeight: 700, color: isPdf ? '#e03131' : '#3b5bdb', fontFamily: 'Georgia, serif' }}>
        {isPdf ? 'PDF' : 'DOC'}
      </span>
    </div>
  );
}

FileIcon.propTypes = {
  type: PropTypes.oneOf(['pdf', 'docx']).isRequired,
  size: PropTypes.number,
};
