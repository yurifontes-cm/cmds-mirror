import {useState, useEffect, useCallback, useRef} from 'react';
import {AnyColor, HsvaColor} from '../types';
import {equalColorObjects} from '../utils/compare';
import {useEventCallback} from './useEventCallback';
import {equalHex} from '../utils/compare';
import {hexToHsva, hsvaToHex} from '../utils/convert';

const convertFromHsva = ({h, s, v}) => hsvaToHex({h, s, v, a: 1});

export function useColorConversion<T extends AnyColor>(
  color: T,
  onChange?: (color: T) => void
): [HsvaColor, (color: Partial<HsvaColor>) => void] {

  const onChangeCallback = useEventCallback<T>(onChange);

  const [hsva, updateHsva] = useState<HsvaColor>(() => hexToHsva(color));

  const cache = useRef({color, hsva});

  useEffect(() => {
    if (!equalHex(color, cache.current.color)) {
      const newHsva = hexToHsva(color);

      cache.current = {hsva: newHsva, color};
      updateHsva(newHsva);
    }
  }, [color]);

  useEffect(() => {
    let newColor;

    if (
      !equalColorObjects(hsva, cache.current.hsva) &&
      !equalHex((newColor = convertFromHsva(hsva)), cache.current.color)
    ) {
      cache.current = {hsva, color: newColor};
      onChangeCallback(newColor);
    }
  }, [hsva, onChangeCallback]);

  const handleChange = useCallback((params: Partial<HsvaColor>) => {
    updateHsva((current) => Object.assign({}, current, params));
  }, []);

  return [hsva, handleChange];
}
