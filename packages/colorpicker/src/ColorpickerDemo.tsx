import React from 'react';
import {PureSlider} from './PureSlider';
import {MapSquare} from './MapSquare';
import {parseToHsv, toRgbString, hsvToHex, isDark, getBackgroundHue } from './colorHelpers';

const defaultColor = 'rgba(0,0,0,1)';
const hsvColor = parseToHsv(defaultColor)

const ColorPickerDemo = () => {
    const [hue, saturation, value] = hsvColor;

    return (
        <div className="colorpicker">
            <div className="hue-slider">
                <PureSlider
                    vertical={true}
                    value={hue}
                    max={360}
                    onChange={() => {

                    }}
                />
            </div>
            <MapSquare
                x={saturation}
                y={value}
                max={100}
                className={isDark(hsvColor) ? 'dark' : 'light'}
                backgroundColor={getBackgroundHue(hsvColor)}
                onChange={() => {}}
            />
        </div>
    )
}

export {ColorPickerDemo};