import React from 'react';
import classNames from 'classnames';
import {ColorpickerHelper} from './ColorpickerHelper';
import './map-square.scss';

type MapSquareProps = {
    backgroundColor: string;
    className: string;
    max: number;
    x: number;
    y: number;
    onChange: (x: number, y?: number) => void;
};

const MapSquare = ({y = 0, x = 0, backgroundColor = 'transparent', className = '', max, onChange}: MapSquareProps) => {
    const classes = classNames('cmds-colorpicker__map', className);

    return (
        <ColorpickerHelper
            max={max}
            onChange={onChange}
            render={({startUpdates, getPercentageValue}) => (
                <div className={classes} onMouseDown={startUpdates} onTouchStart={startUpdates}>
                    <div className="cmds-colorpicker__background" style={{backgroundColor}} />
                    <div
                        className="cmds-colorpicker__pointer"
                        style={{
                            left: getPercentageValue(x),
                            bottom: getPercentageValue(y),
                        }}
                    />
                </div>
            )}
        />
    );
};

export {MapSquare};
