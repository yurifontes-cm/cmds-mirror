import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize,
}

/* eslint-disable max-len */
class ArrowRightCircleIcon extends PureComponent<Props, {}> {
    render() {

        const {color = 'currentColor'} = this.props;

        return (
            <Icon
                viewBox="0 0 20 20"
                fill="none"
                {...this.props}
            >
                <path
                    d="M9.99999 18.3334C14.6024 18.3334 18.3333 14.6025 18.3333 10.0001C18.3333 5.39771 14.6024 1.66675 9.99999 1.66675C5.39762 1.66675 1.66666 5.39771 1.66666 10.0001C1.66666 14.6025 5.39762 18.3334 9.99999 18.3334Z"
                    stroke={color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
            />
            <path d="M10 13.3334L13.3333 10.0001L10 6.66675" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6.66666 10H13.3333" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </Icon>
        );
    }
}

export {ArrowRightCircleIcon};
/* eslint-disable max-len */
