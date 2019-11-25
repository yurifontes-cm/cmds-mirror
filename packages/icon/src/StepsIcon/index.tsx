import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {BaseIconProps} from '../Icon';
import './StepsIcon.scss';

interface Props extends BaseIconProps {
    isActive?: boolean;
    step: number;
}

class StepsIcon extends PureComponent<Props, {}> {
    render() {
        const {step, isActive} = this.props;

        const classes = classNames(
            {
                'cmds-icon-step--active': isActive,
            },
            'cmds-icon-step cmds-icon cmds-icon--size-28'
        );

        return <div className={classes}>{step}</div>;
    }
}

export {StepsIcon};
