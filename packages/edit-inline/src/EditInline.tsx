import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {ReactClickOutside} from '@cm-utils/react-click-outside';

import './EditInline.scss';

type EditableChange = {
    editable: boolean;
    cancelled: boolean;
};

type SimulatedChangeEvent = {
    target: {
        value: string;
    };
    currentTarget: {
        value: string;
    }
}

interface EditInlineProps {
    isControlledOpen?: boolean;
    onCommitChange?: (key: string) => void;
    label: string;
    isInvalid: boolean;
    id: string;
    onChange: (event: React.FormEvent<HTMLInputElement> | SimulatedChangeEvent) => void;
    onEditableChange: (arg: EditableChange) => void;
    children?: React.ReactNode | React.ReactNode[];
    type: 'text' | 'number';
    editButtonText: string;
    required?: boolean;
    value: string;
}

type EditInlineState = {
    isActive: boolean;
    savedValue: string;
};

class EditInline extends PureComponent<EditInlineProps, EditInlineState> {
    static propTypes = {
        /**
         * Custom text for the edit button.
         */
        editButtonText: PropTypes.string.isRequired,
        /**
         *  Provides a label for the component.
         */
        label: PropTypes.string.isRequired,
        /**
         *  Signals if the component is in an invalid state.
         */
        isInvalid: PropTypes.bool,
        /**
         *  A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         *  onChange event listener for the input
         */
        onChange: PropTypes.func,
        /**
         * Provides manual control of edit mode.
         */
        isControlledOpen: PropTypes.bool,
        /**
         * Provides a hook to the escape key and enter key being pressed.
         */
        onCommitChange: PropTypes.func,
        /**
         * Hook to emit the state change. Produces an object with the following type {editable: boolean, cancelled: boolean}
         */
        onEditableChange: PropTypes.func,
        /**
         * Accepts a child component which has the following events available:
         * - onOpenEditable,
         * - onCancelEditable,
         * - onCommitEditable
         */
        children: PropTypes.node,
        /**
         * Sets the component to require user input for successful form submission.
         */
        required: PropTypes.bool,
        /**
         * Specifies the type of the input in editable mode.
         */
        type: PropTypes.string,
        /**
         * Specifies the value inside of the input.
         */
        value: PropTypes.string,
    };

    static defaultProps = {
        isInvalid: false,
        onChange: () => {},
        onEditableChange: () => {},
        type: 'text',
    };

    constructor(props: EditInlineProps) {
        super(props);

        this.state = {
            isActive: false,
            savedValue: '',
        };
    }

    keyControls = (event: React.KeyboardEvent<HTMLElement>) => {
        const {key} = event;
        const {onCommitChange = () => {}} = this.props;

        switch (key) {
            case 'Enter': {
                onCommitChange(key);
                return this.onCommitEditable();
            }
            case 'Escape': {
                onCommitChange(key);
                return this.onCancelEditable();
            }
            default: {
                return null;
            }
        }
    };

    onOpenEditable = () => {
        const {onEditableChange, value} = this.props;

        onEditableChange({editable: true, cancelled: false});

        this.setState((currentState) => {
            return {
                ...currentState,
                isActive: true,
                savedValue: value,
            };
        });
    };

    onCommitEditable = () => {
        const {onEditableChange, value} = this.props;

        onEditableChange({editable: false, cancelled: false});

        this.setState((currentState) => {
            return {
                ...currentState,
                isActive: false,
                savedValue: value,
            };
        });
    };

    onCancelEditable = () => {
        const {onEditableChange, onChange} = this.props;

        onEditableChange({editable: false, cancelled: true});

        this.setState((currentState) => {
            const {savedValue} = currentState;

            const resetValue = {
                value: savedValue,
            }

            const simulatedChangeEvent = {
                target: resetValue,
                currentTarget: resetValue,
            };

            onChange(simulatedChangeEvent);

            return {
                ...currentState,
                isActive: false,
            };
        });
    };

    render() {
        const {
            required,
            value,
            label,
            id,
            isInvalid,
            editButtonText,
            onChange,
            type,
            children,
            onEditableChange,
            isControlledOpen,
            ...props
        } = this.props;

        const {isActive} = this.state;

        const activeState = isControlledOpen === undefined ? isActive : isControlledOpen;

        return (
            <div
                className="cmds-edit-inline">
                {activeState ? (
                    <ReactClickOutside callback={this.onCommitEditable} id={`click-outside-${id}`}>
                        <div className="cmds-edit-inline__inner">
                            <div className="cmds-edit-inline__pseudo-fieldset" onKeyDown={this.keyControls}>
                                <fieldset>
                                    <legend className="cmds-edit-inline__legend cmds-g-visuallyhidden">{label}</legend>

                                    <input
                                        {...props}
                                        autoFocus={true}
                                        className={classNames({
                                            'cmds-edit-inline__input': true,
                                            [`qa-input-editable-${id}`]: true,
                                            'is-invalid': isInvalid,
                                        })}
                                        id={id}
                                        onChange={onChange}
                                        type={type}
                                        value={value}
                                    />
                                    <span aria-hidden="true" className="cmds-edit-inline__underline" />
                                </fieldset>
                            </div>
                            {React.Children.toArray(children).map((child: any, index: number) => {
                                return React.cloneElement(child, {
                                    onOpenEditable: this.onOpenEditable,
                                    onCommitEditable: this.onCommitEditable,
                                    onCancelEditable: this.onCancelEditable,
                                });
                            })}
                        </div>
                    </ReactClickOutside>
                ) : (
                    <div className="cmds-edit-inline__content" onClick={this.onOpenEditable}>
                        <h1 aria-live="assertive" className="cmds-edit-inline__value">
                            {value}
                        </h1>
                        <button
                            aria-label={label}
                            className={classNames({
                                'cmds-edit-inline__button': true,
                                [`qa-edit-inline-button-${id}`]: true,
                            })}
                            onClick={this.onOpenEditable}
                            type="button">
                            {editButtonText}
                        </button>
                    </div>
                )}
            </div>
        );
    }
}

export {EditInline};
