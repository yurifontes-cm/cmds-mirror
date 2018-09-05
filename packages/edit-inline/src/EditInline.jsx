import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {Button} from '@cmds/button';
import {ReactClickOutside} from '@cm-utils/react-click-outside';

import './EditInline.scss';

const i18n = {
    'en-us': {
        cancel: 'cancel',
        edit: 'Edit',
        or: 'or',
        save: 'Save',
        saving: 'Saving…',
    },
};

export const getButtonText = isSaving => {
    return !isSaving ? i18n['en-us'].save : i18n['en-us'].saving;
};

export const getInputText = (localText, editableText) => {
    return localText !== null ? localText : editableText;
};

/**
 * A component that allows text to be edited and saved inline.
 *
 * ## Accessibility
 *
 * The `editableTextAssistive` prop should be provided in order for the screen reader to announce
 * the full description of what `editableTextTitle` does.
 */

// eslint-disable-next-line react/no-deprecated
class EditInline extends PureComponent {
    static propTypes = {
        /**
         * Signals if the input is disabled.
         */
        disabledCondition: PropTypes.bool,
        /**
         * The text that is editable.
         */
        editableText: PropTypes.string,
        /**
         * Assistive text for the input.
         */
        editableTextAssistive: PropTypes.string,
        /**
         * The HTML element used for the editable text.
         */
        editableTextElement: PropTypes.string,
        /**
         * A label for the component.
         */
        editableTextLabel: PropTypes.string,
        /**
         * A title for the button that activates the editable mode.
         */
        editableTextTitle: PropTypes.string,
        /**
         * Specify a callback for when the component is in the editable mode.
         */
        editCallback: PropTypes.func,
        /**
         * An object that specifies error messages.
         */
        error: PropTypes.object,
        /**
         * Identifier for the error message element.
         */
        errorDescribedById: PropTypes.string,
        /**
         * Allows you to specify an id.
         */
        id: PropTypes.string,
        /**
         * State can be controlled outside of CMDS.
         */
        isRequired: PropTypes.bool,
        /**
         * Signals if the input is currently saving.
         */
        isSaving: PropTypes.bool,
        /**
         * Signals if the input was just saved.
         */
        justSaved: PropTypes.bool,
        /**
         * A label for the component.
         */
        labelText: PropTypes.string,
        /**
         * Legend text for the component, visually hidden but available to screen readers.
         */
        legendText: PropTypes.string,
        /**
         * Specifies the maximum number of characters allowed in the text input.
         */
        maxLength: PropTypes.number,
        /**
         * Specifies the minimum width of the text input.
         */
        minWidth: PropTypes.string,
        /**
         * Specify a function for the cancel action.
         */
        onCancel: PropTypes.func,
        /**
         * Specify a function on change.
         */
        onChange: PropTypes.func,
        /**
         * Specify a function for the save action.
         */
        onSave: PropTypes.func,
        /**
         * Signals if the Save button is present.
         */
        showSaveButton: PropTypes.bool,
        /**
         * The value of the text inside the text input once in editable mode.
         */
        textValue: PropTypes.string,
    };

    static defaultProps = {
        disabledCondition: false,
        editableTextElement: 'span',
        editableTextTitle: i18n['en-us'].edit,
        editCallback: () => {},
        maxLength: 50,
        showSaveButton: false,
    };

    constructor(props) {
        super(props);

        this.state = {
            inEditMode: false,
            localText: null,
        };
    }

    componentWillReceiveProps(nextProps) {
        if (nextProps.justSaved) {
            this.setState({inEditMode: false});
        }
    }

    onClick = () => {
        const {editCallback, editableText} = this.props;

        editCallback(true);

        this.setState({
            inEditMode: true,
            localText: editableText,
        });
    };

    onChange = e => {
        const {value} = e.target;

        this.setState({
            localText: value,
        });
    };

    onFocus = e => {
        e.target.select();
    };

    cancelEdit = () => {
        const {editableText, editCallback} = this.props;

        editCallback(true);

        this.setState({
            inEditMode: false,
            localText: editableText,
        });
    };

    keyControls = e => {
        const {key} = e;

        switch (key) {
            case 'Escape': {
                return this.cancelEdit();
            }
            default: {
                return null;
            }
        }
    };

    onSubmit = () => {
        const {editableText, editCallback, onSave} = this.props;

        const {localText} = this.state;

        this.setState({
            inEditMode: false,
            localText: localText === '' ? editableText : localText,
        });

        editCallback(true);
        if (localText !== '') {
            onSave(localText);
        }
    };

    clickOutside = () => {
        this.onSubmit();
    };

    // eslint-disable-next-line complexity
    render() {
        const {
            className,
            disabledCondition,
            editableText,
            editableTextTitle,
            editableTextElement,
            editableTextLabel,
            editableTextAssistive,
            showSaveButton,
            error,
            errorDescribedById,
            maxLength,
            id,
            isRequired,
            isSaving,
            justSaved,
            labelText,
            legendText,
            onChange,
            onCancel,
            onSave,
            textValue,
            minWidth,
            ...props
        } = this.props;

        const {inEditMode, localText} = this.state;

        const emptyInput = !editableText;

        const Tag = editableTextElement;

        return (
            <div className={
                classNames({
                    'cmds-edit-inline': true,
                }, className)}>
                {!inEditMode ? (
                    <div className="cmds-edit-inline__content">
                        <Tag aria-live="assertive"
                            className="cmds-edit-inline__value"
                            onClick={this.onClick}>
                            {getInputText(localText, editableText)}
                        </Tag>
                        <button
                            aria-label={editableTextAssistive}
                            className="cmds-edit-inline__button"
                            onClick={this.onClick}
                            type="button"
                        >
                            {editableTextTitle}
                        </button>
                    </div>
                ) : (
                    <ReactClickOutside callback={this.clickOutside}>
                        <div onKeyDown={this.keyControls}>
                            <form {...props}
                                className="cmds-edit-inline__form"
                                noValidate={true}
                                onSubmit={this.onSubmit}>
                                <div className="cmds-edit-inline__pseudo-fieldset">
                                    <fieldset>
                                        <legend className="cmds-edit-inline__legend cmds-g-visuallyhidden">Edit name</legend>

                                        <input
                                            {...props}
                                            aria-invalid={error ? true : null}
                                            autoFocus={true}
                                            className={classNames({
                                                'cmds-edit-inline__input': true,
                                                [`qa-input-editable-${id}`]: true,
                                                'is-invalid': (isRequired && emptyInput) || error,
                                            })}
                                            id={id}
                                            maxLength={maxLength}
                                            onChange={this.onChange}
                                            onFocus={this.onFocus}
                                            style={minWidth ? {minWidth} : null}
                                            type="text"
                                            value={getInputText(localText, editableText)}
                                        />
                                        <span aria-hidden="true"
                                            className="cmds-edit-inline__underline" />
                                    </fieldset>
                                </div>
                                {showSaveButton && (
                                    <Button
                                        appearance="secondary"
                                        disabled={(emptyInput && isRequired) || isSaving || disabledCondition}
                                        id="save-edit"
                                        size="small"
                                        type="submit"
                                    >
                                        {getButtonText(isSaving)}
                                    </Button>
                                )}
                                {!isSaving && (
                                    <div className="cmds-cancel-inline">
                                        {showSaveButton && <span>{i18n['en-us'].or}</span>}

                                        <Button appearance="link"
                                            id="cancel-edit"
                                            onClick={this.cancelEdit}
                                            type="button">
                                            {i18n['en-us'].cancel}
                                        </Button>
                                    </div>
                                )}
                            </form>
                        </div>
                    </ReactClickOutside>
                )}
            </div>
        );
    }
}

export {EditInline};
