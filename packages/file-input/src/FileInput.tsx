import React, {useState, useEffect, useRef} from 'react';
import {FileInput as SolarFileInput} from '@solar/react-file-input';
import classNames from 'classnames';
import './FileInput.scss';

interface FileInputProps {
    /**
     * Text for the button in the file input.
     */
    buttonName?: string;
    /**
     * Determines whether the file input is in a disabled, non-interactive state.
     */
    disabled?: boolean;
    /**
     * The name or names of the file.
     */
    fileName?: string;
    /**
     * A unique identifier for the file input.
     */
    id: string;
    /**
     * Allows multiple files to be selected if true. Default value is false.
     */
    multiple?: boolean;
    /**
     * Callback for the change event.
     */
    onChange?: (event: React.FormEvent<HTMLInputElement>) => void;
    /**
     * Text to show in the file input when there is no value.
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
}

/**
 * Write your component purpose here.
 */
const FileInput = ({
    buttonName = 'Upload',
    disabled,
    fileName,
    id,
    multiple = false,
    onChange,
    placeholder,
    qaOverride,
    ref,
    ...props
}: FileInputProps) => {
    return (
        <SolarFileInput
            {...props}
            className="cmds-file-input"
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
        />
    )
}


export {FileInput};
