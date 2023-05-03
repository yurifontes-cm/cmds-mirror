import {useState, useEffect, useCallback, useRef} from 'react';
import {useEventCallback} from '@cm-utils/use-event-callback';
import {hsvaToHex, hexToHsva} from './utils/convert';
import {equalColorObjects} from './utils/compare';

export interface HsvColor {
  h: number;
  s: number;
  v: number;
}

export interface HsvaColor extends HsvColor {
  a: number;
}

interface convertFromHsvaProps {
  h: number;
  s: number;
  v: number;
}

const convertFromHsva = ({h, s, v}: convertFromHsvaProps) => hsvaToHex({h, s, v, a: 1});

const isHexEqual = (first: string, second: string): boolean => {
  return first.toLowerCase() === second.toLowerCase();
}

export function useColorConversion(
  color: string,
  onChange?: (color: string) => void
): [HsvaColor, (color: Partial<HsvaColor>) => void] {

  const onChangeCallback = useEventCallback<string>(onChange);

  const [hsva, updateHsva] = useState<HsvaColor>(() => hexToHsva(color));

  const cache = useRef({color, hsva});

  useEffect(() => {
    if (!isHexEqual(color, cache.current.color)) {
      const newHsva = hexToHsva(color);

      cache.current = {hsva: newHsva, color};
      updateHsva(newHsva);
    }
  }, [color]);

  useEffect(() => {
    let newColor;

    if (
      !equalColorObjects(hsva, cache.current.hsva) &&
      !isHexEqual((newColor = convertFromHsva(hsva)), cache.current.color)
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
