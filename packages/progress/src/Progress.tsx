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
    color: 'green' | 'yellow' | 'pulse';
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
        color: PropTypes.oneOf(['green', 'yellow', 'pulse']),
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
            pulse: 'pulse',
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
                    {color === 'pulse' ? (
                        <svg
                            aria-hidden="true"
                            className="cmds-progress__svg"
                            preserveAspectRatio="none"
                            viewBox="0 0 100 4">
                            <defs>
                                <linearGradient id="gradient" x1="100%" y1="0%" x2="0%" y2="0%">
                                    <stop offset="0%" stop-color="#61962b" />
                                    <stop offset="35%" stop-color="#61962b" />
                                    <stop offset="50%" stop-color="#81b245" />
                                    <stop offset="65%" stop-color="#61962b" />
                                    <stop offset="100%" stop-color="#61962b" />
                                </linearGradient>
                            </defs>

                            <pattern id="pattern" x="0" y="0" width="500%" height="100%" patternUnits="userSpaceOnUse">
                                <rect x="-150%" y="0" width="250%" height="100%" fill="url(#gradient)">
                                    <animate
                                        attributeType="XML"
                                        attributeName="x"
                                        from="-150%"
                                        to="50%"
                                        dur="3s"
                                        repeatCount="indefinite"
                                    />
                                </rect>
                                <rect x="-350%" y="0" width="250%" height="100%" fill="url(#gradient)">
                                    <animate
                                        attributeType="XML"
                                        attributeName="x"
                                        from="-350%"
                                        to="-150%"
                                        dur="3s"
                                        repeatCount="indefinite"
                                    />
                                </rect>
                            </pattern>

                            <path className="cmds-progress__path cmds-progress__bg" d={svgPath.line} />
                            <line
                                className="cmds-progress__path cmds-progress__fg"
                                x1="0"
                                x2="100%"
                                y1="0"
                                y2="0"
                                stroke="url(#pattern)"
                                style={progressStyle}
                            />
                        </svg>
                    ) : (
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
                    )}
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
