import React, {useState, useEffect, useRef} from 'react';
import classNames from 'classnames';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import FocusLock from 'react-focus-lock';

import './EditInline.scss';

interface EditInlineProps {
    ariaLabel: string;
    buttonText?: string;
    onSave: (value: string) => void;
    onTempChange?: (value: string) => void;
    id: string;
    isFocusLockDisabled?: boolean;
    isInvalid?: boolean;
    required?: boolean;
    type?: 'confirm' | 'basic';
    value: string;
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

const EditInline = ({
    ariaLabel,
    buttonText,
    isInvalid,
    isFocusLockDisabled,
    id,
    onSave = () => {},
    onTempChange = () => {},
    required,
    type = 'confirm',
    value,
    version = 'current',
}: EditInlineProps) => {

    const [savedValue, setSavedValue] = useState('');

    const editButtonRef = useRef(null);

    const [temporarySavedValue, setTemporarySavedValue] = useState('');

    useEffect(() => {
        // added for validation purposes.
        onTempChange(temporarySavedValue);
    }, [temporarySavedValue, onTempChange]);

    useEffect(() => {
        // when we get a new value from outside, set them in here.
        setSavedValue(value);
        setTemporarySavedValue(value);
    }, [value]);

    const [isEditable, setIsEditable] = useState(false);

    const onBasicCommit = () => {
        setIsEditable(false);
    }

    const onBasicCancel = () => {
        setIsEditable(false);
    }

    const onConfirmCommit = () => {
        // when you hit the save button, set the saved value, and leave isEditable
        setSavedValue(temporarySavedValue);
        setIsEditable(false);
        onSave(temporarySavedValue);
    }

    const onConfirmCancel = () => {
        setTemporarySavedValue(savedValue);
        setIsEditable(false);
    }

    const onCommit = type === 'confirm' ? onConfirmCommit : onBasicCommit;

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
            [`cmds-edit-inline--version-${version}`]: true,
            'is-invalid': isInvalid,
        })}>
            {!isEditable ? <div
                className="cmds-edit-inline__content"
                onClick={() => {
                        setIsEditable(true);
                    }}>
                        <h1 aria-live="assertive" className="cmds-edit-inline__value cmds-g-single-line-clamp">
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
                                            className="cmds-edit-inline__cancel-button" type="button" onKeyDown={(event) => {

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

                                        }} onClick={onCancel}>cancel</button>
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