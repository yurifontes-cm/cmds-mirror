import {useState, useEffect, useCallback, useRef} from 'react';
import {useEventCallback} from '@cm-utils/use-event-callback';
import {hexToHsva, hsvaToHex} from '@cm-utils/hsva-conversion';
import {equalColorObjects, isEqualHex} from './colorHelpers';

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
    a: number;
}

const convertFromHsva = ({h, s, v, a}: convertFromHsvaProps) => hsvaToHex({h, s, v, a});

export function useColorConversion(
    color: string,
    onChange?: (color: string) => void
): [HsvaColor, (color: Partial<HsvaColor>) => void] {
    const onChangeCallback = useEventCallback<string>(onChange);

    const [hsva, updateHsva] = useState<HsvaColor>(() => hexToHsva(color));

    const cache = useRef({color, hsva});

    useEffect(() => {
        if (!isEqualHex(color, cache.current.color)) {
            const newHsva = hexToHsva(color);

            cache.current = {hsva: newHsva, color};
            updateHsva(newHsva);
        }
    }, [color]);

    useEffect(() => {
        let newColor;

        if (
            !equalColorObjects(hsva, cache.current.hsva) &&
            !isEqualHex((newColor = convertFromHsva(hsva)), cache.current.color)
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
