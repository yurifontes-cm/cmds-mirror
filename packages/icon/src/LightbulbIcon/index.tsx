import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}
/* eslint-disable max-len */
class LightbulbIcon extends PureComponent<Props, {}> {
    render() {
        const {color = 'currentColor'} = this.props;

        return (
            <Icon fill="none" viewBox="0 0 24 24" {...this.props}>
                <path
                    stroke={color}
                    strokeWidth="2"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.3249 3.04689C14.9249 2.59689 17.9999 5.44689 17.9999 8.97189C17.9999 10.6219 17.3249 12.0469 16.2749 13.2469C15.4499 14.0719 14.9999 15.3469 14.9999 16.5469V19H8.99987V16.5469C8.99987 15.2719 8.54987 14.0719 7.64987 13.1719C6.44987 11.8969 5.77487 10.0219 6.07487 8.07189C6.52487 5.44689 8.69987 3.34689 11.3249 3.04689Z"
                    />
                <path
                    stroke={color}
                    strokeWidth="2"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 20C14 21.1333 13.1333 22 12 22C10.8667 22 10 21.1333 10 20"
                    />
                <path
                    stroke={color}
                    strokeWidth="2"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 9H1"
                    />
                <path
                    stroke={color}
                    strokeWidth="2"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 9H23"
                    />
                <path
                    stroke={color}
                    strokeWidth="2"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.41421 3.41421L3 2"
                    />
                <path
                    stroke={color}
                    strokeWidth="2"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5858 3.41421L21 2"
                    />
                <path
                    stroke={color}
                    strokeWidth="2"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.41421 14.5858L3 16"
                    />
                <path
                    stroke={color}
                    strokeWidth="2"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5858 14.5858L21 16"
                    />
            </Icon>
        );
    }
}

export {LightbulbIcon};
/* eslint-disable max-len */
