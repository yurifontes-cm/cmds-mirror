import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

const LineTickIcon = ({color = 'currentColor', ...rest}: Props) => {

    return (
        <Icon
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
            {...rest}
            fill="none"
    >
        <polyline points="20 6 9 17 4 12" />
    </Icon>

    );

}

export {LineTickIcon};
