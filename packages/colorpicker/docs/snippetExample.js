const example = [{
    name: 'ColorPicker',
    snippet: `
    <ColorPicker 
        id="example-colorpicker"
        color={color} 
        onChange={(newColor) => {
            setColor(newColor);
        }}
        label="Favorite color"
    />`;
}];

module.exports = example;