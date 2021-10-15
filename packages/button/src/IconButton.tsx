import React, {PureComponent, forwardRef} from 'react';
import classNames from 'classnames';
import './IconButton.scss';

export interface Props {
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
     * Adds a name for the icon button. Also used for ariaLabel.
     */
    iconTitle: string;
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
     * Specifies the target location of a link within the component, if `href` is provided.
     */
    target?: string;
    /**
     * Specifies the button type in HTML.\
     */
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

const IconButton = forwardRef<HTMLButtonElement, Props>(({
    autoFocus = false,
    children,
    disabled = false,
    href,
    form,
    id,
    iconTitle,
    target,
    type = 'button',
    qaOverride,
    ...props
}: Props, ref) => {

        // Tag needs to be uppercase to work
        const Tag = href ? 'a' : 'button';

        const classList = classNames({
            'cmds-icon-button': true,
            'is-disabled': (disabled && href),
            [`qa-button-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        });

        return React.createElement(
            Tag,
            {
                ...props,
                'aria-disabled': disabled && href ? true : undefined,
                'aria-label': iconTitle,
                'aria-live': 'polite',
                autoFocus,
                className: classList,
                disabled: (disabled && !href),
                href: href && !disabled ? href : undefined,
                form: !href && form ? form : undefined,
                id,
                ref,
                role: href ? 'button' : null,
                tabIndex: href && disabled ? -1 : undefined,
                type: href ? undefined : type,
                target: href && target ? target : undefined,
            },
            <span className="cmds-icon-button__inner">
                <span className="cmds-icon-button__svg-title">{iconTitle}</span>
                {children}
            </span>
        );
});

export {IconButton}