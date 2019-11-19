import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    active?: boolean;
    step: number;
}

class StepsIcon extends PureComponent<Props, {}> {
    render() {
        const {step, active} = this.props;

        const classes = classNames(
            {
                'cmds-icon-step--active': active,
            },
            'cmds-icon-step cmds-icon cmds-icon--size-28'
        );

        return <div className={classes}>{step}</div>;
    }
}

export {StepsIcon};
