import React, {useRef, forwardRef, useEffect} from 'react';
import {Input as SolarInput} from '@solar/react-input';
import classNames from 'classnames';
import {IconButton} from '@cmds/button';
import {SearchIcon, CloseIcon} from '@cmds/icon';
import './SearchInput.scss';

interface Props {
    /**
     * Specifies if the SearchInput should have autocomplete functionality or explicitly turned off. See [MDN Documentation](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete) for more information.
     */
    autoComplete?: string;
    /**
     * Allows the SearchInput to become automatically focused. Only one element in a form is permitted to have this set to `true`.
     */
    autoFocus?: boolean;
    /**
     * Allows you to add a component or element that appears to the right of the SearchInput.
     */
    connectRight?: React.ReactNode | React.ReactNode[];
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
     * A function that is called when the search form is submitted.
     */
    onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
    /**
     * A function that is called when a change in the component is detected.
     */
    onChange: (event: React.FormEvent<HTMLInputElement>) => void;
    /**
     * A function that is called when the SearchInput is cleared.
     */
    onClear: () => void;
    /**
     * A function that is called when a key press is detected.
     */
    onKeyPress?: (event: React.KeyboardEvent) => void;
    /**
     * Allows the usage of React refs.
     */
    ref?: string;
    /**
     * Specifies the value inside of the SearchInput.
     */
    value?: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

const SearchInput = forwardRef<HTMLInputElement, Props>(
    (
        {
            autoFocus,
            connectRight,
            hideLabel = true,
            id,
            label,
            onChange,
            onClear,
            onKeyPress,
            onSubmit,
            qaOverride,
            value,
            ...props
        }: Props,
        ref
    ) => {
        const inputRef = useRef<HTMLInputElement>(null);

        const inputFocus = () => {
            if (inputRef && inputRef.current) {
                const inputWrapper = inputRef.current;

                const input = inputWrapper.querySelector('input');

                input!.focus();
            }
        };

        return (
            <div className="cmds-search-input">
                <form role="search" onSubmit={onSubmit}>
                    <label
                        className={classNames({
                            'cmds-g-visuallyhidden': hideLabel,
                            'cmds-label': true,
                        })}
                        htmlFor={id}>
                        {label}
                    </label>
                    <div className={classNames({'cmds-search-input__connect-right': connectRight})}>
                        <div
                            className={classNames({
                                'cmds-search-input__inner': true,
                                'cmds-search-input__connect-right-inner': connectRight,
                            })}
                            ref={inputRef}>
                            <div className="cmds-search-input__icon-wrapper">
                                <SolarInput
                                    {...props}
                                    onKeyPress={onKeyPress}
                                    aria-label={label}
                                    autoFocus={autoFocus}
                                    onChange={onChange}
                                    onKeyDown={(event) => {
                                        if (event.key === 'Escape') {
                                            onClear();
                                        }
                                    }}
                                    placeholder={label}
                                    className={classNames({
                                        'cmds-search-input__field': true,
                                        [`qa-search-input-${id}`]: id && !qaOverride,
                                        [`qa-${qaOverride}`]: qaOverride,
                                    })}
                                    id={id}
                                    type="search"
                                    value={value}
                                    ref={ref}
                                />
                                <div
                                    className={classNames({
                                        'cmds-search-input-icon': true,
                                        'cmds-search-input-icon--is-button': value,
                                    })}>
                                    {value ? (
                                        <IconButton
                                            appearance="simple"
                                            onClick={() => {
                                                onClear();
                                                inputFocus();
                                            }}
                                            id={`clear-search-${id}`}
                                            iconTitle="Clear search term">
                                            <CloseIcon isExactSize={true} size="16" />
                                        </IconButton>
                                    ) : (
                                        <SearchIcon size="16" />
                                    )}
                                </div>
                            </div>
                        </div>
                        {connectRight}
                    </div>
                </form>
            </div>
        );
    }
);

export {SearchInput};
