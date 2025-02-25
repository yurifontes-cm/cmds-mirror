import React from 'react';
import {clamp} from '@cm-utils/clamp';
import {PickerInteractions} from './PickerInteractions';
import {Pointer} from './Pointer';
import './OpacitySlider.scss';

interface HSVA {
    h: number;
    s: number;
    v: number;
    a: number;
}
interface OpacitySliderProps {
    onChange: (newHue: { a: number }) => void;
    orientation: 'horizontal' | 'vertical';
    alpha: number;
}
const OpacitySlider = ({onChange, orientation = 'horizontal', alpha}: OpacitySliderProps) => {

    const orientationProperty = orientation === 'horizontal' ? 'left' : 'top';

    const handleMove = (interaction: any) => {
        const {left, top} = interaction;
        const opacity = interaction[orientationProperty];

        onChange({a: opacity});
    };

    const handleKey = (interaction: any) => {
        const {left, top} = interaction;

        const opacity = clamp(alpha + interaction[orientationProperty], 0, 1);

        onChange({a: opacity});
    };

    return (
        <div className="cmds-sliders">
            <div
                className="cmds-sliders__opacity">
                <div className="cmds-sliders__opacity-color"></div>
                <PickerInteractions
                    step={0.01}
                    onMove={handleMove}
                    onKey={handleKey}
                >
                    <Pointer
                        type="opacity"
                        left={orientation === 'horizontal' ? alpha / 1 : undefined}
                        top={orientation === 'vertical' ? alpha / 1 : undefined}
                        color={'var(--cmds-colorpicker-opacity-end)'}
                    />
                </PickerInteractions>
            </div>
        </div>
    );
}

export {OpacitySlider}