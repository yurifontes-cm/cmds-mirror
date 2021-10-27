import React, {forwardRef} from 'react';
import {Link} from 'react-router-dom';
import classNames from 'classnames';
import {Spinner} from '@cmds/spinner';

import './Button.scss';

export interface ExtendedButtonProps {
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
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

interface ButtonButtonProps extends ExtendedButtonProps {
    componentType: 'button';
    /** Specifies the button type in HTML. */
    type?: 'button' | 'submit' | 'reset';
    /**
     * Allow the button to be attached to a specific form. Should only be used for actual button.
     */
    form?: string;
    onClick: (event: React.FormEvent<HTMLButtonElement>) => void;
    onBlur?: (event: React.FormEvent<HTMLButtonElement>) => void;
    onFocus?: (event: React.FormEvent<HTMLButtonElement>) => void;
}

interface InternalLinkButtonProps extends ExtendedButtonProps {
    componentType: 'internal-link';
    /**
     * Makes a button a link and the provided string should be a URL.
     */
    href: string;
    onClick?: React.MouseEventHandler<HTMLAnchorElement>;
    onFocus?: React.FocusEventHandler<HTMLAnchorElement>;
    onBlur?: React.FocusEventHandler<HTMLAnchorElement>;
}

interface ExternalLinkButtonProps extends ExtendedButtonProps {
    componentType: 'external-link';
    /**
     * Makes a button a link and the provided string should be a URL.
     */
    href: string;
    /**
     * Specifies the target location of a link within the component, if `href` is provided.
     */
    target?: string;
    onClick?: React.MouseEventHandler<HTMLAnchorElement>;
    onFocus?: React.FocusEventHandler<HTMLAnchorElement>;
    onBlur?: React.FocusEventHandler<HTMLAnchorElement>;
}

interface InternalButtonProps {
    iconSlotLeft?: React.ReactNode | React.ReactNode[];
    iconSlotRight?: React.ReactNode | React.ReactNode[];
    iconTitle?: string;
    isIconOnly: boolean;
    isLoading: boolean;
    /**
     * Contents of the Button.
     */
    children?: React.ReactNode | React.ReactNode[];
}

const InnerButton = ({
    isIconOnly,
    isLoading,
    iconTitle,
    iconSlotLeft,
    iconSlotRight,
    children,
}: InternalButtonProps) => {
    return (
        <span className="cmds-button__inner">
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
        </span>
    );
};

const ExtendedButton = forwardRef<
    HTMLButtonElement | HTMLAnchorElement,
    InternalLinkButtonProps | ExternalLinkButtonProps | ButtonButtonProps
>((props: InternalLinkButtonProps | ExternalLinkButtonProps | ButtonButtonProps, ref) => {
    const {
        componentType,
        appearance = 'primary',
        autoFocus = false,
        children,
        disabled = false,
        iconSlotLeft,
        iconSlotRight,
        id,
        iconTitle,
        isIconOnly = false,
        isLoading = false,
        size,
        qaOverride,
        version = 'current',
    } = props;

    const classList = {
        'cmds-button': true,
        [`cmds-button--version-${version}`]: true,
        [`cmds-button--${appearance}`]: appearance && !isIconOnly,
        [`cmds-button--${size}`]: size,
        'is-disabled': isLoading,
        'is-loading': isLoading,
        'cmds-button--none': isIconOnly,
        'cmds-button--has-icon': iconSlotLeft || iconSlotRight,
        'cmds-button--icon-only': isIconOnly,
        [`qa-button-${id}`]: id && !qaOverride,
        [`qa-${qaOverride}`]: qaOverride,
    };

    switch (componentType) {
        case 'button': {
            const {type = 'button', onClick, onFocus, onBlur} = props;

            return (
                <button
                    id={id}
                    autoFocus={autoFocus}
                    aria-live="polite"
                    ref={ref as React.ForwardedRef<HTMLButtonElement>}
                    className={classNames(classList)}
                    disabled={isLoading || disabled}
                    type={type}
                    onClick={onClick}
                    onFocus={onFocus}
                    onBlur={onBlur}>
                    <InnerButton
                        isLoading={isLoading}
                        isIconOnly={isIconOnly}
                        iconTitle={iconTitle}
                        iconSlotLeft={iconSlotLeft}
                        iconSlotRight={iconSlotRight}>
                        {children}
                    </InnerButton>
                </button>
            );
        }
        case 'external-link': {
            const {onClick, onFocus, onBlur, target, href} = props;

            classList['is-disabled'] = isLoading || disabled;

            return (
                <a
                    id={id}
                    aria-live="polite"
                    aria-disabled={disabled}
                    ref={ref as React.ForwardedRef<HTMLAnchorElement>}
                    className={classNames(classList)}
                    onClick={onClick}
                    onBlur={onFocus}
                    onFocus={onBlur}
                    role="button"
                    target={target}
                    href={href}>
                    <InnerButton
                        isLoading={isLoading}
                        isIconOnly={isIconOnly}
                        iconTitle={iconTitle}
                        iconSlotLeft={iconSlotLeft}
                        iconSlotRight={iconSlotRight}>
                        {children}
                    </InnerButton>
                </a>
            );
        }
        case 'internal-link': {
            const {href, onBlur, onClick, onFocus} = props;

            classList['is-disabled'] = isLoading || disabled;

            return (
                <Link
                    id={id}
                    ref={ref as React.ForwardedRef<HTMLAnchorElement>}
                    href={href}
                    aria-live="polite"
                    aria-disabled={disabled}
                    className={classNames(classList)}
                    onClick={onClick}
                    onBlur={onFocus}
                    onFocus={onBlur}
                    role="button"
                    to={href}>
                    <InnerButton
                        isLoading={isLoading}
                        isIconOnly={isIconOnly}
                        iconTitle={iconTitle}
                        iconSlotLeft={iconSlotLeft}
                        iconSlotRight={iconSlotRight}>
                        {children}
                    </InnerButton>
                </Link>
            );
        }
        default:
            return <React.Fragment></React.Fragment>;
    }
});

export {ExtendedButton};
