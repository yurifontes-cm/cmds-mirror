import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Progress.scss';
import {PulsingBar} from './PulsingBar';

const reversePercent = (percent: number): number => {
    return 100 - percent;
};

const pulseColor: {[color: string]: {light: string; dark: string}} = {
    green: {
        light: '#81b245',
        dark: '#61962b',
    },
};

interface ProgressTheme {
    trackColor: string;
    backgroundColor: string;
    strokeWidth?: string;
    borderRadius?: string;
}

interface Props {
    actionSlot?: React.ReactNode | React.ReactNode[];
    ariaLabel?: string;
    appearance: 'line' | 'line-top';
    color: 'green' | 'yellow';
    descriptionSlot?: React.ReactNode | React.ReactNode[];
    id?: string;
    isPulsing?: boolean;
    percent: number;
    percentSlot?: React.ReactNode | React.ReactNode[];
    speed?: 'slow' | 'base' | 'fast' | 'instant';
    stepMax: number;
    stepNow?: number;
    theme?: ProgressTheme;
    version?: 'legacy' | 'current' | 'next';
    qaOverride?: string;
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
        /** Adds actions on the right side underneath the progress bar. */
        actionSlot: PropTypes.node,
        /** Adds styling to the component. */
        appearance: PropTypes.oneOf(['line', 'line-top']),
        /** Adds an accessible name to the progress bar. */
        ariaLabel: PropTypes.string,
        /** (Deprecated - use descriptionSlot) Content that displays above the component. */
        children: PropTypes.node,
        /** Specifies the color of the progress bar. */
        color: PropTypes.oneOf(['green', 'yellow']),
        /** Content that displays above the component. */
        descriptionSlot: PropTypes.node,
        /** A unique identifier used for testing. */
        id: PropTypes.string,
        /** Add a pulsing animation to the bar. */
        isPulsing: PropTypes.bool,
        /** Specifies the percentage of the progress bar, out of 100%. */
        percent: PropTypes.number.isRequired,
        /** Content that displays percent related text on the left side underneath the progress bar */
        percentSlot: PropTypes.node,
        /** Custom qa hook */
        qaOverride: PropTypes.string,
        /** Adds transition-duration to the progress bar. */
        speed: PropTypes.oneOf(['slow', 'base', 'fast', 'instant']),
        /** Adds the maximum number of increments in the component. */
        stepMax: PropTypes.number,
        /** Adds the value of the current increment. */
        stepNow: PropTypes.number,
        /**
         * Allows setting theme for trackColor, backgroundColor, stroke width, and border-radius.
         */
        theme: PropTypes.shape({
            trackColor: PropTypes.string,
            backgroundColor: PropTypes.string,
            strokeWidth: PropTypes.string,
            borderRadius: PropTypes.string,
        }),
        /**
         * Provides a way to manage visual breaking changes.
         */
        version: PropTypes.oneOf(['legacy', 'current', 'next']),
    };

    static defaultProps = {
        appearance: 'line',
        color: 'green',
        percent: 0,
        speed: 'base',
        stepMax: 100,
    };

    render() {
        const {
            actionSlot,
            ariaLabel,
            appearance,
            children,
            color,
            descriptionSlot,
            id,
            isPulsing,
            percentSlot,
            percent,
            qaOverride,
            speed,
            stepMax,
            stepNow,
            theme = {},
            version = 'current',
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

        const showPulsingBar = isPulsing && pulseColor[colorType];

        const classList = classNames({
            'cmds-progress': true,
            [`cmds-progress--version-${version}`]: true,
            [`cmds-progress--speed-${speed}`]: true,
            [`cmds-progress--${appearanceType}`]: appearanceType,
            [`cmds-progress--${color}`]: colorType && !showPulsingBar,
        });

        const svgPath = {
            line: 'M 0,2 L 100,2',
        };

        const {trackColor, backgroundColor, strokeWidth, borderRadius} = theme as ProgressTheme;

        const customThemeStroke = trackColor
            ? {
                  stroke: trackColor,
                  strokeWidth,
              }
            : {};

        const progressStyle = {
            strokeDashoffset: reversePercent(percent),
            ...customThemeStroke,
        };

        // Display a warning message if children is provided
        if (children) {
            console.warn(
                'CMDS Warning: The `children` is deprecated and it will be removed anytime soon. Please use `descriptionSlot` instead.'
            );
        }

        return (
            <div {...props} className={classList}>
                {(children || descriptionSlot) && appearance !== 'line-top' && (
                    <div aria-live="polite" className="cmds-progress__heading">
                        {children}
                        {descriptionSlot}
                    </div>
                )}
                <div
                    aria-label={ariaLabel}
                    aria-valuemax={stepMax}
                    aria-valuemin={0}
                    aria-valuenow={stepNow || percent}
                    className={classNames({
                        'cmds-progress__bar': true,
                        [`qa-progress-bar-${id}`]: !qaOverride,
                        [`qa-${qaOverride}`]: qaOverride,
                    })}
                    role="progressbar">
                    {showPulsingBar ? (
                        <PulsingBar
                            progressStyle={progressStyle}
                            line={svgPath.line}
                            pulseColor={pulseColor[colorType]}
                        />
                    ) : (
                        <svg
                            aria-hidden="true"
                            className="cmds-progress__svg"
                            preserveAspectRatio="none"
                            style={{borderRadius}}
                            viewBox="0 0 100 4">
                            <path
                                style={{
                                    stroke: backgroundColor,
                                    strokeWidth,
                                }}
                                className="cmds-progress__path cmds-progress__bg"
                                d={svgPath.line}
                            />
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
