import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}
/* eslint-disable max-len */
class FilterIcon extends PureComponent<Props, {}> {
    render() {
        const {color = 'currentColor'} = this.props;

        return (
            <Icon
                fill="none"
                viewBox="0 -2 24 22"
                stroke={color}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{display: 'block'}}
                {...this.props}
            >
                <path d="M17.3332 0.5H0.666504L7.33317 8.38333V13.8333L10.6665 15.5V8.38333L17.3332 0.5Z" />
            </Icon>
        );
    }
}

export {FilterIcon};
/* eslint-disable max-len */
