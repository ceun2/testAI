import React, { useState, useEffect } from 'react';
import InputSection from './InputSection';
import DiaryList, { DiaryItem } from './DiaryList';
import { supabase } from '../supabaseClient';

const DiaryPage: React.FC = () => {
  const [diaryItems, setDiaryItems] = useState<DiaryItem[]>([]);

  const fetchDiaries = async () => {
    console.log("Attempting to fetch diaries from within React component...");
    const { data, error } = await supabase.from('temp').select('*').order('date', { ascending: false });

    if (error) {
      console.error('--- React Component Fetch FAILED ---');
      console.error('Error object inside React:', error);
    } else if (data) {
      console.log("--- React Component Fetch SUCCESSFUL ---");
      setDiaryItems(data);
    }
  };

  useEffect(() => {
    fetchDiaries();
  }, []);

  const addDiaryItem = async (item: { date: string; content: string }) => {
    const { error } = await supabase.from('temp').insert([item]);
    if (error) {
      console.error('Error adding diary item:', error);
    } else {
      fetchDiaries(); // Refresh the list
    }
  };

  const deleteDiaryItem = async (itemToDelete: { date: string; content: string }) => {
    const { error } = await supabase
      .from('temp')
      .delete()
      .eq('date', itemToDelete.date)
      .eq('content', itemToDelete.content);

    if (error) {
      console.error('Error deleting diary item:', error);
    } else {
      fetchDiaries(); // Refresh the list
    }
  };

  return (
    <div style={{ padding: '20px 40px', display: 'flex', flexDirection: 'column', gap: '36px' }}>
      <InputSection onAddItem={addDiaryItem} />
      <DiaryList items={diaryItems} onDeleteItem={deleteDiaryItem} />
    </div>
  );
};

export default DiaryPage; 