import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize,
}

/* eslint-disable max-len */
class ThumbnailIcon extends PureComponent<Props, {}> {
    render() {
        return (
            <Icon
                viewBox="0 0 24 24"
                {...this.props}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                    <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />
                </svg>
            </Icon>
        );
    }
}

export {ThumbnailIcon};
/* eslint-disable max-len */
