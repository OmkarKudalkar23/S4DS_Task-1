import React from 'react';
import World from './components/World'; // Make sure this path matches your folder structure

function App() {
  return (
    // We wrap it in a div that takes up the full viewport 
    // so the 3D canvas has room to expand
    <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0 }}>
      <World />
    </div>
  );
}

export default App;