import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

const OverflowIconDeprecated = (props: Props) => {
    return (
        <Icon viewBox="-6 0 16 16" {...props}>
            <path
                d="M2 12.113a1.512 1.512 0 1 1 0 3.024 1.512 1.512 0 0 1 0-3.024zm0-5.625a1.512 1.512 0 1 1 0 3.024 1.512 1.512 0 0 1 0-3.024zm.018-5.59a1.494 1.494 0 1 1 0 2.989 1.494 1.494 0 0 1 0-2.989z"
                fillRule="evenodd"
            />
        </Icon>
    );
};

export {OverflowIconDeprecated};
