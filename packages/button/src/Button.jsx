import PropTypes from 'prop-types';
import React from 'react';
import classNames from 'classnames';
import './Button.scss';

const STATE_HOOKS = Object.freeze({
    hasCustomPositioningContext: 'has-custom-positioning-context',
    hasLoaded: 'has-loaded',
    isActive: 'is-active',
    isCollapsed: 'is-collapsed',
    isDialogBlankSlateOpen: 'is-dialog-blank-slate-open',
    isDialogOpen: 'is-dialog-open',
    isDirty: 'is-dirty',
    isDisabled: 'is-disabled',
    isExpanded: 'is-expanded',
    isFixed: 'is-fixed',
    isInvalid: 'is-invalid',
    isLoading: 'is-loading',
    isMouseOver: 'is-mouseover',
    isSorted: 'is-sorted',
    isVisible: 'is-visible',
});

/**
 * The main button that is used as Call to Actions (CTAs) or [form submit buttons](/buttons/form-submit).
 */
const Button = ({
    className,
    children,
    // eslint-disable-next-line react/prop-types
    disabled,
    isDanger,
    isSecondary,
    qaHook,
    size,
    text,
    url,
    ...props
}) => {
    const classList = classNames(
        {
            'c-button': true,
            'c-button--danger': isDanger,
            'c-button--secondary': isSecondary,
            [STATE_HOOKS.isDisabled]: disabled && url,
            [`qa-button-${qaHook}`]: qaHook,
            [`c-button--${size}`]: size,
        },
        className
    );
    const classNameButtonTextNode = 'c-button__text';
    // Tag needs to be uppercase to work
    const Tag = url ? 'a' : 'button';
    return (
        <Tag
            className={classList}
            disabled={disabled && !url}
            href={url}
            tabIndex={url && disabled ? '-1' : null}
        >
            {
                <span className="c-button__inner">
                    <span className={classNameButtonTextNode}>{text}</span>
                    {children}
                </span>
            }
        </Tag>
    );
};

Button.propTypes = {
    /**
     * Colors a button red to indicate a high risk action.
     */
    isDanger: PropTypes.bool,
    /**
     * Colors a button grey for less important actions.
     */
    isSecondary: PropTypes.bool,
    /**
     * Adds a unique hook for automated tests.
     */
    qaHook: PropTypes.string,
    /**
     * The size of the button.
     */
    size: PropTypes.oneOf(['small', 'large']),
    /**
     * The button text, which clearly describes the action.
     */
    text: PropTypes.string.isRequired,
    /**
     * Makes a button a link and the provided string should be a URL.
     */
    url: PropTypes.string,
};

/**
 * ☟☟☟
 * @docs-further-props-allowed-values
 * _`url` not applied:_
 * * [`autoFocus`](http://www.wufoo.com/html5/attributes/02-autofocus.html)
 * * [`name`](http://www.wufoo.com/html5/attributes/32-name.html)
 * * [`value`](http://www.wufoo.com/html5/attributes/29-value.html)
 *
 * _`url` applied:_
 * * [`target`](https://html.spec.whatwg.org/multipage/semantics.html#attr-hyperlink-target)
 *
 * _both:_
 * * [`disabled`](http://www.wufoo.com/html5/attributes/30-disabled.html)
 * ☝☝☝
 */

/**
 * ☟☟☟
 * @docs-further-props-desc
 * **Examples:**
 * ```
 * <Button onClick={someFunc} />
 * <Button autoFocus />
 * <Button name="someName" />
 * <Button target="_blank" url="someUrl" />
 * <Button disabled />
 * ```
 * ☝☝☝
 */

export { Button };
