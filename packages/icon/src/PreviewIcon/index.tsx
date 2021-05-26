import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}
/* eslint-disable max-len */
class PreviewIcon extends PureComponent<Props, {}> {
    render() {
        const {color = 'currentColor'} = this.props;

        return (
            <Icon fill="none" viewBox="0 0 24 24" {...this.props}>
                <rect
                    x="2"
                    y="3"
                    width="20"
                    height="14"
                    rx="2"
                    ry="2"
                    stroke={color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M8 21h8M12 17v4"
                    stroke={color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </Icon>
        );
    }
}

export {PreviewIcon};
/* eslint-disable max-len */
