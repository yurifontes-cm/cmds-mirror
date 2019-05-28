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
    className?: string;
    label: string;
    isInvalid: boolean;
    id: string;
    onChange: (event: React.FormEvent<HTMLInputElement> | SimulatedChangeEvent) => void;
    onEditableChange: (arg: EditableChange) => void;
    children?:
        | React.ReactElement<HTMLElement>[]
        | React.ReactElement<HTMLElement>
        | JSX.Element
        | JSX.Element[]
        | string;
    type: 'text' | 'number';
    editButtonText: string;
    required?: boolean;
    value: string;
}

type EditInlineState = {
    isActive: boolean;
    savedValue: string;
};

/**
 * A component that allows text to be edited inline. The functionality becomes available when the non-editable version of the text is
 * clicked. This component accepts additional children so that a button or “cancel” link can be added.
 */

class EditInline extends PureComponent<EditInlineProps, EditInlineState> {
    static propTypes = {
        /**
         * Extensible class names
         */
        className: PropTypes.string,
        /**
         *  Signals if the input is required
         */
        label: PropTypes.string,
        /**
         *  Signals if the editInline is in an invalid state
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
         * Input type of the edit mode input
         */
        type: PropTypes.string,
        /**
         * Text value of the input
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

        switch (key) {
            case 'Enter': {
                return this.onCommitEditable();
            }
            case 'Escape': {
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
            className,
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
            ...props
        } = this.props;

        const {isActive} = this.state;

        return (
            <div
                className={classNames(
                    {
                        'cmds-edit-inline': true,
                    },
                    className
                )}>
                {isActive ? (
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
