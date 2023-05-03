import React from 'react';

import {PickerInteractions, Interaction} from './PickerInteractions';
import {Pointer} from './Pointer';

import {hsvaToHslString} from '@cm-utils/hsva-conversion';
import {clamp} from '@cm-utils/clamp';
import {round} from '@cm-utils/round';

interface HueSliderProps {
  hue: number;
  onChange: (newHue: { h: number }) => void;
}

const HueSliderBase = ({hue, onChange}: HueSliderProps) => {
  const handleMove = (interaction: Interaction) => {
    onChange({h: 360 * interaction.left});
  };

  const handleKey = (offset: Interaction) => {
    onChange({h: clamp(hue + offset.left * 360, 0, 360)});
  };

  return (
    <div className="cmds-colorpicker__hue-slider">
      <PickerInteractions
          onMove={handleMove}
          onKey={handleKey}
          aria-label="Hue"
          aria-valuenow={round(hue)}
          aria-valuemax="360"
          aria-valuemin="0"
      >
        <Pointer
            type="hue"
            left={hue / 360}
            color={hsvaToHslString({h: hue, s: 100, v: 100, a: 1})}
        />
      </PickerInteractions>
    </div>
  );
};

export const HueSlider = React.memo(HueSliderBase);
