import React from 'react';
import classNames from 'classnames';
import './Progress.scss';
import {PulsingBar} from './PulsingBar';

interface ProgressTheme {
    trackColor: string;
    backgroundColor: string;
    strokeWidth?: string;
    borderRadius?: string;
}

interface Props {
    /** Adds actions on the right side underneath the progress bar. */
    actionSlot?: React.ReactNode | React.ReactNode[];
    /** Adds an accessible name to the progress bar. */
    ariaLabel?: string;
    /** Adds styling to the component. */
    appearance?: 'line' | 'line-top';
    /** Specifies the color of the progress bar. */
    color?: 'green' | 'yellow';
    /** Content that displays above the component. */
    descriptionSlot?: React.ReactNode | React.ReactNode[];
    /** A unique identifier used for testing. */
    id?: string;
    /** Add a pulsing animation to the bar. */
    isPulsing?: boolean;
    /** Alternate pulse for testing */
    isPumping?: boolean;
    /** Specifies the percentage of the progress bar, out of 100%. */
    percent: number;
    /** Content that displays percent related text on the left side underneath the progress bar */
    percentSlot?: React.ReactNode | React.ReactNode[];
    /** Specifies speed of the transition. */
    speed?: 'slow' | 'base' | 'fast' | 'instant';
    /** Adds the maximum number of increments in the component. */
    stepMax?: number;
    /** Adds the value of the current increment. */
    stepNow?: number;
    /** Allows setting theme for trackColor, backgroundColor, stroke width, and border-radius. */
    theme?: Partial<ProgressTheme>;
    /** Specifies the type of usage of the component. */
    type?: 'loading' | 'steps';
    /** Custom qa hook */
    qaOverride?: string;
}

const Progress = ({
    actionSlot,
    appearance = 'line',
    ariaLabel,
    color = 'green',
    descriptionSlot,
    id,
    isPulsing,
    isPumping,
    percent = 0,
    percentSlot,
    qaOverride,
    speed = 'base',
    stepMax = 100,
    stepNow,
    theme = {},
    type = 'steps',
}: Props) => {
    const reversePercent = (percentValue: number): number => {
        return 100 - percentValue;
    };

    const pulseColor: {[color: string]: {light: string; dark: string}} = {
        green: {
            light: '#81b245',
            dark: '#61962b',
        },
    };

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
        'cmds-progress--is-pulsing': showPulsingBar,
        'cmds-progress--is-pumping': isPumping,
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

    const isLoadingType = type === 'loading';

    return (
        <div className={classList}>
            {descriptionSlot && appearance !== 'line-top' && (
                <div aria-live="polite" className="cmds-progress__heading">
                    {descriptionSlot}
                </div>
            )}
            <div
                aria-label={ariaLabel}
                aria-valuemax={isLoadingType ? stepMax : undefined}
                aria-valuemin={isLoadingType ? 0 : undefined}
                aria-valuenow={isLoadingType ? (stepNow || percent) : undefined}
                className={classNames({
                    'cmds-progress__bar': true,
                    [`qa-progress-bar-${id}`]: !qaOverride,
                    [`qa-progress-bar-step-${stepNow}`]: stepNow,
                    [`qa-${qaOverride}`]: qaOverride,
                })}
                role={isLoadingType ? 'progressbar' : 'presentation'}>
                {showPulsingBar ? (
                    <PulsingBar
                        progressStyle={progressStyle}
                        line={svgPath.line}
                        pulseColor={pulseColor[colorType]}
                    />
                ) : (
                    <div style={{display: 'grid', gap: '16px'}}>
                            <div className="cmds-progress__css">
                            <div className="cmds-progress__css-foreground">
                                <div className="cmds-progress__css-foreground-color" />
                            </div>
                            <div className="cmds-progress__css-background" />
                        </div>
                        {/* <svg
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
                                className="cmds-progress__path cmds-progress__background"
                                d={svgPath.line}
                            />
                            <path
                                className="cmds-progress__path cmds-progress__foreground"
                                d={svgPath.line}
                                style={progressStyle}
                            />
                        </svg> */}
                    </div>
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
