import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize,
}

const ArrowDownIcon = (props: Props) => {
    return (
        <Icon
            viewBox="0 0 8 4"
            {...props}
        >
            <path
                d="M0 0l4 4 4-4"
                fillRule="evenodd"
            />
        </Icon>
    );
}

export {ArrowDownIcon};
