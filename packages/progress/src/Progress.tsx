import React from 'react';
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

interface ProgressProps {
    /** Adds actions on the right side underneath the progress bar. */
    actionSlot?: React.ReactNode | React.ReactNode[];
    /** Adds an accessible name to the progress bar. */
    ariaLabel?: string;
    /* Deprecated */
    children?: React.ReactNode;
    /** Adds styling to the component. */
    appearance: 'line' | 'line-top';
    /** Specifies the color of the progress bar. */
    color: 'green' | 'yellow';
     /** Content that displays above the component. */
    descriptionSlot?: React.ReactNode | React.ReactNode[];
    /** A unique identifier used for testing. */
    id?: string;
    /** Add a pulsing animation to the bar. */
    isPulsing?: boolean;
    /** Specifies the percentage of the progress bar, out of 100%. */
    percent: number;
    /** Content that displays percent related text on the left side underneath the progress bar */
    percentSlot?: React.ReactNode | React.ReactNode[];
    /** Specifies speed of the transition. */
    speed?: 'slow' | 'base' | 'fast' | 'instant';
    /** Adds the maximum number of increments in the component. */
    stepMax: number;
    /** Adds the value of the current increment. */
    stepNow?: number;
    /**
     * Allows setting theme for trackColor, backgroundColor, stroke width, and border-radius.
     */
    theme?: Partial<ProgressTheme>;
    /** Custom qa hook */
    qaOverride?: string;
}

/**
 * ## Accessibility
 *
 * The progress bar will contain ARIA attributes to indicate the application is making progress toward completing the requested action.
 *
 * If the text is provided, the screenreader will announce the updates of the text.
 */


const Progress = ({
    actionSlot,
    ariaLabel,
    appearance = 'line',
    children,
    color = 'green',
    descriptionSlot,
    id,
    isPulsing,
    percentSlot,
    percent = 0,
    qaOverride,
    speed = 'base',
    stepMax = 100,
    stepNow,
    theme = {}, ...rest}: ProgressProps) => {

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
            <div {...rest} className={classList}>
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

export {Progress};
