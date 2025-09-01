/**
 * ColorPicker Component
 * Provides color selection options
 * @param {string} currentColor - Currently selected color
 * @param {function} onColorChange - Function to handle color change
 */
const ColorPicker = ({ currentColor, onColorChange }) => {
  const colors = [
    '#000000', // Black
    '#ff0000', // Red
    '#00ff00', // Green
    '#0000ff', // Blue
    '#ffff00', // Yellow
    '#ff00ff', // Magenta
    '#00ffff', // Cyan
    '#ff9500', // Orange
    '#8e44ad', // Purple
    '#ffffff', // White
  ];

  return (
    <div className="tool-section">
      <h3>Colors</h3>
      <div className="color-options">
        {colors.map((color) => (
          <div
            key={color}
            className={`color-option ${currentColor === color ? 'active' : ''}`}
            style={{ backgroundColor: color }}
            onClick={() => onColorChange(color)}
          />
        ))}
      </div>
    </div>
  );
};

export default ColorPicker;