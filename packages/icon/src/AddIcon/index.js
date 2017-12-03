import React, {PureComponent} from 'react';
import {Icon} from '../Icon';

/* eslint-disable max-len */
class AddIcon extends PureComponent {
    render() {
        return (
            <Icon {...this.props}
                viewBox="0 0 10 10"
            >
                <path d="M10 4H6V0H4v4H0v2h4v4h2V6h4V4z" />
            </Icon>
        );
    }
}

export {AddIcon};
/* eslint-disable max-len */
