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
    id: string;
    isFocusLockDisabled?: boolean;
    isInvalid?: boolean;
    value: string;
}

const EditInline = ({
    ariaLabel,
    buttonText = 'Rename',
    isInvalid,
    isFocusLockDisabled,
    id,
    onSave = () => {},
    value,
}: EditInlineProps) => {

    const [savedValue, setSavedValue] = useState('');

    const editButtonRef = useRef(null);

    const [temporarySavedValue, setTemporarySavedValue] = useState('');

    useEffect(() => {
        // when we get a new value from outside, set them in here.
        setSavedValue(value);
        setTemporarySavedValue(value);
    }, [value]);

    const [isEditable, setIsEditable] = useState(false);

    const previousEditable = usePrevious(isEditable);

    const onCommit = () => {
        // when you hit the save button, set the saved value, and leave isEditable
        setSavedValue(temporarySavedValue);
        setIsEditable(false);
        onSave(temporarySavedValue);
    }

    const onCancel = () => {
        setTemporarySavedValue(savedValue);
        setIsEditable(false);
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
        <div className="cmds-edit-inline">
            {!isEditable ? <div
                className="cmds-edit-inline__content" style={{display: 'grid', gridGap: '8px', gridTemplateColumns: 'max-content min-content'}}
                onClick={() => {
                        setIsEditable(true);
                    }}>
                        <h1 aria-live="assertive" className="cmds-edit-inline__value">
                            {savedValue}
                        </h1>
                        <button
                            aria-label={ariaLabel}
                            className={classNames({
                                'cmds-edit-inline__edit-button': true,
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
                                className="cmds-edit-inline__pseudo-fieldset" style={{display: 'grid', gridGap: '8px', gridTemplateColumns: '1fr min-content'}}>
                                <div>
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
                                            onChange={(event) => {
                                                setTemporarySavedValue(event.currentTarget.value);
                                            }}
                                            type="text"
                                            value={temporarySavedValue}
                                        />
                                        <span aria-hidden="true" className="cmds-edit-inline__underline" />
                                    </fieldset>
                                </div>
                                <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                                    <button className="cmds-edit-inline__save-button" type="button" onKeyDown={onKeys} onClick={onCommit}>Save</button>
                                    <span>or</span>
                                    <button
                                        className="cmds-edit-inline__cancel-button" type="button" onKeyDown={(event) => {

                                        const {key} = event;

                                        switch (key) {
                                            case 'Enter': {
                                                onCancel();
                                                break;
                                            }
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
                        </div>
                    </div>
                    </FocusLock>
                </ReactClickOutside>}
        </div>
    )
}

export {EditInline};