import React from 'react';

interface ColorpickerOutputProps {
    background: string;
    onClick: () => void;
}

const ColorpickerOutput = ({background, onClick}: ColorpickerOutputProps) => {
    return (
        <button type="button" style={{background}} className="cmds-colorpicker__output" onClick={onClick}>
            <svg className="cmds-colorpicker__output-icon" focusable={false} width="9" height="9" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M6.88 1.12C8.05-.05 9 .35 9 2v4c0 1.657-1.349 3-3 3H2C.343 9-.05 8.05 1.12 6.88l5.76-5.76z"
                    fill="#FFF"
                    fillRule="evenodd"
                />
            </svg>
        </button>
    );
};

export {ColorpickerOutput};