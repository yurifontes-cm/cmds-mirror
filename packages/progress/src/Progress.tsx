import React from 'react';
import classNames from 'classnames';
import './Progress.scss';

interface ProgressTheme {
    trackColor: string;
    backgroundColor: string;
    strokeWidth?: string;
    borderRadius?: string;
}

interface Props {
    animationStyle?: 'infinite' | 'pulsing';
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
    isAnimated?: boolean;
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
    animationStyle = 'pulsing',
    actionSlot,
    appearance = 'line',
    ariaLabel,
    color = 'green',
    descriptionSlot,
    id,
    isAnimated,
    percent = 0,
    percentSlot,
    qaOverride,
    speed = 'base',
    stepMax = 100,
    stepNow,
    theme = {},
    type = 'steps',
}: Props) => {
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

    const {trackColor, backgroundColor, strokeWidth, borderRadius} = theme as ProgressTheme;

    const scaleAmount = Math.min(Math.max(percent / 100, 0), 1);

    const isLoadingType = type === 'loading';

    const progressThemeStyles = {
        '--cmds-interface-progress-bar-height': strokeWidth,
        '--cmds-interface-progress-bar-border-radius': borderRadius,
        '--cmds-interface-progress-background-color-primary': trackColor,
    } as React.CSSProperties;

    return (
        <div
            className={classNames({
                'cmds-progress': true,
                [`cmds-progress--speed-${speed}`]: true,
                [`cmds-progress--${appearanceType}`]: appearanceType,
                [`cmds-progress--${color}`]: colorType,
                'cmds-progress--is-animated': isAnimated,
                [`cmds-progress--animation-style-${animationStyle}`]: animationStyle,
            })}
            style={progressThemeStyles}>
            {descriptionSlot && appearance !== 'line-top' && (
                <div aria-live="polite" className="cmds-progress__heading">
                    {descriptionSlot}
                </div>
            )}
            <div
                aria-label={ariaLabel}
                aria-valuemax={isLoadingType ? stepMax : undefined}
                aria-valuemin={isLoadingType ? 0 : undefined}
                aria-valuenow={isLoadingType ? stepNow || percent : undefined}
                className={classNames({
                    'cmds-progress__bar': true,
                    [`qa-progress-bar-${id}`]: !qaOverride,
                    [`qa-progress-bar-step-${stepNow}`]: stepNow,
                    [`qa-${qaOverride}`]: qaOverride,
                })}
                role={isLoadingType ? 'progressbar' : 'presentation'}>
                <div className="cmds-progress__bar-inner">
                    <div className="cmds-progress__foreground">
                        <div
                            className="cmds-progress__foreground-color"
                            style={{
                                transform: `scaleX(${scaleAmount})`,
                            }}
                        />
                    </div>
                    <div className="cmds-progress__background" style={{backgroundColor}} />
                </div>
            </div>
            {(percentSlot || actionSlot) && appearance !== 'line-top' && (
                <div className="cmds-progress__details cmds-g-layout-pinned">
                    {percentSlot && <div className="cmds-progress__percent-slot">{percentSlot}</div>}
                    {actionSlot && <div className="cmds-progress__action-slot">{actionSlot}</div>}
                </div>
            )}
        </div>
    );
};

export {Progress};
