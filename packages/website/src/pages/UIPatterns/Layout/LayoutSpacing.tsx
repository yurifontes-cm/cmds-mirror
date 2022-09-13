import React, {useEffect, useState} from 'react';

interface LayoutSpacing {
    width: string;
    height: string;
    top?: string;
    left?: string;
    bottom?: string;
    right?: string;
    text?: string;
    styles?: any;
    isActive: boolean;
}

const LayoutSpacing = ({
    isActive,
    text = '',
    width,
    height,
    top = '0px',
    left = '0px',
    bottom,
    right,
    styles,
}: LayoutSpacing) => {
    return isActive ? (
        <div
            className="cmds-docs-layout-spacing"
            style={{
                width,
                height,
                position: 'absolute',
                zIndex: 100,
                border: '1px dashed #6d6c7d',
                opacity: 0.75,
                color: '#000',
                left,
                bottom,
                right,
                top,
                fontSize: '10px',
                ...styles,
            }}>
            <div
                className="cmds-docs-layout-spacing__inner"
                style={{height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                {text}
            </div>
        </div>
    ) : (
        <React.Fragment />
    );
};

export {LayoutSpacing};
