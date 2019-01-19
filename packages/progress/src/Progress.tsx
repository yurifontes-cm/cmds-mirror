import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Progress.scss';

const reversePercent = (percent: number): number => {
    return 100 - percent;
};

interface Props {
    appearance: 'line' | 'line-top';
    children?: React.ReactElement<HTMLFormElement>[] | React.ReactElement<HTMLFormElement> | JSX.Element | JSX.Element[];
    className?: string;
    color: 'green';
    percent: number;
    stepMax: number;
    stepNow?: number;
    text?: string;
}

/**
 * The progress displaying the current progress of an operation flow.
 *
 * ## Accessibility
 *
 * The progress bar will contain ARIA attributes to indicate the application is making progress toward completing the requested action.
 *
 * If the text is provided, the screenreader will announce the updates of the text.
 */
class Progress extends PureComponent<Props> {
    static propTypes = {
        /** Adds a base styling to the progress bar */
        appearance: PropTypes.oneOf(['line', 'line-top']),
        /** Progress accepts children. */
        children: PropTypes.node,
        /** Allows you to extend the classes. */
        className: PropTypes.string,
        /** Adds a color to the progress bar */
        color: PropTypes.oneOf(['green']),
        /** Update the percentage of the progress bar. It should be based on 100%. */
        percent: PropTypes.number.isRequired,
        /** Adds the max number of steps. */
        stepMax: PropTypes.number,
        /** Adds the current step. */
        stepNow: PropTypes.number,
        /** Adds a text above the progress bar */
        text: PropTypes.string
    };

    static defaultProps = {
        appearance: 'line',
        color: 'green',
        percent: 0,
        stepMax: 100
    };

    render() {
        const {appearance, children, className, color, percent, stepMax, stepNow, text, ...props} = this.props;

        const appearanceTypes = {
            line: 'line',
            'line-top': 'line-top'
        };

        const appearanceType = appearanceTypes[appearance];

        const colorTypes = {
            green: 'green'
        };

        const colorType = colorTypes[color];

        const classList = classNames(
            {
                'cmds-progress': true,
                [`cmds-progress--${appearanceType}`]: appearanceType,
                [`cmds-progress--${color}`]: colorType
            },
            className
        );

        const svgPath = {
            line: 'M 0,2 L 100,2'
        };

        const progressStyle = {
            strokeDashoffset: reversePercent(percent)
        };

        return (
            <div {...props} className={classList}>
                {children && (
                    <div aria-live="polite" className="cmds-progress__heading">
                        {children}
                    </div>
                )}
                <div
                    aria-valuemax={stepMax}
                    aria-valuemin={0}
                    aria-valuenow={stepNow || percent}
                    className="cmds-progress__bar"
                    role="progressbar"
                >
                    <svg aria-hidden="true" className="cmds-progress__svg" preserveAspectRatio="none" viewBox="0 0 100 4">
                        <path className="cmds-progress__path cmds-progress__bg" d={svgPath.line} />
                        <path className="cmds-progress__path cmds-progress__fg" d={svgPath.line} style={progressStyle} />
                    </svg>
                </div>
            </div>
        );
    }
}

export {Progress};
