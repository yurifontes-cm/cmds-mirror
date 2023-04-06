import React, {useState} from 'react';
import {ColorPicker} from '@cmds/colorpicker';

const ColorpickerPreview = () => {
    const [color, setColor] = useState('#cc0000');

    return (
        <ColorPicker
            color={color}
            onChange={(newColor) => {
                setColor(newColor);
            }}
            label="Colorpicker preview"
            id="preview"
        />
    )
}

export {ColorpickerPreview};
