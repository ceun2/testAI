import React, { useState } from 'react';

interface InputSectionProps {
  onAddItem: (item: { date: string; content: string }) => void;
}

const InputSection: React.FC<InputSectionProps> = ({ onAddItem }) => {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10)); // Set today's date
  const [diary, setDiary] = useState('');

  const handleAddItem = () => {
    if (diary.trim() === '') {
      alert('내용을 입력해주세요.');
      return;
    }
    onAddItem({ date, content: diary });
    setDiary(''); // Clear textarea after adding
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '17px' }}>
      <h1 style={{ fontSize: '40px', margin: 0 }}>✏️오늘의 회 고 록</h1>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        style={{
          border: '1px solid #ccc',
          padding: '8px',
          borderRadius: '4px',
          fontSize: '16px',
          width: 'fit-content',
        }}
      />

      <div style={{ position: 'relative', height: '200px' }}>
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
        <button
          onClick={handleAddItem}
          style={{
            position: 'absolute',
            bottom: '20px',
            right: '20px',
            padding: '10px 20px',
            backgroundColor: 'rgba(217, 217, 217, 0.5)',
            border: 'none',
            borderRadius: '20px',
            fontSize: '20px',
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