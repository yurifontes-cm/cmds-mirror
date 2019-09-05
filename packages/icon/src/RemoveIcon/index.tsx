import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

/* eslint-disable max-len */
class RemoveIcon extends PureComponent<Props, {}> {
    render() {
        return (
            <Icon viewBox="0 0 10 10" {...this.props}>
                <path d="M1 4h8v2H1z" />
            </Icon>
        );
    }
}

export {RemoveIcon};
/* eslint-disable max-len */
