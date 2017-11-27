import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {Button} from '@cmds/button';
import {ClickOutside} from '@cmds/clickoutside';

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

const getButtonText = isSaving => {
    return !isSaving ? i18n['en-us'].save : i18n['en-us'].saving;
};

const getInputText = (localText, editableText) => {
    return localText !== null ? localText : editableText;
};

class EditInline extends PureComponent {
    static propTypes = {
        disabledCondition: PropTypes.bool,
        /**
         * The text that is editable.
         */
        editableText: PropTypes.string,
        editableTextAssistive: PropTypes.string,
        editableTextElement: PropTypes.string,
        editableTextLabel: PropTypes.string,
        editableTextTitle: PropTypes.string,
        editCallback: PropTypes.func,
        error: PropTypes.object,
        errorDescribedById: PropTypes.string,
        id: PropTypes.string,
        /**
         * State can be controlled outside of CMDS.
         * @type {Boolean}
         */
        isRequired: PropTypes.bool,
        isSaving: PropTypes.bool,
        justSaved: PropTypes.bool,
        labelText: PropTypes.string,
        legendText: PropTypes.string,
        maxLength: PropTypes.number,
        minWidth: PropTypes.number,
        onCancel: PropTypes.func,
        onChange: PropTypes.func,
        onSave: PropTypes.func,
        showSaveButton: PropTypes.bool,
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

    keyControls = event => {
        const {key} = event;
        const keyMap = {
            default: () => {},
            Escape: this.cancelEdit(),
        };

        return;

        // keyMap[key || 'default']();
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
        console.log('you clicked outside');
        this.onSubmit();
    };

    render() {
        const {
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
            <div className="cmds-edit-inline">
                {!inEditMode ? (
                    <div className="cmds-edit-inline__content">
                        <Tag className="cmds-edit-inline__value"
                            onClick={this.onClick}
                        >
                            {getInputText(localText, editableText)}
                        </Tag>
                        <button className="cmds-edit-inline__button"
                            onClick={this.onClick}
                            type="button"
                        >
                            {editableTextTitle}
                            <span className="h-hide-visually">{editableTextAssistive}</span>
                        </button>
                    </div>
                ) : (
                    <ClickOutside callback={this.clickOutside}>
                        <div>
                            <form {...props}
                                className="cmds-edit-inline__form"
                                noValidate={true}
                                onSubmit={this.onSubmit}
                            >
                                <div className="cmds-edit-inline__pseudo-fieldset">
                                    <fieldset>
                                        <legend className="cmds-edit-inline__legend h-hide-visually">Edit name</legend>

                                        <input
                                            {...props}
                                            aria-invalid={error ? true : null}
                                            autoFocus={true}
                                            className={classNames({
                                                'cmds-edit-inline__input': true,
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
                                            className="cmds-edit-inline__underline"
                                        />
                                    </fieldset>
                                </div>
                                {showSaveButton && (
                                    <Button
                                        appearance="secondary"
                                        className="cmds-button"
                                        disabled={(emptyInput && isRequired) || isSaving || disabledCondition}
                                        size="small"
                                        type="submit"
                                    >
                                        {getButtonText(isSaving)}
                                    </Button>
                                )}
                                {!isSaving && (
                                    <div className="cmds-cancel-inline">
                                        {showSaveButton && <span>{i18n['en-us'].or}</span>}
                                        <Button className="cmds-button-link"
                                            onClick={this.cancelEdit}
                                            type="button"
                                        >
                                            {i18n['en-us'].cancel}
                                        </Button>
                                    </div>
                                )}
                            </form>
                        </div>
                    </ClickOutside>
                )}
            </div>
        );
    }
}

export {EditInline};
