import React from 'react';
import {PickerInteractions, Interaction} from './PickerInteractions';
import {Pointer} from './Pointer';

import {hsvaToHslString} from '@cm-utils/hsva-conversion';
import {clamp} from '@cm-utils/clamp';
import {round} from '@cm-utils/round';

interface SaturationMapProps {
    hsva: {
        h: number;
        s: number;
        v: number;
        a: number;
    };
    onChange: (newColor: {s: number; v: number}) => void;
}

const SaturationMapBase = ({hsva, onChange}: SaturationMapProps) => {
    const handleMove = (interaction: Interaction) => {
        onChange({
            s: interaction.left * 100,
            v: 100 - interaction.top * 100,
        });
    };

    const handleKey = (offset: Interaction) => {
        onChange({
            s: clamp(hsva.s + offset.left * 100, 0, 100),
            v: clamp(hsva.v - offset.top * 100, 0, 100),
        });
    };

    const style = {
        backgroundColor: hsvaToHslString({h: hsva.h, s: 100, v: 100, a: 1}),
    };

    return (
        <div className="cmds-colorpicker__saturation-map" style={style}>
            <PickerInteractions
                onMove={handleMove}
                onKey={handleKey}
                aria-label="Color"
                aria-valuetext={`Saturation ${round(hsva.s)}%, Brightness ${round(hsva.v)}%`}>
                <Pointer type="saturation" top={1 - hsva.v / 100} left={hsva.s / 100} color={hsvaToHslString(hsva)} />
            </PickerInteractions>
        </div>
    );
};

export const SaturationMap = React.memo(SaturationMapBase);
