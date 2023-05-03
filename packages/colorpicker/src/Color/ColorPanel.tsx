import React from 'react';
import {HueSlider} from './HueSlider';
import {SaturationMap} from './SaturationMap';
import {ColorPopup} from './ColorPopup';

import './ColorPanel.scss';

import {useColorConversion} from './useColorConversion';

type ColorPickerHTMLAttributes = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'color' | 'onChange' | 'onChangeCapture'
>;

export interface ColorPanelProps extends ColorPickerHTMLAttributes {
  color: string;
  onChange: (newColor: string) => void;
  hueSliderOrientation?: 'horizontal' | 'vertical';
}

const ColorPanel = ({
  color = '#000',
  onChange,
  hueSliderOrientation = 'horizontal',
}: ColorPanelProps) => {

  const [hsva, updateHsva] = useColorConversion(color, onChange);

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





