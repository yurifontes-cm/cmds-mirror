import React from 'react';
import {HueSlider} from './HueSlider';
import {SaturationMap} from './SaturationMap';
import {ColorPopup} from './ColorPopup';

import './ColorPanel.scss';

import {useColorConversion} from './useColorConversion';
import {AnyColor} from './types';

type ColorPickerHTMLAttributes = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'color' | 'onChange' | 'onChangeCapture'
>;

export interface ColorPanelProps<T extends AnyColor> extends ColorPickerHTMLAttributes {
  color: T;
  onChange: (newColor: T) => void;
  hueSliderOrientation?: 'horizontal' | 'vertical';
}

const ColorPanel = <T extends AnyColor>({
  color = '#000',
  onChange,
  hueSliderOrientation = 'horizontal',
}: ColorPanelProps<T>) => {

  const [hsva, updateHsva] = useColorConversion<T>(color, onChange);

  return (
    <ColorPopup>
      <div className="cmds-colorpicker__panel">
        <SaturationMap hsva={hsva} onChange={updateHsva} />
        <HueSlider hue={hsva.h} onChange={updateHsva} />
      </div>
    </ColorPopup>
  );
};

export {ColorPanel}





