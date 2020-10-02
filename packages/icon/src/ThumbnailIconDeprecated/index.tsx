import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize,
}

/* eslint-disable max-len */
class ThumbnailIconDeprecated extends PureComponent<Props, {}> {
    render() {
        return (
            <Icon
                viewBox="0 0 20 20"
                {...this.props}
            >
                <path d="M18.11 11.078c.776 0 1.406.63 1.406 1.406v5.625c0 .777-.63 1.407-1.407 1.407h-5.625c-.776 0-1.406-.63-1.406-1.407v-5.625c0-.776.63-1.406 1.406-1.406h5.625zm-10.594 0c.776 0 1.406.63 1.406 1.406v5.625c0 .777-.63 1.407-1.406 1.407H1.89c-.777 0-1.407-.63-1.407-1.407v-5.625c0-.776.63-1.406 1.407-1.406h5.625zM18.109.484c.777 0 1.407.63 1.407 1.407v5.625c0 .776-.63 1.406-1.407 1.406h-5.625c-.776 0-1.406-.63-1.406-1.406V1.89c0-.777.63-1.407 1.406-1.407h5.625zm-10.593 0c.776 0 1.406.63 1.406 1.407v5.625c0 .776-.63 1.406-1.406 1.406H1.89c-.777 0-1.407-.63-1.407-1.406V1.89c0-.777.63-1.407 1.407-1.407h5.625z" />
            </Icon>
        );
    }
}

export {ThumbnailIconDeprecated};
/* eslint-disable max-len */
