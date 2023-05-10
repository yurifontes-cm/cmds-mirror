import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

const AddIcon = ({color = 'currentColor', ...rest}: Props) => {
    return (
        <Icon viewBox="0 0 24 24" {...rest}>
            <path
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 5v14M5 12h14"
            />
        </Icon>
    );
}

export {AddIcon};
/* eslint-disable max-len */
