/**
 * Toolbar Component
 * Contains brush size options and action buttons
 * @param {number} brushSize - Current brush size
 * @param {function} onBrushSizeChange - Function to handle brush size change
 * @param {function} onClear - Function to handle canvas clear
 */
const Toolbar = ({ brushSize, onBrushSizeChange, onClear }) => {
  const brushSizes = [2, 5, 10, 15, 20];

  return (
    <div className="toolbar">
      <div className="tool-section">
        <h3>Brush Size</h3>
        <div className="brush-sizes">
          {brushSizes.map((size) => (
            <div
              key={size}
              className={`brush-size ${brushSize === size ? 'active' : ''}`}
              onClick={() => onBrushSizeChange(size)}
            >
              {size}px
            </div>
          ))}
        </div>
      </div>

      <div className="tool-section">
        <h3>Actions</h3>
        <button className="tool-button clear" onClick={onClear}>
          Clear Canvas
        </button>
      </div>

      <div className="instructions">
        <p>Click and drag to draw</p>
        <p>Works on touch devices too!</p>
      </div>
    </div>
  );
};

export default Toolbar;