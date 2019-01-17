import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {SearchIcon} from '@cmds/icon';
import {FormHint} from '@cmds/form-hint';
import './Search.scss';

interface Props {
    className?: string,
    description?: string,
    errorBlock?: boolean,
    errorMessage?: string,
    id: string,
    isFocused?: boolean,
    isInvalid?: boolean,
    label: string,
    maxLength: number,
}
/**
 * An input optimized for search.
 */
class Search extends PureComponent<Props & React.HTMLProps<HTMLInputElement>> {
    static propTypes = {
        /** Allows the user to extend the classes of the input */
        className: PropTypes.string,
        /** Allows you to set a descriptive text below the input */
        description: PropTypes.string,
        /** Sets the form hint to be a block or be positioned absolutely */
        errorBlock: PropTypes.bool,
        /**  Sets the error message, dependant on isInvalid */
        errorMessage: PropTypes.string,
        /** A unique identifier for the component. */
        id: PropTypes.string.isRequired,
        /** Allows the input to become focused */
        isFocused: PropTypes.bool,
        /** Signals that the input is in an invalid state */
        isInvalid: PropTypes.bool,
        /**  Provides a label for the input. */
        label: PropTypes.string,
        /** Sets the maximum length of the input */
        maxLength: PropTypes.number,
    };

    static defaultProps = {
        errorBlock: true,
        maxLength: 255,
    };

    render() {
        const {description, label, isFocused, maxLength, id, isInvalid, className, errorBlock, errorMessage, ...props} = this.props;

        const ref = {
            ref: isFocused ?
                (input: any) => {
                    if (isFocused && input) {
                        input.focus();
                    }
                } :
                null,
        };

        return (
            <div className={
                classNames({
                    'cmds-input__wrapper': true,
                }, className)

            }>
                <div
                    className={classNames(
                        {
                            'cmds-search': true,
                        }
                    )}
                >
                    <label
                        className={classNames({
                            'cmds-g-visuallyhidden': true,
                        })}
                        htmlFor={id}
                    >
                        {label}
                    </label>
                    <SearchIcon className="cmds-search__icon"
                        size="32" />
                    <div>
                        <input
                            {...props}
                            aria-describedby={description || isInvalid ? `${id}-helper` : undefined}
                            aria-invalid={isInvalid || undefined}
                            className={classNames(
                                {
                                    'cmds-input': true,
                                    'cmds-search__input': true,
                                    'is-invalid': isInvalid,
                                    [`qa-input-${id}`]: true,
                                })}
                            id={id}
                            maxLength={maxLength}
                            type="text"
                            {...ref}
                        />
                    </div>
                </div>
                {Boolean(description || isInvalid) && (
                    <FormHint
                        block={errorBlock}
                        description={description}
                        errorMessage={errorMessage}
                        id={`${id}-helper`}
                        isInvalid={isInvalid}
                    />
                )}
            </div>
        );
    }
}

export {Search};
