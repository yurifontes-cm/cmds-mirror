import React from 'react';
import classNames from 'classnames';
import {ColorpickerHelper} from './ColorpickerHelper';

type MapSquareProps = {
    backgroundColor: string;
    className: string;
    max: number;
    x: number;
    y: number;
    onChange: (x: number, y?: number) => void;
};

const getDocument = (element: HTMLElement) => element.ownerDocument;

const MapSquare: React.SFC<MapSquareProps> = ({
    y = 0,
    x = 0,
    backgroundColor = 'transparent',
    className = '',
    max,
    onChange,
}) => {
    const classes = classNames('map', className);

    return (
        <ColorpickerHelper
            max={max}
            onChange={onChange}
            render={({startUpdates, getPercentageValue}) => (
                <div className={classes} onMouseDown={startUpdates} onTouchStart={startUpdates}>
                    <div className="background" style={{backgroundColor}} />
                    <div
                        className="pointer"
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
