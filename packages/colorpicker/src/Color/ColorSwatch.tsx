import React from 'react';
import './ColorSwatch.scss';

interface ColorSwatchProps {
    color: string;
    onClick: (event: React.FormEvent<HTMLButtonElement>) => void;
}

const ColorSwatch = ({color, onClick}: ColorSwatchProps) => {
    return (
        <button type="button" style={{background: color}} className="cmds-colorpicker__swatch" onClick={onClick}>
            <span className="cmds-g-visuallyhidden">Colour selected: {color}</span>
        </button>
    )
}

export {ColorSwatch};