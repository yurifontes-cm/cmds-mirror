import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
    color?: string;
}

/* eslint-disable max-len */
class ManageTextIcon extends PureComponent<Props> {
    render() {
        const {color = 'currentColor'} = this.props;

        return (
            <Icon
                viewBox="0 0 24 24"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                {...this.props}
                fill="none"
            >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
            </Icon>
        );
    }
}

export {ManageTextIcon};
/* eslint-disable max-len */
