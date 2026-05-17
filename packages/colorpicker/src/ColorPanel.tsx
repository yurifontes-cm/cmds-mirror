import React, {useEffect} from 'react';
import classNames from 'classnames';
import {HueSlider} from './HueSlider';
import {SaturationMap} from './SaturationMap';
import {OpacitySlider} from './OpacitySlider';
import {normalizeColorInput} from './colorHelpers';
import {hsvaToHslaString} from '@cm-utils/hsva-conversion';
import {hsvaToHex} from '@cm-utils/hsva-conversion';

import './ColorPanel.scss';

import {useColorConversion} from './useColorConversion';

type ColorPickerHTMLAttributes = Omit<
    React.HTMLAttributes<HTMLDivElement>,
    'color' | 'onChange' | 'onChangeCapture' | 'onMouseUp'
>;

export interface ColorPanelProps extends ColorPickerHTMLAttributes {
    color: string;
    onChange: (newColor: string) => void;
    onMouseUp: (newColor: string) => void;
    hueSliderOrientation?: 'horizontal' | 'vertical';
    opacity: number;
    outputType: string;
}

const ColorPanel = ({
    color = '#000',
    onChange,
    onMouseUp,
    hueSliderOrientation = 'horizontal',
    outputType,
}: ColorPanelProps) => {
    const normalizedColor = normalizeColorInput(color);

    const [hsva, updateHsva] = useColorConversion(normalizedColor, onChange);

    const opacityStart = hsvaToHslaString({h: hsva.h, s: hsva.s, v: hsva.v, a: 0});
    const opacityEnd = hsvaToHslaString({h: hsva.h, s: hsva.s, v: hsva.v, a: 1});

    const mouseUpListener = (event: MouseEvent | TouchEvent) => {
        onMouseUp(hsvaToHex(hsva));
    };

    useEffect(() => {
        window.addEventListener('mouseup', mouseUpListener);
        return () => {
            window.removeEventListener('mouseup', mouseUpListener);
        };
    }, [mouseUpListener]);

    return (
        <div
            style={
                {
                    '--cmds-colorpicker-opacity-start': `${opacityStart}`,
                    '--cmds-colorpicker-opacity-end': `${opacityEnd}`,
                } as React.CSSProperties
            }
            className={classNames({
                'cmds-colorpicker-panel': true,
                [`cmds-colorpicker-panel--hue-orientation-${hueSliderOrientation}`]: true,
            })}>
            <SaturationMap hsva={hsva} onChange={updateHsva} />
            <HueSlider orientation={hueSliderOrientation} hue={hsva.h} onChange={updateHsva} />
            {outputType === 'hexalpha' ? (
                <OpacitySlider orientation={hueSliderOrientation} alpha={hsva.a} onChange={updateHsva} />
            ) : null}
        </div>
    );
};

export {ColorPanel};
