import React, {useEffect, useState} from 'react';
import {CopyButton} from '../../../components/CopyButton';
import classNames from 'classnames';

interface DisplayVariable {
    variable: any;
    displayProperty: any;
    copyCode: any;
}

const DisplayVariable = ({variable, displayProperty, copyCode}: DisplayVariable) => {
    const displayPropertyDefaultStyles: {[key: string]: any} = {
        background: {},
        padding: {},
        boxShadow: {},
    };

    const isSassVariable = variable.startsWith('$');

    const sanitizedVariable = isSassVariable ? `--${variable.slice(1)}` : variable;

    const displayPropertyStyle = {
        ...displayPropertyDefaultStyles[displayProperty],
        [displayProperty]: isSassVariable ? `var(${sanitizedVariable})` : sanitizedVariable,
    };

    const swatchStyles = {
        background: true,
    }


    const sanitizedCopyButtonVariable = sanitizedVariable.startsWith('--') ? window.getComputedStyle(document.body).getPropertyValue(sanitizedVariable) : sanitizedVariable;

    const hasSwatchStyle = swatchStyles[displayProperty];

    return (
        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
            {hasSwatchStyle
            ? <div>
                <div className="cmds-docs-variables-table-swatch" style={displayPropertyStyle}></div>
            </div> : null}
            <div>
                <CopyButton style={{textAlign: 'left'}}>
                    {sanitizedCopyButtonVariable}
                </CopyButton>
            </div>
        </div>
    );
};

export {DisplayVariable};
