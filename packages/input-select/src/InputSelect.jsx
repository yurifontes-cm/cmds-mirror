import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import {Input} from '@cmds/input';
import {Select} from '@cmds/select';
import {FormHint} from '@cmds/form-hint';
import uuid from 'uuid';
import classNames from 'classnames';
import './InputSelect.scss';

class InputSelect extends PureComponent {
    static propTypes = {
        errorMessage: PropTypes.string,
        id: PropTypes.string,
        isFocused: PropTypes.bool,
        isInvalid: PropTypes.bool,
        label: PropTypes.string,
        onInputChange: PropTypes.func,
        onSelectChange: PropTypes.func,
    };

    static defaultProps = {
        id: uuid.v4(),
        maxLength: 255,
    };

    render() {
        const {errorMessage, id, isInvalid, isFocused, label, children, onSelectChange, onInputChange} = this.props;

        const ref = {
            ref: isFocused ?
                input => {
                    if (isFocused && input) {
                        input.focus();
                    }
                } :
                null,
        };

        return (
            <div>
                <legend className="cmds-label">{label}</legend>
                <div className="cmds-input-select">
                    <div>
                        <Input hideLabel={true}
                            id={`${id}-input`}
                            onChange={onInputChange}
                            {...ref}
                        />
                    </div>
                    <div>
                        <Select hideLabel={true}
                            id={`${id}-select`}
                            onChange={onSelectChange}
                        >
                            {children}
                        </Select>
                    </div>
                    {isInvalid &&
                        <FormHint block={true}
                            errorMessage={errorMessage}
                            id={`${id}-helper`}
                            isInvalid={isInvalid}
                        />}
                </div>
            </div>
        );
    }
}

export {InputSelect};
