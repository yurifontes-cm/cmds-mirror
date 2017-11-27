import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {Button} from '@cmds/button';
import './EditInline.scss';

// TODO: Replace i18n refs
// TODO: Replace formroot component
// TODO: Create Clickoutside component
// TODO: Escape key close component?
// TODO: What to replace button link?

const getButtonText = isSaving => {
    return !isSaving ? i18n('en-US')('buttonText')('formSubmit') : i18n('en-US')('buttonText')('formSubmitInProgress');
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
        editableTextTitle: i18n('en-US')('assistiveText')('inlineEdit'),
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

        keyMap[key || 'default']();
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

        const classList = classNames({
            'c-edit-text-inline__input': true,
            'is-invalid': (isRequired && emptyInput) || error,
        });

        const Tag = editableTextElement;

        return (
            <div className="c-edit-text-inline">
                {!inEditMode ? (
                    <div className="c-edit-text-inline__content">
                        <Tag className="c-edit-text-inline__value"
                            onClick={this.onClick}
                        >
                            {getInputText(localText, editableText)}
                        </Tag>
                        <button className="c-edit-text-inline__button"
                            onClick={this.onClick}
                            type="button"
                        >
                            {editableTextTitle}
                            <span className="h-hide-visually">{editableTextAssistive}</span>
                        </button>
                    </div>
                ) : (
                    <ClickOutside callback={this.clickOutside}>
                        <div onKeyDown={this.keyControls}>
                            <form {...props}
                                className="c-edit-text-inline__form"
                                noValidate={true}
                                onSubmit={this.onSubmit}
                            >
                                <div className="c-edit-text-inline__pseudo-fieldset">
                                    <fieldset>
                                        <legend className="c-edit-text-inline__legend h-hide-visually">
                                            {i18n('en-US')('assistiveText')('inlineEditFormLegend')}
                                        </legend>

                                        <input
                                            {...props}
                                            aria-invalid={error ? true : null}
                                            autoFocus={true}
                                            className={classList}
                                            id={id}
                                            maxLength={maxLength}
                                            onChange={this.onChange}
                                            onFocus={this.onFocus}
                                            style={minWidth ? {minWidth} : null}
                                            type="text"
                                            value={getInputText(localText, editableText)}
                                        />
                                        <span aria-hidden="true"
                                            className="c-edit-text-inline__underline"
                                        />
                                    </fieldset>
                                </div>
                                {showSaveButton && (
                                    <Button
                                        className="c-button"
                                        disabled={(emptyInput && isRequired) || isSaving || disabledCondition}
                                        isSecondary={true}
                                        size="small"
                                        text={getButtonText(isSaving)}
                                        type="submit"
                                    />
                                )}
                                {!isSaving && (
                                    <div className="c-cancel-inline">
                                        {showSaveButton && <span>or</span>}
                                        <ButtonLink
                                            className="c-button-link"
                                            onClick={this.cancelEdit}
                                            text={i18n('en-US')('buttonText')('secondaryCancel')}
                                            type="button"
                                        />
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
