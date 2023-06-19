import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize,
}

const AddIconDeprecated = (props: Props) => {
    return (
        <Icon
            {...props}
            viewBox="0 0 10 10"
        >
            <path d="M10 4H6V0H4v4H0v2h4v4h2V6h4V4z" />
        </Icon>
    );
}

export {AddIconDeprecated};
