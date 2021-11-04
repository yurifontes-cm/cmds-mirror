import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
    color?: string;
}

/* eslint-disable max-len */
class SendIcon extends PureComponent<Props, {}> {
    render() {
        const {color = 'currentColor'} = this.props;

        return (
            <Icon
                viewBox="0 0 24 24"
                {...this.props}
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke={color}>
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </Icon>
        );
    }
}

export {SendIcon};
/* eslint-disable max-len */
