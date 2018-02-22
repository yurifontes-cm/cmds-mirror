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
        onInputChange: PropTypes.func,
        onSelectChange: PropTypes.func,
    };

    static defaultProps = {
        id: uuid.v4(),
        maxLength: 255,
    };

    render() {
        const {errorMessage, id, isInvalid, isFocused, children, onSelectChange, onInputChange} = this.props;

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
                <Input id={`${id}-input`}
                    onChange={onInputChange}
                    {...ref}
                />
                <Select id={`${id}-select`}
                    onChange={onSelectChange}
                >
                    {children}
                </Select>
                {isInvalid &&
                    <FormHint block={true}
                        errorMessage={errorMessage}
                        id={`${id}-helper`}
                        isInvalid={isInvalid}
                    />
                }
            </div>
        );
    }
}

export {InputSelect};
