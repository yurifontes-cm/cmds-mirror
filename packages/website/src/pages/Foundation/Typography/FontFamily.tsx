import React, {useEffect, useState} from 'react';

interface FontFamily {
    title: React.ReactNode;
    weight: string;
    exampleStyle: {
        fontSize?: string;
        fontFamily?: string;
        fontWeight?: number;
    };
}
const FontFamily = ({title, exampleStyle, weight}: FontFamily) => {
    return (
        <div className="cmds-docs-font-family">
            <p className="cmds-docs-font-family__example" style={exampleStyle}>
                Aa
            </p>
            <p>{title}</p>
            <p>{weight}</p>
        </div>
    );
};

export {FontFamily};
