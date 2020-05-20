import React from 'react';
import './ScreenReaderText.scss';

interface ScreenReaderText {
    text: string;
}
const ScreenReaderText = ({text}: ScreenReaderText) => {
    return (
        <span className="cmds-header-screenreader-text">{text}</span>
    )
}

export {ScreenReaderText};