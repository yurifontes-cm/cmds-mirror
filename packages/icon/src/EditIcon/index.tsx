import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}
/* eslint-disable max-len */
class EditIcon extends PureComponent<Props, {}> {
    render() {
        const {color = 'currentColor'} = this.props;

        return (
            <Icon fill="none" viewBox="0 0 24 24" {...this.props}>
                <path
                    d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"
                    stroke={color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </Icon>
        );
    }
}

export {EditIcon};
/* eslint-disable max-len */
