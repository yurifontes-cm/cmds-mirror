import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

/* eslint-disable max-len */
class GlobeIcon extends PureComponent<Props, {}> {
    render() {
        const {color = 'currentColor'} = this.props;

        return (
            <Icon
                viewBox="0 0 24 24" stroke={color} strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round" {...this.props} fill="none">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
            </Icon>
        );
    }
}

export {GlobeIcon};
/* eslint-disable max-len */
