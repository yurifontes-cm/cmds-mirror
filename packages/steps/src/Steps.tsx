import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {Spacing} from '@cmds/spacing';
import {TickIcon, StepsIcon} from '@cmds/icon';
import './Steps.scss';

interface StepsProps {
    /** Displays the different StepsIcon. */
    status: 'completed' | 'active' | 'inactive';
    /** Displays the number in the StepsIcon. */
    step: number;
    /** Adds the title. */
    title: string;
    /** Adds the children elements. */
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
                        <Spacing outsideSize="medium">
                            <h1 className="cmds-steps__title">{title}</h1>
                        </Spacing>
                    )}
                    {status === 'inactive' || (
                        <Spacing outsideSize="x-large">
                            <div className="cmds-steps__content">{children}</div>
                        </Spacing>
                    )}
                </div>
            </section>
        );
    }
};

export {Steps};
