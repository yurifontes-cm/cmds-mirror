import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

const CloseIcon = ({color = 'currentColor', ...rest}: Props) => {
    return (
        <Icon fill="none" viewBox="0 0 24 24" {...rest}>
            <path
                d="M18 6L6 18M6 6l12 12"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Icon>
    );
}

export {CloseIcon};
