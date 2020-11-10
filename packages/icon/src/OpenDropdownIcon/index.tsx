import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

/* eslint-disable max-len */
class OpenDropdownIcon extends PureComponent<Props, {}> {
    render() {
        return (
            <Icon color="none" viewBox="0 0 24 24" {...this.props}>
                <path
                    d="M6 9l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </Icon>
        );
    }
}

export {OpenDropdownIcon};
/* eslint-disable max-len */
