import React, {useEffect, useState} from 'react';
import './Positioner.css';

interface PositionerProps {
    children: React.ReactNode;
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
    layer?: number;
}
const Positioner = ({
    children,
    layer,
    top = 'auto',
    left = 'auto',
    right = 'auto',
    bottom = 'auto',
}: PositionerProps) => {
    return (
        <div className="cmds-docs-positioner" style={{top, bottom, left, right, zIndex: layer}}>
            {children}
        </div>
    );
};

export {Positioner};
