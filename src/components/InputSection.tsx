import React, { useState } from 'react';

const InputSection: React.FC = () => {
  const [date, setDate] = useState('08/17/2025');
  const [diary, setDiary] = useState('');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '17px' }}>
      <h1 style={{ fontSize: '40px', margin: 0 }}>오늘의 회 고 록</h1>
      <div style={{ position: 'relative', height: '590px' }}>
        <textarea
          value={diary}
          onChange={(e) => setDiary(e.target.value)}
          placeholder="오늘 하루는 어땠나요?"
          style={{
            width: '100%',
            height: '100%',
            border: '1.5px solid #D9D9D9',
            borderRadius: '0',
            boxSizing: 'border-box',
            padding: '20px',
            fontSize: '16px',
          }}
        />
        {/* Date picker will be positioned absolutely within this container */}
        <div style={{ position: 'absolute', top: '15px', left: '27px' }}>
            {/* Minimal date picker representation */}
            <input 
                type="text" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                style={{
                    border: '1px solid #ccc',
                    padding: '8px',
                    borderRadius: '4px'
                }}
            />
        </div>
        <button
          style={{
            position: 'absolute',
            bottom: '20px',
            right: '20px',
            padding: '10px 20px',
            backgroundColor: 'rgba(217, 217, 217, 0.5)',
            border: 'none',
            borderRadius: '20px',
            fontSize: '30px',
            cursor: 'pointer',
          }}
        >
          기록하기
        </button>
      </div>
    </div>
  );
};

export default InputSection; 