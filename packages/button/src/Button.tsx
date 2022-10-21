import React, {PureComponent, forwardRef} from 'react';
import classNames from 'classnames';
import {Spinner} from '@cmds/spinner';
import {Button as SolarButton} from '@solar/react-button';
import {Link as SolarLink} from '@solar/react-link';
import './Button.scss';

export interface Props {
    /**
     * Adds base styling to the Button.
     */
    appearance:
        | 'secondary'
        | 'link'
        | 'link-secondary'
        | 'link-destructive'
        | 'none'
        | 'outline'
        | 'text'
        | 'flat-primary';
    /**
     * Allows the button to become automatically focused. Only one element in a form is permitted to have this set to `true`.
     */
    autoFocus?: boolean;
    /**
     * Contents of the Button.
     */
    children?: React.ReactNode | React.ReactNode[];
    /**
     * Allow the button to be attached to a specific form. Should only be used for actual button.
     */
    form?: string;
    /**
     * Makes a button a link and the provided string should be a URL.
     */
    href?: string;
    /**
     * Allows you to add an icon to the left of the text in the button.
     */
    iconSlotLeft?: React.ReactNode | React.ReactNode[];
    /**
     * Allows you to add an icon to the right of the text in the button.
     */
    iconSlotRight?: React.ReactNode | React.ReactNode[];
    /**
     * Add icon title if `isIconOnly` prop is set to true.
     */
    iconTitle?: string;
    /**
     * A unique identifier for the component.
     */
    id: string;
    onBlur?: (event: React.FormEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    onClick?: (event: React.FormEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    onKeyDown?: (event: React.KeyboardEvent) => void;
    onFocus?: (event: React.FormEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    /**
     * Signals if the component is disabled.
     */
    disabled?: boolean;
    /**
     * Determines whether the focus state determined depending on the user’s input device.
     * Turning this on will only persist focus state when the keyboard input is used.
     */
    hasFocusVisible?: boolean;
    /**
     * Signals if the Button is an icon only.
     */
    isIconOnly?: boolean;
    /**
     * Applies a loading state to the Button.
     */
    isLoading?: boolean;
    /**
     * Specifies the size of the Button.
     */
    size?: 'small' | 'large' | 'full';
    /**
     * Specifies the target location of a link within the component, if `href` is provided.
     */
    target?: string;
    /** Specifies the button type in HTML. */
    type?: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

/**
 * ## Accessibility
 *
 * ### Button with icon only
 * The icon button should provide the accessible name through the `ariaLabel` prop.
 */

const Button = forwardRef<HTMLButtonElement, Props>(
    (
        {
            // Keeping default value just in case of non-typescript pages
            appearance = 'flat-primary',
            autoFocus = false,
            children,
            disabled = false,
            hasFocusVisible = false,
            href,
            form,
            iconSlotLeft,
            iconSlotRight,
            id,
            iconTitle,
            isIconOnly = false,
            isLoading = false,
            size,
            target,
            type = 'button',
            qaOverride,
            version = 'current',
            ...props
        }: Props,
        ref
    ) => {
        const classList = classNames({
            'cmds-button': true,
            [`cmds-button--version-${version}`]: true,
            [`cmds-button--${appearance}`]: appearance && !isIconOnly,
            [`cmds-button--${size}`]: size,
            'is-disabled': isLoading || (disabled && href),
            'is-loading': isLoading,
            'cmds-button--none': isIconOnly,
            'cmds-button--has-icon': iconSlotLeft || iconSlotRight,
            'cmds-button--icon-only': isIconOnly,
            'cmds-button--has-focus-visible': hasFocusVisible,
            [`qa-button-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        });

        const url = href && !disabled ? href : '';

        if (appearance.startsWith('link')) {
            return (
                <SolarLink
                    {...props}
                    className={classList}
                    id={id}
                    aria-disabled={disabled && href ? true : undefined}
                    aria-live="polite"
                    autoFocus={autoFocus}
                    disabled={isLoading || (disabled && !href)}
                    href={href ? url : undefined}
                    form={!href && form ? form : undefined}
                    ref={ref}
                    // type={href ? undefined : type} need to add this to solar
                    // tabIndex={href && disabled ? -1 : undefined} need to add this to solar
                    // role={href ? 'button' : null} not sure about this one
                    target={href && target ? target : undefined}
                    useFocusVisible={hasFocusVisible}>
                    {isIconOnly && <span className="cmds-button__svg-title">{iconTitle}</span>}
                    {isLoading && (
                        <span className="cmds-button__loading-wrapper">
                            <span className="cmds-g-visuallyhidden">Currently loading...</span>
                            <Spinner />
                        </span>
                    )}
                    {iconSlotLeft && <div className="cmds-button__icon-slot">{iconSlotLeft}</div>}
                    <span className="cmds-button__text">{children}</span>
                    {iconSlotRight && <div className="cmds-button__icon-slot">{iconSlotRight}</div>}
                </SolarLink>
            );
        }
        return (
            <SolarButton
                {...props}
                className={classList}
                id={id}
                aria-disabled={disabled && href ? true : undefined}
                aria-live="polite"
                autoFocus={autoFocus}
                disabled={isLoading || (disabled && !href)}
                href={href ? url : undefined}
                form={!href && form ? form : undefined}
                ref={ref}
                // type={href ? undefined : type} need to add this to solar
                // tabIndex={href && disabled ? -1 : undefined} need to add this to solar
                // role={href ? 'button' : null} not sure about this one
                target={href && target ? target : undefined}
                useFocusVisible={hasFocusVisible}>
                {isIconOnly && <span className="cmds-button__svg-title">{iconTitle}</span>}
                {isLoading && (
                    <span className="cmds-button__loading-wrapper">
                        <span className="cmds-g-visuallyhidden">Currently loading...</span>
                        <Spinner />
                    </span>
                )}
                {iconSlotLeft && <div className="cmds-button__icon-slot">{iconSlotLeft}</div>}
                <span className="cmds-button__text">{children}</span>
                {iconSlotRight && <div className="cmds-button__icon-slot">{iconSlotRight}</div>}
            </SolarButton>
        );
    }
);

export {Button};
