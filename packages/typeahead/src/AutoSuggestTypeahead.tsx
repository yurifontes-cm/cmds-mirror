import React, {PureComponent} from 'react';
import {Typeahead, TypeaheadProps} from './Typeahead';

interface AutoSuggestTypeaheadProps extends TypeaheadProps {
    defaultValue: any;
    isCreatable?: boolean;
}

interface AutoSuggestTypeaheadState {
    inputValue?: string;
    value?: string;
}

class AutoSuggestTypeahead extends PureComponent<AutoSuggestTypeaheadProps, AutoSuggestTypeaheadState> {

    constructor(props: AutoSuggestTypeaheadProps) {
        super(props);

        this.state = {
            inputValue: '',
            value: props.defaultValue as any,
        };
    }

    componentDidUpdate(prevProps: AutoSuggestTypeaheadProps) {
        // for the blank value updated asynchronously
        if (prevProps.defaultValue !== this.props.defaultValue) {
            this.setState({...this.state, value: this.props.defaultValue as any});
        }
    }

    handleChange = (value: {value: string; label: string}) => {
        this.setState({
            ...this.state,
            value: value.label,
        });

        this.props.onChange!(value, {action: 'select-option', option: undefined});
    };

    handleInputChange = (value: string, reason: {action: string}) => {
        if (reason.action === 'set-value' || reason.action === 'input-blur' || reason.action === 'menu-close') {
            return;
        }

        this.setState({
            ...this.state,
            inputValue: value,
        });

        if (this.props.onInputChange) {
            this.props.onInputChange(value);
        }
    };

    handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
         // @ts-ignore
        this.props.onChange!({value: e.target.value}, {action: 'select-option', option: undefined});
    };

    creatableHandleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        this.setState({inputValue: ''});

        if (this.props.defaultValue && !this.state.value) {
            this.setState({value: this.props.defaultValue as any});
        }

        if (this.props.onBlur) {
            this.props.onBlur(e);
        }
    };

    creatableHandleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        e.persist();
        this.setState({inputValue: this.state.value}, () => e.target.select());

        if (this.props.onFocus) {
            this.props.onFocus();
        }
    };

    creatableHandleInputChange = (inputValue: any, actionMeta: any) => {
        if (
            actionMeta.action === 'set-value' ||
            actionMeta.action === 'menu-close' ||
            actionMeta.action === 'input-blur'
        ) {
            return;
        }

        this.setState({
            inputValue,
        });

        if (!inputValue) {
            this.setState({
                value: '',
            });
        }

        if (this.props.onInputChange) {
            this.props.onInputChange(inputValue);
        }
    };

    // nope, can't be null
    creatableHandleChange = (newValue: {label: string}) => {

        this.setState({
            ...this.state,
            value: newValue.label,
            inputValue: '',
        });

        if (this.props.onChange) {
            // @ts-ignore
            this.props.onChange(newValue, {action: 'select-option', option: undefined});
        }
    };

    render() {

        const {
            noOptionsMessage = (inputObj: {inputValue: string}) => null,
            isCreatable,
            ...reactSelectProps
        } = this.props;

        const {inputValue, value} = this.state;

        return (
                <Typeahead
                    {...reactSelectProps}
                    isCreateable={true}
                    value={{value: value as string, label: value as string}}
                    inputValue={inputValue}
                    noOptionsMessage={noOptionsMessage}
                    onBlur={this.creatableHandleBlur as any}
                    onFocus={this.creatableHandleFocus as any}
                    onInputChange={this.creatableHandleInputChange as any}
                    onChange={this.creatableHandleChange as any}
                />
        )
    }
}

export {AutoSuggestTypeahead};
