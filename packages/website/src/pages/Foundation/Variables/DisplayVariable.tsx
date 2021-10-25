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

    const displayPropertyStyle = {
        ...displayPropertyDefaultStyles[displayProperty],
        [displayProperty]: variable,
    };

    console.log({displayPropertyStyle});

    const swatchStyles = {
        background: true,
    }

    const hasSwatchStyle = swatchStyles[displayProperty];

    return (
        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
            {hasSwatchStyle
            ? <div>
                <div className="cmds-docs-variables-table-swatch" style={displayPropertyStyle}></div>
            </div> : null}
            <div>
                <CopyButton>
                    {variable}
                </CopyButton>
            </div>
        </div>
    );
};

export {DisplayVariable};
