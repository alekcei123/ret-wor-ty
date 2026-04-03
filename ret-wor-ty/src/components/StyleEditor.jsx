import React, { useState } from 'react';

const StyleEditor = () => {
  const [text, setText] = useState('Пример текста');
  const [textColor, setTextColor] = useState('#000000');
  const [fontSize, setFontSize] = useState(16);
  const [isBold, setIsBold] = useState(false);

  const handleTextChange = (e) => setText(e.target.value);
  const handleColorChange = (e) => setTextColor(e.target.value);
  const handleFontSizeChange = (e) => setFontSize(e.target.value);
  const handleBoldChange = (e) => setIsBold(e.target.checked);

  const previewStyles = {
    color: textColor,
    fontSize: `${fontSize}px`,
    fontWeight: isBold ? 'bold' : 'normal',
  };

  return (
    <div className="style-editor">
      <div className="controls">
        <div>
          <label>Текст: </label>
          <input type="text" value={text} onChange={handleTextChange} />
        </div>
        <div>
          <label>Цвет текста: </label>
          <input
            type="color"
            value={textColor}
            onChange={handleColorChange}
          />
        </div>
        <div>
          <label>Размер шрифта: </label>
          <input
            type="range"
            min="12"
            max="48"
            step="1"
            value={fontSize}
            onChange={handleFontSizeChange}
          />
          <span>{fontSize}px</span>
        </div>
        <div>
          <label>Жирный шрифт: </label>
          <input
            type="checkbox"
            checked={isBold}
            onChange={handleBoldChange}
          />
        </div>
      </div>

      <div className="preview" style={previewStyles}>
        {text}
      </div>
    </div>
  );
};

export default StyleEditor;

   


























