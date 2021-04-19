import React, {useState, useEffect, useRef} from 'react';
import classNames from 'classnames';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {usePrevious} from '@cm-utils/use-previous';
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
    type?: 'confirm' | 'basic';
    value: string;
}

/**
 * TODOs:
 * fix styling of save or cancel buttons
 * reduce the bounce
 * configuration for no 'save or cancel' buttons
 *
 */

const EditInline = ({
    ariaLabel,
    buttonText = 'Rename',
    isInvalid,
    isFocusLockDisabled,
    id,
    onSave = () => {},
    onTempChange = () => {},
    type = 'confirm',
    value,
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

    const previousEditable = usePrevious(isEditable);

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


    /**
     * How do things change between the default and live version?
     * - all onCommit and onCancel do is change isEditable
     * - onSave is triggered on every single change
     */

    return (
        <div className="cmds-edit-inline">
            {!isEditable ? <div
                className="cmds-edit-inline__content"
                onClick={() => {
                        setIsEditable(true);
                    }}>
                        <h1 aria-live="assertive" className="cmds-edit-inline__value">
                            {savedValue}
                        </h1>
                        <button
                            aria-label={ariaLabel}
                            className={classNames({
                                'cmds-edit-inline__button': true,
                                [`qa-edit-inline-button-${id}`]: true,
                            })}
                            ref={editButtonRef}
                            onClick={() => {}}
                            type="button">
                            {buttonText}
                        </button>
                    </div>
                    : <ReactClickOutside
                        callback={onCancel} id={`click-outside-${id}`}>
                        <FocusLock disabled={isFocusLockDisabled} autoFocus={true}>
                        <div className="cmds-edit-inline__inner">
                            <div
                                className="cmds-edit-inline__editable-field">
                                <div className="cmds-edit-inline__input-and-underline">
                                    <fieldset>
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
                                            onChange={onValueChange}
                                            type="text"
                                            value={type === 'confirm' ? temporarySavedValue : savedValue}
                                        />
                                        <span aria-hidden="true" className="cmds-edit-inline__underline" />
                                    </fieldset>
                                </div>
                                {type === 'confirm'
                                ? <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                                    <button className="cmds-edit-inline__save-button" type="button" onKeyDown={onKeys} onClick={onCommit}>Save</button>
                                    <span>or</span>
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
                                </div> : null }
                        </div>
                    </div>
                    </FocusLock>
                </ReactClickOutside>}
        </div>
    )
}

export {EditInline};