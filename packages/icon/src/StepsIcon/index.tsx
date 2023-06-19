import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {BaseIconProps} from '../Icon';
import './StepsIcon.scss';

interface Props extends BaseIconProps {
    isActive?: boolean;
    step: number;
}

const StepsIcon = ({step, isActive}: Props) => {
    const classes = classNames(
        {
            'cmds-icon-step--active': isActive,
        },
        'cmds-icon-step cmds-icon cmds-icon--size-28'
    );

    return <div className={classes}>{step}</div>;
}

export {StepsIcon};
