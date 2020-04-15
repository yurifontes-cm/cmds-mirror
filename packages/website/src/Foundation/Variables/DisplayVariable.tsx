import React from 'react';

interface DisplayVariableProps {
    displayProperty: 'background' | 'padding' | 'box-shadow',
    variable: string;
    copyCode: (event: React.FormEvent<HTMLButtonElement>) => void;
}
const DisplayVariable = ({variable, displayProperty, copyCode}: DisplayVariableProps) => {

    const displayPropertyDefaultStyles = {
        background: {

        },
        padding: {

        },
        'box-shadow': {

        }
    }

    const displayPropertyStyle = {
        ...displayPropertyDefaultStyles[displayProperty],
        [displayProperty]: variable,
    }

    
    return (
        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
            <div className="cmds-grid__item">
                <div className="c-props-table__swatch" style={displayPropertyStyle} />
            </div>
            <div className="cmds-grid__item">
                <button onClick={copyCode}>{variable}</button>
            </div>
        </div>
    )
}

export {DisplayVariable}