import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize,
}

/* eslint-disable max-len */
class ArrowDownIcon extends PureComponent<Props, {}> {
    render() {
        return (
            <Icon
                viewBox="0 0 8 4"
                {...this.props}
            >
                <path
                    d="M0 0l4 4 4-4"
                    fillRule="evenodd"
                />
            </Icon>
        );
    }
}

export {ArrowDownIcon};
/* eslint-disable max-len */
