import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
    color?: string;
}

/* eslint-disable max-len */
class ClockIcon extends PureComponent<Props> {
    render() {
        const {color = 'currentColor'} = this.props;

        return (
            <Icon
                viewBox="0 0 24 24"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                {...this.props}
                fill="none"
                stroke={color}
            >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
            </Icon>
        );
    }
}

export {ClockIcon};
/* eslint-disable max-len */
