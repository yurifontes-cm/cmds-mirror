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
                left,
                bottom,
                right,
                top,
                ...styles,
            }}>
            <div
                className="cmds-docs-layout-spacing__inner">
                {text}
            </div>
        </div>
    ) : (
        <React.Fragment />
    );
};

export {LayoutSpacing};
