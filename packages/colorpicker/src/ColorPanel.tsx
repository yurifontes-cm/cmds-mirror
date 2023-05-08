import React from 'react';
import classNames from 'classnames';
import {HueSlider} from './HueSlider';
import {SaturationMap} from './SaturationMap';
import {namedColorDictionary} from '../namedColorDictionary';
import {convertRgbStringToHex} from './colorHelpers';
import { normalizeColorInput } from './colorHelpers';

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

  const normalizedColor = normalizeColorInput(color);

  const [hsva, updateHsva] = useColorConversion(normalizedColor, onChange);

  return (
      <div
          className={classNames({
        'cmds-colorpicker-panel': true,
        [`cmds-colorpicker-panel--hue-orientation-${hueSliderOrientation}`]: true,
      })}>
        <SaturationMap hsva={hsva} onChange={updateHsva} />
        <HueSlider orientation={hueSliderOrientation} hue={hsva.h} onChange={updateHsva} />
      </div>
  );
};

export {ColorPanel}





