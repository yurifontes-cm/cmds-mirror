import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}
/* eslint-disable max-len */
class LineTickIcon extends PureComponent<Props, {}> {
    render() {
        const {color = 'currentColor'} = this.props;

        return (
            <Icon
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
                {...this.props}
                fill="none"
        >
            <polyline points="20 6 9 17 4 12" />
        </Icon>

        );
    }
}

export {LineTickIcon};
/* eslint-disable max-len */
