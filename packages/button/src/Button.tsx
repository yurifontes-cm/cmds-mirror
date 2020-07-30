import React, {PureComponent, forwardRef} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Button.scss';
import {Spinner} from '@cmds/spinner';

export interface Props {
    /**
     * Adds base styling to the Button.
     */
    appearance?: 'primary' | 'secondary' | 'danger' | 'link' | 'link-secondary' | 'link-destructive' | 'none';
    /**
     * Contents of the Button.
     */
    children?: React.ReactNode | React.ReactNode[];
    /**
     * Makes a button a link and the provided string should be a URL.
     */
    href?: string;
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
     * Signals if the component is disabled (alias for `disabled`).
     */
    isDisabled?: boolean;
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
    children,
    disabled = false,
    href,
    id,
    iconTitle,
    isIconOnly = false,
    isDisabled = false,
    isLoading = false,
    size,
    target,
    type = 'button',
    qaOverride,
    ...props
}: Props, ref: any) => {
// 13/03/2020
        // This const can be removed when `isDisabled` is deprecated in next major version
        const buttonIsDisabled = disabled || isDisabled;

        // Tag needs to be uppercase to work
        const Tag = href ? 'a' : 'button';

        const classList = classNames({
            'cmds-button': true,
            [`cmds-button--${appearance}`]: appearance && !isIconOnly,
            [`cmds-button--${size}`]: size,
            'is-disabled': isLoading || (buttonIsDisabled && href),
            'is-loading': isLoading,
            'cmds-button--none': isIconOnly,
            'cmds-button--icon-only': isIconOnly,
            [`qa-button-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        });

        const childrenArray = React.Children.toArray(children);

        // Display a warning message that `isDisabled` will be deprecated
        if (isDisabled) {
            console.warn(
                'CMDS Warning: The `isDisabled` property is being replaced for consistency with other components. Please use `disabled` instead.'
            );
        }

        return React.createElement(
            Tag,
            {
                ...props,
                'aria-disabled': buttonIsDisabled && href ? true : undefined,
                'aria-live': 'polite',
                className: classList,
                disabled: isLoading || (buttonIsDisabled && !href),
                href: href && !buttonIsDisabled ? href : undefined,
                id,
                ref,
                role: href ? 'button' : null,
                tabIndex: href && buttonIsDisabled ? -1 : undefined,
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
            </span>
        );
});

export {Button}

