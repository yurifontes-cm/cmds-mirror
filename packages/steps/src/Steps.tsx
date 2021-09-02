import React, {forwardRef} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {TickIcon, StepsIcon} from '@cmds/icon';
import './Steps.scss';

interface StepsProps {
    /** Adds styling to the Step based on status. */
    status: 'completed' | 'active' | 'inactive';
    /** The Step number. */
    step: number;
    /** A title for the Step. */
    title: string | React.ReactNode;
    /** Contents of the Step. */
    children?: React.ReactNode | string;
    /** Allow overriding the default spacing */
    spacing?: 'none' | 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'x-large' | 'xx-large';
    /**
     * Sets the theme for the component.
     */
    theme?: 'light' | 'dark';
}

enum Statuses {
    Completed = 'completed',
    Active = 'active',
}

const stepIcon = (status: string, step: number) => {
    if (status === Statuses.Completed) {
        return <TickIcon isActive={true} size="28" />;
    } else if (status === Statuses.Active) {
        return <StepsIcon step={step} isActive={true} />;
    }

    return <StepsIcon step={step} />;
};

const Steps = forwardRef<HTMLDivElement, StepsProps>(
    ({step, spacing = 'large', status = 'inactive', title, children, theme = 'light'}: StepsProps, ref) => {
        const stepsClassList = classNames({
            'cmds-steps': true,
            [`cmds-steps--${status}`]: status,
            [`cmds-steps--spacing-${spacing}`]: spacing,
            [`cmds-steps--theme-${theme}`]: theme,
        });

        return (
            <section ref={ref} className={stepsClassList}>
                <div className="cmds-steps__step">{stepIcon(status, step)}</div>
                <div className="cmds-steps__inner">
                    {title && <h1 className="cmds-steps__title">{title}</h1>}
                    {status === 'inactive' || <div className="cmds-steps__content">{children}</div>}
                </div>
            </section>
        );
    }
);

export {Steps};
