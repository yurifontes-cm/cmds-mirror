import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

/* eslint-disable max-len */
class AddIcon extends PureComponent<Props, {}> {
    render() {
        return (
            <Icon color="none" viewBox="0 0 24 24" {...this.props}>
                <path
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 5v14M5 12h14"
                />
            </Icon>
        );
    }
}

export {AddIcon};
/* eslint-disable max-len */
