import React, {forwardRef} from 'react';
import {FileInput as SolarFileInput} from '@solar/react-file-input';
import {FormHint} from '@cmds/form-hint';
import classNames from 'classnames';
import './FileInput.scss';

interface FileInputProps {
    /**
     * File types that the input accepts. Default all. File type extensions should be comma separated.
     */
    accept?: string;
    /**
     * Text for the button in the FileInput.
     */
    buttonName?: string;
    /**
     * Allows you to add descriptive text below the FileInput.
     */
    description?: React.ReactNode;
    /**
     * Determines whether the FileInput is in a disabled, non-interactive state.
     */
    disabled?: boolean;
    /**
     * Sets the error message, dependant on `isInvalid`.
     */
    errorMessage?: React.ReactNode;
    /**
     * The name or names of the file.
     */
    fileName?: string;
    /**
     * Visually hides the label.
     */
    hideLabel?: boolean;
    /**
     * A unique identifier for the FileInput.
     */
    id: string;
    /**
     * Signals that the component is in an invalid state.
     */
    isInvalid?: boolean;
    /**
     *  Provides a label for the component. Hide with `hideLabel`.
     */
    label: string;
    /**
     * Allows multiple files to be selected if true. Default value is false.
     */
    multiple?: boolean;
    /**
     * Callback for the change event.
     */
    onChange?: (event: React.FormEvent<HTMLInputElement>) => void;
    /**
     * Callback function to trigger on a click event.
     */
    onClick?: (event: React.FormEvent<HTMLInputElement>) => void;
    /**
     * Callback for the blur event.
     */
    onBlur?: (event: React.FormEvent<HTMLInputElement>) => void;
    /**
     * Text to show in the FileInput when there is no value.
     */
    placeholder?: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Allows the usage of React refs.
     */
    ref?: string;
    /**
     * Specifies the value of the FileInput.
     */
    value?: string;
}

/**
 * Write your component purpose here.
 */
const FileInput = forwardRef<HTMLInputElement, FileInputProps & React.HTMLProps<HTMLInputElement>>(
    (
        {
            accept,
            buttonName = 'Upload',
            description,
            disabled,
            errorMessage,
            fileName,
            hideLabel,
            id,
            isInvalid,
            label,
            multiple = false,
            onChange,
            onClick,
            onBlur,
            placeholder,
            qaOverride,
            value,
            tabIndex,
            style,
            ...props
        }: FileInputProps & React.HTMLProps<HTMLInputElement>,
        ref
    ) => {
        const showDescription = (
            <span>
                <span className="cmds-g-visuallyhidden">Browse your device for files.</span> {description}
            </span>
        );

        return (
            <div
                className={classNames({
                    'cmds-file-input': true,
                    'is-invalid': isInvalid,
                })}>
                <label
                    className={classNames({
                        'cmds-g-visuallyhidden': hideLabel,
                        'cmds-label': true,
                    })}
                    htmlFor={id}>
                    {label}
                </label>
                <SolarFileInput
                    {...props}
                    accept={accept}
                    className={classNames({
                        'cmds-file-input__input': true,
                        'qa-file-input-is-invalid': isInvalid,
                        'qa-file-input-is-disabled': disabled,
                    })}
                    inputBoxClassName="cmds-file-input__box"
                    buttonClassName="cmds-file-input__button"
                    buttonName={buttonName}
                    disabled={disabled}
                    id={id}
                    fileName={fileName}
                    multiple={multiple}
                    onChange={onChange}
                    placeholder={placeholder}
                    qaOverride={qaOverride}
                    aria-describedby={`${id}-hint`}
                    ref={ref}
                />
                {Boolean(description || isInvalid) && (
                    <FormHint
                        block={true}
                        description={showDescription}
                        errorMessage={errorMessage}
                        id={id}
                        isInvalid={isInvalid}
                    />
                )}
            </div>
        );
    }
);

export {FileInput};
