import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

const RemoveIcon = (props: Props) => {
    return (
        <Icon viewBox="0 0 10 10" {...props}>
            <path d="M1 4h8v2H1z" />
        </Icon>
    );
}

export {RemoveIcon};
