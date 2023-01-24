import React, {useState, useEffect, useRef} from 'react';
import classNames from 'classnames';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import FocusLock from 'react-focus-lock';

import './EditInline.scss';

interface EditInlineProps {
    /**
     * Supplies an accessible label for the component.
     */
    ariaLabel: string;
    /**
     * Text for the call to action.
     */
    buttonText?: string;
    /**
     * A function that is called when the component is exited out of the editable state, by either mouse or keyboard. In the `confirm` type, this will also be called when “Cancel” is clicked.
     */
    onExit?: () => void;
    /**
     * A function that is called when the component is saved in the editable state.
     */
    onSave: (value: string) => void;
    /**
     * A function that is called to handle temporary state change before the user saves.
     */
    onTempChange?: (value: string) => void;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Signals if focus lock is disabled on the component.
     */
    isFocusLockDisabled?: boolean;
    /**
     * Signals if the component is in an invalid state.
     */
    isInvalid?: boolean;
    /**
     * Sets the component to require user input for successful form submission.
     */
    required?: boolean;
    /**
     * Determines the type of form interaction for the component, whether confirmation is required for saving.
     */
    type?: 'confirm' | 'basic';
    /**
     * The value of the text input.
     */
    value: string;
}

const EditInline = ({
    ariaLabel,
    buttonText,
    isInvalid,
    isFocusLockDisabled,
    id,
    onExit = () => {},
    onSave = () => {},
    onTempChange = () => {},
    required,
    type = 'confirm',
    value,
}: EditInlineProps) => {

    const [isEditable, setIsEditable] = useState(false);
    const [temporarySavedValue, setTemporarySavedValue] = useState('');
    const [savedValue, setSavedValue] = useState('');

    const editButtonRef = useRef(null);
    const screenReaderRef = useRef<HTMLElement>(null);

    const focusDisplayedValue = (editInlineId: string) => {
        const editInlineSelector = `.js-edit-inline-value-${editInlineId}`;
        console.log(editInlineSelector, 'selec')
        const displayedValue = document.querySelector(editInlineSelector);
        // const editInlineButton = document.querySelector('.cmds-edit-inline__value');
        // console.log(document.querySelector(editInlineSelector), 'displayedValue', displayedValue)
        // document.querySelector(editInlineSelector).focus();
console.log('FOCUSDISPLAYEDVAL');
        // if (!isEditable && displayedValue) {
            // (displayedValue as HTMLElement).focus();
            document.querySelector('.cmds-edit-inline__content').focus();
        // }

        // return;
    }

    const setSavedAlert = () => {
        setTimeout(() => {
            if (screenReaderRef.current) {
                screenReaderRef.current.textContent = 'Changes saved';
            }
        }, 0);

        setTimeout(() => {
            if (screenReaderRef.current) {
                screenReaderRef.current.textContent = '';
            }
        }, 1200);
    }

    useEffect(() => {
        // added for validation purposes.
        onTempChange(temporarySavedValue);
    }, [temporarySavedValue, onTempChange]);

    useEffect(() => {
        // when we get a new value from outside, set them in here.
        setSavedValue(value);
        setTemporarySavedValue(value);
    }, [value]);

    const onBasicCommit = () => {
        setIsEditable(false);
        setSavedAlert();
        focusDisplayedValue(id);
    }

    const onBasicCancel = () => {
        setIsEditable(false);
        onExit();
    }

    const onConfirmCommit = () => {
        // when you hit the save button, set the saved value, and leave isEditable
        setSavedValue(temporarySavedValue);
        setIsEditable(false);
        onSave(temporarySavedValue);
        setSavedAlert();
            document.querySelector('.cmds-edit-inline__content').focus();
    }

    const onConfirmCancel = () => {
        setTemporarySavedValue(savedValue);
        setIsEditable(false);
        onExit();
    }

    const onCommit = type === 'confirm' ? () => {onConfirmCommit()} : onBasicCommit;

    const onCancel = type === 'confirm' ? onConfirmCancel : onBasicCancel;

    const onValueChange = (event: React.FormEvent<HTMLInputElement>) => {
        const changeFunc = type === 'confirm' ? setTemporarySavedValue : onSave;

        changeFunc(event.currentTarget.value);
    }

    const onKeys = (event: React.KeyboardEvent) => {
        const {key} = event;

        switch(key) {
            case 'Enter': {
                onCommit();
                break;
            }
            case 'Escape': {
                onCancel();
                break;
            }
            default: {
                break;
            }
        }
    }

    return (
        <div
            className={classNames({
            'cmds-edit-inline': true,
            [`cmds-edit-inline--${type}`]: type,
            'is-invalid': isInvalid,
        })}>

            {!isEditable ? <div
                className="cmds-edit-inline__content"
                onClick={() => {
                    setIsEditable(true);
                }}>
                        <span role="alert" className="cmds-g-visuallyhidden" ref={screenReaderRef}></span>
                        <h1
                            className={classNames({
                                'cmds-edit-inline__value': true,
                                [`js-edit-inline-value-${id}`]: true,
                                'cmds-g-single-line-clamp': true,
                            })}
                        >
                            {savedValue}
                        </h1>
                        {buttonText
                        ? <button
                                aria-label={ariaLabel}
                                className={classNames({
                                'cmds-edit-inline__button': true,
                                [`qa-edit-inline-button-${id}`]: true,
                            })}
                                ref={editButtonRef}
                                onClick={() => {}}
                                type="button">
                            {buttonText}
                        </button> : null}
                    </div>
                    : <ReactClickOutside
                            callback={onCancel} id={`click-outside-${id}`}>
                        <FocusLock disabled={isFocusLockDisabled} autoFocus={true}>
                        <div className="cmds-edit-inline__inner">
                            <div
                                className="cmds-edit-inline__editable-field">
                                <div className="cmds-edit-inline__input-and-underline">
                                    <div className="cmds-edit-inline__underline">
                                        <fieldset className="cmds-edit-inline__fieldset">
                                            <legend className="cmds-edit-inline__legend cmds-g-visuallyhidden">{ariaLabel}</legend>

                                            <input
                                                onKeyDown={onKeys}
                                                autoComplete="off"
                                                autoCorrect="off"
                                                autoFocus={true}
                                                className={classNames({
                                                    'cmds-edit-inline__input': true,
                                                    [`qa-input-editable-${id}`]: true,
                                                    'is-invalid': isInvalid,
                                                })}
                                                id={id}
                                                required={required}
                                                onChange={onValueChange}
                                                type="text"
                                                value={type === 'confirm' ? temporarySavedValue : savedValue}
                                            />
                                        </fieldset>
                                    </div>
                                </div>
                                {type === 'confirm'
                                ? <div className="cmds-edit-inline__actions cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                                    <div>
                                        <button className="cmds-edit-inline__save-button qa-edit-inline-save-button" type="button" onKeyDown={onKeys} onClick={onCommit}>Save</button>
                                    </div>
                                    <div className="cmds-edit-inline__cancel-action">
                                        <div>or {` `}</div>
                                        <button
                                            className="cmds-edit-inline__cancel-button qa-edit-inline-cancel-button"
                                            type="button"
                                            onKeyDown={(event) => {

                                                const {key} = event;

                                                switch (key) {
                                                    case 'Escape': {
                                                        onCancel();
                                                        break;
                                                    }
                                                    default: {
                                                        return;
                                                    }
                                                }

                                            }}
                                            onClick={onCancel}
                                        >
                                            cancel
                                        </button>
                                    </div>
                                </div> : null }
                        </div>
                    </div>
                    </FocusLock>
                </ReactClickOutside>}
        </div>
    )
}

export {EditInline};