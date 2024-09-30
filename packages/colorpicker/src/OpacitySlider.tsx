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
    alpha: number;
}
const OpacitySlider = ({onChange, alpha}: OpacitySliderProps) => {

    const handleMove = (interaction: any) => {
        const {left} = interaction;
        const opacity = left;

        onChange({a: opacity});
    };

    const handleKey = (interaction: any) => {
        const {left} = interaction;

        const opacity = clamp(alpha + left, 0, 1);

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
                        left={alpha / 1}
                        color={'var(--cmds-colorpicker-opacity-end)'}
                    />
                </PickerInteractions>
            </div>
        </div>
    );
}

export {OpacitySlider}