import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize,
}

const ListIconDeprecated = (props: Props) => {
    return (
        <Icon
            viewBox="0 -1 20 20"
            {...props}
        >
            <path d="M2.008 13.969a1.523 1.523 0 110 3.047 1.523 1.523 0 010-3.047zm16.008 0a1.5 1.5 0 010 3H7a1.5 1.5 0 010-3h11.016zM2.008 7.5a1.523 1.523 0 110 3.047 1.523 1.523 0 010-3.047zm16.008 0a1.5 1.5 0 010 3H7a1.5 1.5 0 010-3h11.016zM2.008.984a1.523 1.523 0 110 3.047 1.523 1.523 0 010-3.047zm16.008 0a1.5 1.5 0 010 3H7a1.5 1.5 0 010-3h11.016z" />
        </Icon>
    );
}

export {ListIconDeprecated};
