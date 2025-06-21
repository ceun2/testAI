import React, { useState } from 'react';
import InputSection from './InputSection';
import DiaryList, { DiaryItem } from './DiaryList';

const DiaryPage: React.FC = () => {
  const [diaryItems, setDiaryItems] = useState<DiaryItem[]>([
    {
      date: '2025/06/21',
      content:
        '아무 일도 없었지만 괜히 피곤한 하루였다.\n창밖을 보며 멍을 때리는 시간이 많았다.\n그래도 무사히 하루를 마무리한 것에 감사하다.',
    },
  ]);

  const addDiaryItem = (item: { date: string; content: string }) => {
    const formattedDate = item.date.replace(/-/g, '/');
    setDiaryItems([...diaryItems, { ...item, date: formattedDate }]);
  };

  const deleteDiaryItem = (indexToDelete: number) => {
    setDiaryItems(diaryItems.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div style={{ padding: '20px 40px', display: 'flex', flexDirection: 'column', gap: '36px' }}>
      <InputSection onAddItem={addDiaryItem} />
      <DiaryList items={diaryItems} onDeleteItem={deleteDiaryItem} />
    </div>
  );
};

export default DiaryPage; 