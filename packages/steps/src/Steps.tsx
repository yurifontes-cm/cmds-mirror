import React, {ReactElement} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {Spacing} from '@cmds/spacing';
import {TickIcon, StepsIcon} from '@cmds/icon';
import './Steps.scss';

interface StepsProps {
    /** Displays the different StepsIcon. */
    status?: 'completed' | 'active';
    /** Displays the number in the StepsIcon. */
    step: number;
    /** Adds the title. */
    title?: string;
    /** Adds the children elements. */
    children?: React.ReactNode | string;
}

/**
 * Steps component adds the counter beside each section.
 * The style of the counter will be different depending on its status.
 * Also the counter will be ticked when it has the completed status.
 */

const Steps = (props: StepsProps) => {
    const {step, status = 'inactive', title, children} = props;

    const stepIcon = (status: string, step: number) => {
        if (status === 'completed') {
            return <TickIcon isActive={true} size="28" />;
        } else if (status === 'active') {
            return <StepsIcon step={step} isActive={true} />;
        }

        return <StepsIcon step={step} />;
    };

    return (
        <section className="cmds-steps">
            <div className="cmds-steps__step">{stepIcon(status, step)}</div>
            <div className="cmds-steps__content">
                {title && (
                    <Spacing outsideSize="medium">
                        <h1 className="cmds-steps__title">{title}</h1>
                    </Spacing>
                )}
                <Spacing outsideSize="x-large">{children}</Spacing>
            </div>
        </section>
    );
};

// Steps.propTypes = {
//     children: PropTypes.node,
// };

// Steps.defaultProps = {
//     status: 'inactive',
// };

export {Steps};
