import React, {useEffect, useState} from 'react';

interface FontFamily {
    title: React.ReactNode;
    exampleStyle: {
        fontSize?: string;
        fontFamily?: string;
        fontWeight?: number;
    };
}
const FontFamily = ({title, exampleStyle}: FontFamily) => {
    return (
        <div className="cmds-docs-font-family">
            <p className="cmds-docs-font-family__example" style={exampleStyle}>
                Aa
            </p>
            <p>{title}</p>
        </div>
    );
};

export {FontFamily};
