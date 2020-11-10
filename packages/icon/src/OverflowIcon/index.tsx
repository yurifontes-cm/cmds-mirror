import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

class OverflowIcon extends PureComponent<Props, {}> {
    render() {
        return (
            <Icon color="none" viewBox="0 0 24 24" {...this.props}>
                <circle
                    cx="12"
                    cy="12"
                    r="1"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <circle
                    cx="12"
                    cy="5"
                    r="1"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <circle
                    cx="12"
                    cy="19"
                    r="1"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </Icon>
        );
    }
}

export {OverflowIcon};
