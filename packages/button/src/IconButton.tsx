import React, {forwardRef} from 'react';
import classNames from 'classnames';
import {Button as SolarButton} from '@solar/react-button';
import './IconButton.scss';

export interface Props {
    /**
     * Adds base styling to the IconButton.
     */
    appearance: 'secondary' | 'none' | 'simple' | 'flat-primary';
    /**
     * Allows the button to become automatically focused. Only one element in a form is permitted to have this set to `true`.
     */
    autoFocus?: boolean;
    /**
     * Contents of the icon button. Should be an icon.
     */
    children?: React.ReactNode | React.ReactNode[];
    /**
     * Signals if the component is disabled.
     */
    disabled?: boolean;
    /**
     * Allow the button to be attached to a specific form. Should only be used for actual button, not when using with a link.
     */
    form?: string;
    /**
     * Determines whether the focus state determined depending on the user’s input device.
     * Turning this on will only persist focus state when the keyboard input is used.
     */
    hasFocusVisible?: boolean;
    /**
     * Makes the icon button a link and the provided string should be a URL.
     */
    href?: string;
    /**
     * Adds a name for the icon button. Also applied automatically as an `aria-label`.
     */
    iconTitle: string;
    /**
     * Switches the button to block mode, to be used when the icon button is not in a paragraph.
     */
    isBlock?: boolean;
    /**
     * A unique identifier for the component.
     */
    id: string;
    onBlur?: (event: React.FormEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    onClick?: (event: React.FormEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    onKeyDown?: (event: React.KeyboardEvent) => void;
    onFocus?: (event: React.FormEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    /**
     * Specifies the target location of a link within the component, if `href` is provided.
     */
    target?: string;
    /**
     * Specifies the button type in HTML.
     */
    type?: 'button' | 'submit';
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

const IconButton = forwardRef<HTMLButtonElement | HTMLAnchorElement, Props>(
    (
        {
            // Keeping default value just in case of non-typescript pages
            appearance = 'none',
            autoFocus = false,
            children,
            disabled = false,
            hasFocusVisible = false,
            href,
            form,
            id,
            iconTitle,
            isBlock = false,
            target,
            type = 'button',
            qaOverride,
            ...props
        }: Props,
        ref
    ) => {
        const classList = classNames({
            'cmds-icon-button': true,
            'is-disabled': disabled && href,
            [`qa-button-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
            [`cmds-icon-button--${appearance}`]: appearance,
            [`cmds-icon-button--block`]: isBlock,
            'cmds-icon-button--has-focus-visible': hasFocusVisible,
        });

        const url = href && !disabled ? href : '';

        return (
            <SolarButton
                {...props}
                className={classList}
                id={id}
                aria-label={iconTitle}
                aria-disabled={disabled && href ? true : undefined}
                aria-live="polite"
                autoFocus={autoFocus}
                disabled={disabled && !href}
                href={href ? url : undefined}
                form={!href && form ? form : undefined}
                ref={ref}
                type={href ? undefined : type}
                tabIndex={href && disabled ? -1 : undefined}
                target={href && target ? target : undefined}
                useFocusVisible={hasFocusVisible}>
                <span className="cmds-icon-button__inner">
                    <span className="cmds-icon-button__svg-title">{iconTitle}</span>
                    {children}
                </span>
            </SolarButton>
        );
    }
);

export {IconButton};
