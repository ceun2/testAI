import React from 'react';
import DiaryPage from './components/DiaryPage';

function App() {
  console.log('Supabase URL from React:', process.env.REACT_APP_SUPABASE_URL);
  
  return (
    <div className="App">
      <DiaryPage />
    </div>
  );
}

export default App;
