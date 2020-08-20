import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Progress.scss';

const reversePercent = (percent: number): number => {
    return 100 - percent;
};

interface Props {
    actionSlot?: React.ReactNode | React.ReactNode[];
    appearance: 'line' | 'line-top';
    children?: React.ReactNode | React.ReactNode[];
    color: 'green' | 'yellow';
    descriptionSlot?: React.ReactNode | React.ReactNode[];
    percent: number;
    percentSlot?: React.ReactNode | React.ReactNode[];
    stepMax: number;
    stepNow?: number;
}

/**
 * ## Accessibility
 *
 * The progress bar will contain ARIA attributes to indicate the application is making progress toward completing the requested action.
 *
 * If the text is provided, the screenreader will announce the updates of the text.
 */
class Progress extends PureComponent<Props> {
    static propTypes = {
        /** Adds actions on the right side underneath the progress bar */
        actionSlot: PropTypes.node,
        /** Adds styling to the component. */
        appearance: PropTypes.oneOf(['line', 'line-top']),
        /** (Deprecated - use descriptionSlot) Content that displays above the component. */
        children: PropTypes.node,
        /** Specifies the color of the progress bar. */
        color: PropTypes.oneOf(['green', 'yellow']),
        /** Content that displays above the component. */
        descriptionSlot: PropTypes.node,
        /** Specifies the percentage of the progress bar, out of 100%. */
        percent: PropTypes.number.isRequired,
        /** Content that displays percent related text on the left side underneath the progress bar */
        percentSlot: PropTypes.node,
        /** Adds the maximum number of increments in the component. */
        stepMax: PropTypes.number,
        /** Adds the value of the current increment. */
        stepNow: PropTypes.number,
    };

    static defaultProps = {
        appearance: 'line',
        color: 'green',
        percent: 0,
        stepMax: 100,
    };

    render() {
        const {
            actionSlot,
            appearance,
            children,
            color,
            descriptionSlot,
            percentSlot,
            percent,
            stepMax,
            stepNow,
            ...props
        } = this.props;

        const appearanceTypes = {
            line: 'line',
            'line-top': 'line-top',
        };

        const appearanceType = appearanceTypes[appearance];

        const colorTypes = {
            green: 'green',
            yellow: 'yellow',
        };

        const colorType = colorTypes[color];

        const classList = classNames({
            'cmds-progress': true,
            [`cmds-progress--${appearanceType}`]: appearanceType,
            [`cmds-progress--${color}`]: colorType,
        });

        const svgPath = {
            line: 'M 0,2 L 100,2',
        };

        const progressStyle = {
            strokeDashoffset: reversePercent(percent),
        };

        return (
            <div {...props} className={classList}>
                {(children || descriptionSlot) && appearance !== 'line-top' && (
                    <div aria-live="polite" className="cmds-progress__heading">
                        {children}
                        {descriptionSlot}
                    </div>
                )}
                <div
                    aria-valuemax={stepMax}
                    aria-valuemin={0}
                    aria-valuenow={stepNow || percent}
                    className="cmds-progress__bar"
                    role="progressbar">
                    <svg
                        aria-hidden="true"
                        className="cmds-progress__svg"
                        preserveAspectRatio="none"
                        viewBox="0 0 100 4">
                        <path className="cmds-progress__path cmds-progress__bg" d={svgPath.line} />
                        <path
                            className="cmds-progress__path cmds-progress__fg"
                            d={svgPath.line}
                            style={progressStyle}
                        />
                    </svg>
                </div>
                {(percentSlot || actionSlot) && appearance !== 'line-top' && (
                    <div className="cmds-progress__details cmds-g-layout-pinned">
                        {percentSlot && <div className="cmds-progress__percent-slot">{percentSlot}</div>}
                        {actionSlot && <div className="cmds-progress__action-slot">{actionSlot}</div>}
                    </div>
                )}
            </div>
        );
    }
}

export {Progress};
