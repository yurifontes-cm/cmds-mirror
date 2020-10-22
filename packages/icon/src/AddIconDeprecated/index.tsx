import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize,
}

/* eslint-disable max-len */
class AddIconDeprecated extends PureComponent<Props, {}> {
    render() {
        return (
            <Icon
                {...this.props}
                viewBox="0 0 10 10"
            >
                <path d="M10 4H6V0H4v4H0v2h4v4h2V6h4V4z" />
            </Icon>
        );
    }
}

export {AddIconDeprecated};
/* eslint-disable max-len */
