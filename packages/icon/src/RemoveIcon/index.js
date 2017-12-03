import React, {PureComponent} from 'react';
import {Icon} from '../Icon';

/* eslint-disable max-len */
class RemoveIcon extends PureComponent {
    render() {
        return (
            <Icon viewBox="0 0 10 10"
                {...this.props}
            >
                <path d="M1 4h8v2H1z" />
            </Icon>
        );
    }
}

export {RemoveIcon};
/* eslint-disable max-len */
