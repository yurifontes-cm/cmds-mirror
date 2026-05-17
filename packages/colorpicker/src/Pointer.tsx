import React from 'react';
import classNames from 'classnames';

interface PointerProps {
    type: 'hue' | 'saturation' | 'opacity';
    top?: number;
    left?: number;
    color: string;
}

const Pointer = ({color, left = 0.5, top = 0.5, type}: PointerProps) => {
    return (
        <span
            className={classNames({
                'cmds-colorpicker__pointer': true,
                [`cmds-colorpicker__pointer-${type}`]: true,
            })}
            style={{top: `${top * 100}%`, left: `${left * 100}%`}}>
            <span className="cmds-colorpicker__pointer-fill" style={{backgroundColor: color}} />
        </span>
    );
};

export {Pointer};
