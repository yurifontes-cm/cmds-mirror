import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}
/* eslint-disable max-len */
class ExternalLinkIcon extends PureComponent<Props, {}> {
    render() {
        return (
            <Icon color="none" viewBox="0 0 24 24" {...this.props}>
                <path
                    d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </Icon>
        );
    }
}

export {ExternalLinkIcon};
/* eslint-disable max-len */
