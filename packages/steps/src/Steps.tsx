import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {Spacing} from '@cmds/spacing';
import {TickIcon} from '@cmds/icon';
import './Steps.scss';

interface StepsProps {
    status?: 'completed' | 'active';
    step: number;
    title?: string;
    children?: React.ReactNode | string;
}

/**
 * Steps component adds the counter (1, 2, 3 etc) beside each section.
 * The style of the counter will be different depending on its status.
 * Also the counter will be ticked when it has the completed status.
 */

const Steps = (props: StepsProps) => {
    const {step, title, children} = props;

    const stepIcon = (status) => {
        if (status === 'completed') {
            <TickIcon isActive={true} size="28" />;
        }
    };

    return (
        <section className="cmds-steps">
            <div className="cmds-steps__step">{stepIcon(status, step)}</div>
            <div className="cmds-steps__content">
                <Spacing outsideSize="medium">
                    <h1 className="cmds-steps__title">{title}</h1>
                </Spacing>
                <Spacing outsideSize="x-large">{children}</Spacing>
            </div>
        </section>
    );
};

// Steps.propTypes = {
//     children: PropTypes.node,
// };

// Steps.defaultProps = {
//     someProp: 'yep',
// };

export {Steps};
