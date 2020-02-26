import React, {forwardRef} from 'react';
import {InputRaw, Props} from './InputRaw';

const WrappedInput = ({forwardedRef, ...props}: Props) => {
    return <InputRaw forwardedRef={forwardedRef} {...props} />;
};

export const Input = forwardRef<string, Props>((props, ref) => {
    return <WrappedInput forwardedRef={ref as any} {...props} />;
});
