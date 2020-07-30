import React, {PureComponent} from 'react';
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
    title: string;
    /** Contents of the Step. */
    children?: React.ReactNode | string;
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

class Steps extends PureComponent<StepsProps, {}> {
    static propTypes = {
        status: PropTypes.oneOf([
            'completed',
            'active',
            'inactive',
        ]),
    };

    static defaultProps = {
        status: 'inactive',
    };

    render() {
        const {step, status, title, children} = this.props;

        const stepsClassList = classNames({
            'cmds-steps': true,
            'cmds-steps--inactive': status === 'inactive' && true,
        });

        return (
            <section className={stepsClassList}>
                <div className="cmds-steps__step">{stepIcon(status, step)}</div>
                <div className="cmds-steps__inner">
                    {title && (
                        <h1 className="cmds-steps__title">{title}</h1>
                    )}
                    {status === 'inactive' || (
                        <div className="cmds-steps__content">{children}</div>
                    )}
                </div>
            </section>
        );
    }
};

export {Steps};
