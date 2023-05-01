import React from 'react';

interface ColorpickerOutputProps {
    background: string;
    onClick: () => void;
}

const ColorpickerOutput = ({background, onClick}: ColorpickerOutputProps) => {
    return (
        <button type="button" style={{background}} className="cmds-colorpicker__output" onClick={onClick}>
            <span className="cmds-g-visuallyhidden">Colour preview</span>
        </button>
    );
};

export {ColorpickerOutput};