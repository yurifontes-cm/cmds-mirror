import React, {PureComponent, forwardRef} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Button.scss';
import {Spinner} from '@cmds/spinner';

export interface Props {
    appearance?: 'primary' | 'secondary' | 'danger' | 'link' | 'link-secondary' | 'link-destructive' | 'none';
    children?: React.ReactNode | React.ReactNode[];
    href?: string;
    iconTitle?: string;
    id: string;
    onBlur?: (event: React.FormEvent<HTMLButtonElement>) => void;
    onClick?: (event: React.FormEvent<HTMLButtonElement>) => void;
    onFocus?: (event: React.FormEvent<HTMLButtonElement>) => void;
    disabled?: boolean;
    isDisabled?: boolean;
    isIconOnly?: boolean;
    isLoading?: boolean;
    size?: 'small' | 'large' | 'full';
    ref?: string;
    target?: string;
    /** HTML button type */
    type?: string;
    qaOverride?: string;
}

class ButtonRaw extends PureComponent<Props, {}> {
    static propTypes = {
        /**
         * Adds a base styling to the button
         */
        appearance: PropTypes.oneOf(['primary', 'secondary', 'danger', 'link', 'link-secondary', 'link-destructive', 'none']),
        /**
         * Disable the button.
         */
        disabled: PropTypes.bool,
        /**
         * Makes a button a link and the provided string should be a URL.
         */
        href: PropTypes.string,
        /**
         * Add icon title and, if isIconOnly prop is set to true
         */
        iconTitle: PropTypes.string,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * Display an icon only
         */
        isIconOnly: PropTypes.bool,
        /**
         * Applies a loading state to the button.
         */
        isLoading: PropTypes.bool,
        /**
         * Add a size of the button.
         */
        size: PropTypes.oneOf(['small', 'large', 'full']),
        /**
         * Add target attribute to a link within the button component, if a href prop is provided.
         */
        target: PropTypes.string,
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
         */
        qaOverride: PropTypes.string,
    };

    static defaultProps = {
        appearance: 'primary',
        disabled: false,
        isDisabled: false,
        isIconOnly: false,
        isLoading: false,
        type: 'button',
    };
    /* eslint-disable-next-line complexity */
    render() {
        const {
            appearance,
            children,
            disabled,
            href,
            id,
            iconTitle,
            isIconOnly,
            isDisabled,
            isLoading,
            size,
            target,
            type,
            qaOverride,
            ref,
            ...props
        } = this.props;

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

        const childrenArray = React.Children.toArray(this.props.children);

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
    }
}

/**
 * ## Accessibility
 *
 * ### 1. Button with Link
 * Where possible, it is recomended to use native HTML buttons rather than the button role.
 * The `href` prop will generate `<a>` instead of `<button>` with `role="button"`.
 * So please use `href` props only if necessary.
 *
 * ### 2. Button with icon only
 * The icon button should provide the accessible name through the `ariaLabel` prop.
 */
export const Button = forwardRef((props: Props, ref: any) => {
    return <ButtonRaw ref={ref} {...props} />;
});
