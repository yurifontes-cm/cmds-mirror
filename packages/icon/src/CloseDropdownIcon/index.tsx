import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

const CloseDropdownIcon = ({color = 'currentColor', ...rest}: Props) => {
    return (
        <Icon fill="none" viewBox="0 0 24 24" {...rest}>
            <path
                d="M18 15l-6-6-6 6"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Icon>
    );
}

export {CloseDropdownIcon};
