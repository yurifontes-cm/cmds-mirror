import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

const BackIcon = ({color = 'currentColor', ...rest}: Props) => {
    return (
        <Icon fill="none" viewBox="0 0 24 24" {...rest}>
            <path
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 12H5M12 19l-7-7 7-7"
            />
        </Icon>
    );
}

export {BackIcon};
