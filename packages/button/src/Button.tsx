import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Button.scss';
import {Spinner} from '@cmds/spinner';

export interface Props {
    appearance: 'primary' | 'secondary' | 'danger' | 'link' | 'link-secondary' | 'none';
    ariaLabel?: string;
    className?: string;
    children?: React.ReactElement<HTMLElement>[] | React.ReactNode | React.ReactElement<HTMLElement> | JSX.Element | JSX.Element[] | string;
    href?: string;
    iconTitle?: string;
    id: string;
    onClick?: (event: React.FormEvent<HTMLButtonElement>) => void;
    isDisabled: boolean;
    isIconOnly: boolean;
    isLoading: boolean;
    size?: 'small' | 'large' | 'full';
    target?: string;
    type?: string;
}

/**
 * The main button that is used as Call to Actions (CTAs) or form submit buttons.
 *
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
class Button extends PureComponent<Props, {}> {
    static propTypes = {
        /** Adds a base styling to the button */
        appearance: PropTypes.oneOf(['primary', 'secondary', 'danger', 'link', 'link-secondary', 'none']),
        /** Adds ARIA label */
        ariaLabel: PropTypes.string,
        /** Allows you to extend the classes of the icon */
        className: PropTypes.string,
        /** Makes a button a link and the provided string should be a URL. */
        href: PropTypes.string,
        /** Add icon title and, if isIconOnly prop is set to true */
        iconTitle: PropTypes.string,
        /** A unique identifier for the component. */
        id: PropTypes.string.isRequired,
        /** Disable the button. */
        isDisabled: PropTypes.bool,
        /** Display an icon only */
        isIconOnly: PropTypes.bool,
        /** Applies a loading state to the button. */
        isLoading: PropTypes.bool,
        /** Add a size of the button. */
        size: PropTypes.oneOf(['small', 'large', 'full']),
        /** Add target attribute to a link within the button component, if a href prop is provided. */
        target: PropTypes.string
    };

    static defaultProps = {
        appearance: 'primary',
        isDisabled: false,
        isIconOnly: false,
        isLoading: false
    };
    /* eslint-disable-next-line complexity */
    render() {
        const {
            appearance,
            ariaLabel,
            children,
            className,
            href,
            id,
            iconTitle,
            isDisabled,
            isIconOnly,
            isLoading,
            size,
            target,
            ...props
        } = this.props;

        // Tag needs to be uppercase to work
        const Tag = href ? 'a' : 'button';

        const classList = classNames(
            {
                'cmds-button': true,
                [`cmds-button--${appearance}`]: true,
                [`cmds-button--${size}`]: size,
                'is-disabled': isDisabled && href,
                'is-loading': isLoading,
                'cmds-button--icon-only': isIconOnly,
                [`qa-button-${id}`]: id
            },
            className
        );

        const childrenArray = React.Children.toArray(this.props.children);

        return React.createElement(
            Tag,
            {
                ...props,
                'aria-disabled': isDisabled && href ? true : undefined,
                'aria-label': isIconOnly ? ariaLabel : undefined,
                'aria-live': 'polite',
                className: classList,
                disabled: isDisabled && !href,
                href: href && !isDisabled ? href : undefined,
                id,
                role: href ? 'button' : null,
                tabIndex: href && isDisabled ? -1 : undefined,
                target: href && target ? target : undefined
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
                        'cmds-button__text-wrapper': true
                    })}
                >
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

export {Button};
