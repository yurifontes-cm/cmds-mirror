import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize,
}

/* eslint-disable max-len */
class AddIcon extends PureComponent<Props, {}> {
    render() {
        return (
            <Icon
                {...this.props}
                viewBox="0 0 24 24"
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
                    <path d="M12 5v14M5 12h14" />
                </svg>
            </Icon>
        );
    }
}

export {AddIcon};
/* eslint-disable max-len */
