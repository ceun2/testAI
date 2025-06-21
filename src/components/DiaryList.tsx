import React from 'react';
import DiaryListItem from './DiaryListItem';

const DiaryList: React.FC = () => {
  const items = [
    {
      date: '2025/06/21',
      content:
        '아무 일도 없었지만 괜히 피곤한 하루였다.\n창밖을 보며 멍을 때리는 시간이 많았다.\n그래도 무사히 하루를 마무리한 것에 감사하다.',
    },
    {
      date: '2025/06/22',
      content: '오늘은 즐거운 일이 많았다. 친구와 맛있는 점심을 먹고 오래도록 이야기했다. 저녁에는 좋은 영화도 한 편 봤다.',
    },
    {
      date: '2025/06/23',
      content: '코딩 공부를 열심히 했다. 어려웠지만, 하나씩 해결해 나갈 때마다 뿌듯함을 느낀다. 내일은 더 잘할 수 있을 것이다.',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {items.map((item, index) => (
        <DiaryListItem key={index} date={item.date} content={item.content} />
      ))}
    </div>
  );
};

export default DiaryList; 