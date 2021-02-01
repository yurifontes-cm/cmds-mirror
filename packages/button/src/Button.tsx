import React, {PureComponent, forwardRef} from 'react';
import classNames from 'classnames';
import './Button.scss';
import {Spinner} from '@cmds/spinner';

export interface Props {
    /**
     * Adds base styling to the Button.
     */
    appearance?: 'primary' | 'secondary' | 'danger' | 'link' | 'link-secondary' | 'link-destructive' | 'none' | 'outline' | 'text';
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
     * Slot to the left of the text for an Icon. [Icon](/#/components/icon).
     */
    iconSlotLeft?: React.ReactNode;
    /**
     * Slot to the right of the text for an Icon. [Icon](/#/components/icon).
     */
    iconSlotRight?: React.ReactNode;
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
     * Allows the usage of React refs.
     */
    ref?: string;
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
}

/**
 * ## Accessibility
 *
 * ### Button with icon only
 * The icon button should provide the accessible name through the `ariaLabel` prop.
 */

const Button = forwardRef(({
    appearance = 'primary',
    autoFocus = false,
    children,
    disabled = false,
    href,
    form,
    id,
    iconSlotLeft,
    iconSlotRight,
    iconTitle,
    isIconOnly = false,
    isLoading = false,
    size,
    target,
    type = 'button',
    qaOverride,
    ...props
}: Props, ref: any) => {

        // Tag needs to be uppercase to work
        const Tag = href ? 'a' : 'button';

        const classList = classNames({
            'cmds-button': true,
            'cmds-button--has-icon-slot': iconSlotLeft || iconSlotRight,
            [`cmds-button--${appearance}`]: appearance && !isIconOnly,
            [`cmds-button--${size}`]: size,
            'is-disabled': isLoading || (disabled && href),
            'is-loading': isLoading,
            'cmds-button--none': isIconOnly,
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
                form: !href && form,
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
                <span
                    className={classNames({
                        'cmds-button__text-wrapper': true,
                    })}>
                        {appearance === 'text'

                        ? <React.Fragment>
                            {iconSlotLeft ? iconSlotLeft : null}
                            <span className="cmds-button__text">{children}</span>
                            {iconSlotRight ? iconSlotRight : null}
                        </React.Fragment>
                        : <React.Fragment>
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
                        </React.Fragment>

                        }

                </span>
            </span>
        );
});

export {Button}

