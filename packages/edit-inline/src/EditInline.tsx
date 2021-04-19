import React, {useState, useEffect} from 'react';
import classNames from 'classnames';
import {ReactClickOutside} from '@cm-utils/react-click-outside';

import './EditInline.scss';

interface EditInlineProps {
    ariaLabel: string;
    buttonText: string;
    id: string;
    isInvalid?: boolean;
    value: string;
}

const EditInline = ({
    ariaLabel,
    buttonText = 'Rename',
    isInvalid,
    id,
    value,
}: EditInlineProps) => {

    const [savedValue, setSavedValue] = useState('');

    const [temporarySavedValue, setTemporarySavedValue] = useState('');

    useEffect(() => {
        setSavedValue(value);
        setTemporarySavedValue(value);
    }, [value]);

    const [isEditable, setIsEditable] = useState(false);

    const onCommit = () => {
        setSavedValue(temporarySavedValue);
        setIsEditable(false);
    }

    const onCancel = () => {
        setTemporarySavedValue(savedValue);
        setIsEditable(false);
    }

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
                                'cmds-edit-inline__edit-button': true,
                                [`qa-edit-inline-button-${id}`]: true,
                            })}
                            onClick={() => {}}
                            type="button">
                            {buttonText}
                        </button>
                    </div>
                    : <ReactClickOutside
                        callback={onCancel} id={`click-outside-${id}`}>
                        <div className="cmds-edit-inline__inner">
                            <div
                                className="cmds-edit-inline__pseudo-fieldset" onKeyDown={() => {
                                // todo: add escape and enter later
                            }}>
                                <fieldset>
                                    <legend className="cmds-edit-inline__legend cmds-g-visuallyhidden">{ariaLabel}</legend>

                                    <input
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
                                <div>
                                    <button type="button" onClick={onCommit}>Save</button>
                                    <span>or</span>
                                    <button type="button" onClick={onCancel}>cancel</button>
                                </div>
                        </div>
                    </div>
                </ReactClickOutside>}
        </div>
    )
}

export {EditInline};