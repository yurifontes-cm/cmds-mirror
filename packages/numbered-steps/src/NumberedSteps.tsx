import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {Spacing} from '@cmds/spacing';
import {TickIcon} from '@cmds/icon';
import './NumberedSteps.scss';

interface NumberedStepsProps {
    status?: 'completed' | 'active';
    step: number;
    title?: string;
    children?: React.ReactNode | string;
}

/**
 * NumberedSteps component adds the counter (1, 2, 3 etc) beside each section.
 * The style of the counter will be different depending on its status.
 * Also the counter will be ticked when it has the completed status.
 */

const NumberedSteps = (props: NumberedStepsProps) => {
    const {title, children} = props;

    return (
        <section className="cmds-steps">
            <div className="cmds-steps__step">
                <TickIcon isActive={true} size="28" />
            </div>
            <div className="cmds-steps__content">
                <h1 className="cmds-steps__title">{title}</h1>
                <div>{children}</div>
            </div>
        </section>
    );
};

// NumberedSteps.propTypes = {
//     children: PropTypes.node,
// };

// NumberedSteps.defaultProps = {
//     someProp: 'yep',
// };

export {NumberedSteps};
