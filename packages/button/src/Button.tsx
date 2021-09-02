import React, {useContext, PureComponent, forwardRef} from 'react';
import classNames from 'classnames';
import './Button.scss';
import {Spinner} from '@cmds/spinner';
import {DarkModeContext} from '@cmds/dark-mode-provider';

export interface Props {
    /**
     * Adds base styling to the Button.
     */
    appearance?: 'primary' | 'secondary' | 'link' | 'link-secondary' | 'link-destructive' | 'none' | 'outline' | 'text';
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
    onBlur?: (event: React.FormEvent<HTMLButtonElement>) => void;
    onClick?: (event: React.FormEvent<HTMLButtonElement>) => void;
    onFocus?: (event: React.FormEvent<HTMLButtonElement>) => void;
    /**
     * Signals if the component is disabled.
     */
    disabled?: boolean;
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
    /**
     * Sets the theme for the component.
     */
    theme?: 'light' | 'dark';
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

const Button = forwardRef<HTMLButtonElement, Props>(({
    appearance = 'primary',
    autoFocus = false,
    children,
    disabled = false,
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
}: Props, ref) => {
        const {theme} = useContext(DarkModeContext);

        // Tag needs to be uppercase to work
        const Tag = href ? 'a' : 'button';

        const classList = classNames({
            'cmds-button': true,
            [`cmds-button--version-${version}`]: true,
            [`cmds-button--theme-${theme}`]: theme,
            [`cmds-button--${appearance}`]: appearance && !isIconOnly,
            [`cmds-button--${size}`]: size,
            'is-disabled': isLoading || (disabled && href),
            'is-loading': isLoading,
            'cmds-button--none': isIconOnly,
            'cmds-button--has-icon': iconSlotLeft || iconSlotRight,
            'cmds-button--icon-only': isIconOnly,
            [`qa-button-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        });

        const childrenArray = React.Children.toArray(children);

        return React.createElement(
            Tag,
            {
                ...props,
                'aria-disabled': disabled && href ? true : undefined,
                'aria-live': 'polite',
                autoFocus,
                className: classList,
                disabled: isLoading || (disabled && !href),
                href: href && !disabled ? href : undefined,
                form: !href && form ? form : undefined,
                id,
                ref,
                role: href ? 'button' : null,
                tabIndex: href && disabled ? -1 : undefined,
                type: href ? undefined : type,
                target: href && target ? target : undefined,
            },
            <span className="cmds-button__inner">
                {isIconOnly && <span className="cmds-button__svg-title">{iconTitle}</span>}
                {isLoading && (
                    <span className="cmds-button__loading-wrapper">
                        <span className="cmds-g-visuallyhidden">Currently loading...</span>
                        <Spinner />
                    </span>
                )}
                {iconSlotLeft && <div className="cmds-button__icon-slot">{iconSlotLeft}</div>}
                <span className="cmds-button__text-wrapper">
                    {childrenArray.map((element, index) => {
                        if (typeof element === 'string') {
                            return (
                                <span className="cmds-button__text" key={index}>
                                    {element}
                                </span>
                            );
                        }

                        return element;
                    })}
                </span>
                {iconSlotRight && <div className="cmds-button__icon-slot">{iconSlotRight}</div>}
            </span>
        );
});

export {Button}

