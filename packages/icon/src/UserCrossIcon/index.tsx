import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

/* eslint-disable max-len */
class UserCrossIcon extends PureComponent<Props, {}> {
    render() {
        return (
            <Icon viewBox="0 0 24 24" {...this.props}>
                <svg stroke="currentColor" strokeWidth="2" fill="none">
                    <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M8.5 11a4 4 0 100-8 4 4 0 000 8zM18 8l5 5M23 8l-5 5" />
                </svg>
            </Icon>
        );
    }
}

export {UserCrossIcon};
/* eslint-disable max-len */
