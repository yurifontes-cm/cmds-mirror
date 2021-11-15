import React, {forwardRef} from 'react';
import classNames from 'classnames';
import {SearchIcon, CloseIcon} from '@cmds/icon';
import './SearchInput.scss';

interface Props {
    /**
     * Specifies if the Input should have autocomplete functionality or explicitly turned off. See [MDN Documentation](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete) for more information.
     */
    autocomplete?: string;
    /**
     * Allows the input to become automatically focused. Only one element in a form is permitted to have this set to `true`.
     */
    autoFocus?: boolean;
    /**
     * Allows the usage of React refs.
     */
    ref?: string;
    /**
     * Visually hides the label.
     */
    hideLabel?: boolean;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     *  Provides both a label and placeholder for the component, which is hidden by default.
     */
    label: string;
    /**
     * Specifies the value inside of the Input.
     */
    value?: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

const SearchInput = forwardRef<HTMLInputElement, Props & React.HTMLProps<HTMLInputElement>>(({
    autoFocus,
    hideLabel = true,
    id,
    label,
    qaOverride,
    ...props
}: Props & React.HTMLProps<HTMLInputElement>, ref) => {

    return (
        <div className="cmds-search-input">
            <label
                className={classNames({
                    'cmds-g-visuallyhidden': hideLabel,
                    'cmds-label': true,
                })}
                htmlFor={id}>
                {label}
            </label>
            <div className="cmds-search-input__inner">
                <input
                    {...props}
                    aria-describedby={`${id}-hint`}
                    aria-label={label}
                    placeholder={label}
                    autoFocus={autoFocus}
                    className={classNames({
                        'cmds-search-input__field': true,
                        [`qa-search-input-${id}`]: id && !qaOverride,
                        [`qa-${qaOverride}`]: qaOverride,
                    })}
                    id={id}
                    type="search"
                    ref={ref}
                />
                <div className="cmds-search-input__icon">
                    <SearchIcon size="16" />
                </div>
            </div>
        </div>
    );
});

export {SearchInput};