import React from 'react';
import InputSection from './InputSection';
import DiaryList from './DiaryList';

const DiaryPage: React.FC = () => {
  return (
    <div style={{ padding: '20px 40px', display: 'flex', flexDirection: 'column', gap: '36px' }}>
      <InputSection />
      <DiaryList />
    </div>
  );
};

export default DiaryPage; 