import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Button.scss';

/**
 * The main button that is used as Call to Actions (CTAs) or [form submit buttons](/buttons/form-submit).
 */
class Button extends PureComponent {
    static propTypes = {
        /** Adds a base styling to the button */
        appearance: PropTypes.oneOf(['primary', 'secondary', 'danger']),
        /** The size of the button. */
        size: PropTypes.oneOf(['small', 'large']),
        /** Makes a button a link and the provided string should be a URL. */
        href: PropTypes.string,
        /** Add target attribute to a link within the button component, if a href prop is provided. */
        target: PropTypes.string,
        /** Disable the button. */
        isDisabled: PropTypes.bool,
        /** Allows you to extend the classes of the icon */
        className: PropTypes.string,
    };

    static defaultProps = {
        appearance: 'primary',
        isDisabled: false,
    }

    render() {
        const {
            appearance,
            size,
            href,
            target,
            isDisabled,
            className,
            children,
            ...props,
        } = this.props;

        // Tag needs to be uppercase to work
        const Tag = href ? 'a' : 'button';

        const classList = classNames({
            'cmds-button': true,
            [`cmds-button--${appearance}`]: true,
            [`cmds-button--${size}`]: size,
            'is-disabled': isDisabled && href,
        }, className);

        const childrenArray = React.Children.toArray(this.props.children);

        return (
            <Tag {...props}
                aria-disabled={isDisabled && href ? true : null}
                className={classList}
                disabled={isDisabled && !href}
                href={href && !isDisabled ? href : null}
                tabIndex={href && isDisabled ? '-1' : null}
                target={href && target ? target : null}
            >
                <span className="cmds-button__inner">
                    {childrenArray.map(element => {
                        if(typeof element === 'string') {
                            return <span className="cmds-button__text">{element}</span>
                        }

                        return element;
                    })}
                </span>
            </Tag>
        );
    }
};

export {Button};
