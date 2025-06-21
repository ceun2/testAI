import React from 'react';
import DiaryListItem from './DiaryListItem';

export interface DiaryItem {
  date: string;
  content: string;
}

interface DiaryListProps {
  items: DiaryItem[];
  onDeleteItem: (item: DiaryItem) => void;
}

const DiaryList: React.FC<DiaryListProps> = ({ items, onDeleteItem }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {items.map((item, index) => (
        <DiaryListItem
          key={`${item.date}-${item.content}`}
          date={item.date}
          content={item.content}
          onDelete={() => onDeleteItem(item)}
        />
      ))}
    </div>
  );
};

export default DiaryList; 