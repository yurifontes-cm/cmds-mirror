import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
    color?: string;
}

/* eslint-disable max-len */
class MoveUnsubscribeIcon extends PureComponent<Props> {
    render() {
        const {color = 'currentColor'} = this.props;

        return (
            <Icon
                viewBox="0 0 24 24"
                {...this.props}
                fill="none"
            >
                <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M8.5 11a4 4 0 100-8 4 4 0 000 8zM18 8l5 5M23 8l-5 5" stroke={color} strokeWidth="2" />
            </Icon>
        );
    }
}

export {MoveUnsubscribeIcon};
/* eslint-disable max-len */
