import React, {useRef} from 'react';
import './ColorPanel.scss';
import {HueSlider} from './components/common/HueSlider';
import {SaturationMap} from './components/common/SaturationMap';

import {useColorConversion} from './hooks/useColorConversion';
import {AnyColor} from './types';

type ColorPickerHTMLAttributes = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'color' | 'onChange' | 'onChangeCapture'
>;

export interface ColorPanelProps<T extends AnyColor> extends ColorPickerHTMLAttributes {
  color: T;
  onChange: (newColor: T) => void;
}

const ColorPanel = <T extends AnyColor>({
  color = '#000',
  onChange,
  ...rest
}: ColorPanelProps<T>) => {

  const [hsva, updateHsva] = useColorConversion<T>(color, onChange);

  return (
    <div className="cmds-colorpicker__panel">
      <SaturationMap hsva={hsva} onChange={updateHsva} />
      <HueSlider hue={hsva.h} onChange={updateHsva} />
    </div>
  );
};

export {ColorPanel}





