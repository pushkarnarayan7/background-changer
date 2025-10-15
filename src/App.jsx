import React, { useState } from 'react';
import Btn from './assets/Btn.jsx'
import Card from './assets/Card.jsx';

function App() {
  const [cardColor, setCardColor] = useState('');

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <Card color={cardColor || 'bg-white'} />

      <div className="nav bg-white h-20 mt-5 shadow rounded-4xl flex items-center justify-center gap-4 p-4">
        <Btn
          colorName="red"
          activeColor={cardColor}
          Clicked={() => setCardColor('bg-red-600')}
        />
        <Btn
          colorName="blue"
          activeColor={cardColor}
          Clicked={() => setCardColor('bg-blue-600')}
        />
        <Btn
          colorName="yellow"
          activeColor={cardColor}
          Clicked={() => setCardColor('bg-yellow-400')}
        />
        <Btn
          colorName="green"
          activeColor={cardColor}
          Clicked={() => setCardColor('bg-green-600')}
        />
      </div>
    </div>
  );
}

export default App;
