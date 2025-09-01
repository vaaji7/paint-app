import { useState } from 'react';
import Canvas from './components/Canvas';
import Toolbar from './components/Toolbar';
import ColorPicker from './components/ColorPicker';

/**
 * Main App Component
 * Manages state and coordinates between components
 */
function App() {
  const [currentColor, setCurrentColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(5);
  const [clearSignal, setClearSignal] = useState(0);

  // Handle color change
  const handleColorChange = (color) => {
    setCurrentColor(color);
  };

  // Handle brush size change
  const handleBrushSizeChange = (size) => {
    setBrushSize(size);
  };

  // Handle canvas clear
  const handleClearCanvas = () => {
    setClearSignal(prev => prev + 1);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Simple Paint App</h1>
      </header>
      
      <div className="main-content">
        <div className="sidebar">
          <ColorPicker 
            currentColor={currentColor} 
            onColorChange={handleColorChange} 
          />
          <Toolbar 
            brushSize={brushSize} 
            onBrushSizeChange={handleBrushSizeChange}
            onClear={handleClearCanvas}
          />
        </div>
        
        <Canvas 
          key={clearSignal} // Re-render canvas on clear
          currentColor={currentColor}
          brushSize={brushSize}
          onClear={handleClearCanvas}
        />
      </div>
    </div>
  );
}

export default App;