import React, {useEffect, useState} from 'react';

interface LayoutSpacing {
    id: string;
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
    id,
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
            id={id}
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
                id={`${id}__inner`}
                className="cmds-docs-layout-spacing__inner">
                {text}
            </div>
        </div>
    ) : (
        <React.Fragment />
    );
};

export {LayoutSpacing};
