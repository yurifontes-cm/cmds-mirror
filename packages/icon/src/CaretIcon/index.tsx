import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

/* eslint-disable max-len */
class CaretIcon extends PureComponent<Props, {}> {
    render() {
        return (
            <Icon viewBox="0 0 10 14" {...this.props}>
                <path
                    d="M4.95 4.07L2.12 1.244c-.39-.39-1.023-.39-1.413 0-.39.39-.39 1.024 0 1.414L3.95 5.9c.187.187.44.292.707.292h.585c.266 0 .52-.105.708-.292l3.242-3.243c.39-.39.39-1.024 0-1.414-.39-.39-1.024-.39-1.414 0L4.95 4.07z"
                    fillRule="evenodd"
                    transform="translate(0 4)"
                />
            </Icon>
        );
    }
}

export {CaretIcon};
/* eslint-disable max-len */
