import React from 'react';
import classNames from 'classnames';
import ReactDOM from 'react-dom';
import {clamp} from '@cm-utils/clamp';
import {ColorpickerHelper} from './ColorpickerHelper';

type PureSliderProps = {
    max: number;
    vertical: boolean;
    value: number;
    onChange: (x: number) => void;
};

const PureSlider = ({max, vertical, value, onChange}: PureSliderProps) => {
    const classes = classNames('cmds-colorpicker__slider', vertical ? 'vertical' : 'horizontal');

    return (
        <ColorpickerHelper
            max={max}
            value={value}
            onChange={onChange}
            render={({startUpdates, getCss}) => (
                <div className={classes} onMouseDown={startUpdates} onTouchStart={startUpdates}>
                    <div className="track" />
                    <div className="pointer" style={getCss()} />
                </div>
            )}
        />
    );
};

export {PureSlider};
