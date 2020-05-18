import React, {PureComponent} from 'react';
import {Typeahead, TypeaheadProps} from './Typeahead';

interface AutoSuggestTypeaheadProps extends TypeaheadProps {}

interface AutoSuggestTypeaheadState {
    inputValue?: string;
    value?: string;
}

class AutoSuggestTypeahead extends PureComponent<AutoSuggestTypeaheadProps, AutoSuggestTypeaheadState> {

    constructor(props: AutoSuggestTypeaheadProps) {
        super(props);

        this.state = {
            inputValue: '',
            value: props.defaultValue as string,
        };
    }

    componentDidUpdate(prevProps: AutoSuggestTypeaheadProps) {
        // for the blank value updated asynchronously
        if (prevProps.defaultValue !== this.props.defaultValue) {
            this.setState({...this.state, value: this.props.defaultValue as string});
        }
    }

    handleChange = (value: {value: string; label: string}) => {
        this.setState({
            ...this.state,
            value: value && value.label,
        });

        this.props.onChange(value);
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
        this.props.onChange({value: e.target.value});
    };

    creatableHandleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        this.setState({inputValue: ''});

        if (this.props.defaultValue && !this.state.value) {
            this.setState({value: this.props.defaultValue as string});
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
    creatableHandleChange = (newValue: any) => {

        this.setState({
            ...this.state,
            value: newValue && newValue.label,
            inputValue: '',
        });

        if (this.props.onChange) {
            this.props.onChange(newValue);
        }
    };

    render() {

        const {
            ...reactSelectProps
        } = this.props;

        const {inputValue, value} = this.state;

        return (
                <Typeahead
                    {...reactSelectProps}
                    isCreateable={true}
                    value={{value: value as string, label: value as string}}
                    inputValue={inputValue}
                    onBlur={this.creatableHandleBlur as any}
                    onFocus={this.creatableHandleFocus as any}
                    onInputChange={this.creatableHandleInputChange as any}
                    onChange={this.creatableHandleChange as any}
                />
        )
    }
}

export {AutoSuggestTypeahead};
