import React from 'react';

interface DiaryListItemProps {
  date: string;
  content: string;
}

const DiaryListItem: React.FC<DiaryListItemProps> = ({ date, content }) => {
  return (
    <div
      style={{
        border: '1px solid #D9D9D9',
        padding: '20px',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: '20px',
      }}
    >
      <div style={{ flex: '1 1 500px' }}>
        <div style={{ fontSize: '30px', marginBottom: '10px' }}>{date}</div>
        <p style={{ fontSize: '25px', margin: 0, whiteSpace: 'pre-wrap' }}>{content}</p>
      </div>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', width: '40px', height: '40px' }}>
            {/* emoji_language icon placeholder */}
            <span style={{fontSize: '24px'}}>🌐</span>
        </button>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', width: '40px', height: '40px' }}>
            {/* close_small icon placeholder */}
            <span style={{fontSize: '24px'}}>✖️</span>
        </button>
      </div>
    </div>
  );
};

export default DiaryListItem; 