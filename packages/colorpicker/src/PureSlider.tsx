import React from 'react';
import classNames from 'classnames';
import {ColorpickerHelper} from './ColorpickerHelper';

type PureSliderProps = {
    max: number;
    vertical: boolean;
    value: number;
    onChange: (x: number) => void;
};

const PureSlider = ({max, vertical, value, onChange}: PureSliderProps) => {
    const classes = classNames('cmds-colorpicker__slider', vertical ? 'is-vertical' : 'is-horizontal');

    return (
        <ColorpickerHelper
            max={max}
            vertical={vertical}
            value={value}
            onChange={onChange}
            render={({startUpdates, getCss}) => (
                <div className={classes} onMouseDown={startUpdates} onTouchStart={startUpdates}>
                    <div className="cmds-colorpicker__track" />
                    <div className="cmds-colorpicker__pointer" style={getCss()} />
                </div>
            )}
        />
    );
};

export {PureSlider};
