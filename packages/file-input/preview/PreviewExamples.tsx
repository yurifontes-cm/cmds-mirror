import React, {useState, useEffect, useRef} from 'react';
import {FileInput} from '../src/index';
import {Button} from '@cmds/button';
import {DropzoneOptions, FileRejection, useDropzone} from 'react-dropzone';


export enum FileInputType {
    HtmlPage,
    ZipFile,
}

// codes taken from https://github.com/react-dropzone/react-dropzone/blob/master/src/utils/index.js#L3
enum FileInputErrorCodes {
    FileInvalidType = 'file-invalid-type',
    FileTooLarge = 'file-too-large',
}

const INVALID_FILE_TYPE_ERROR: {[key in FileInputType]: string} = {
    [FileInputType.HtmlPage]: 'Invalid file extension. Select an .html or .htm file.',
    [FileInputType.ZipFile]: 'Invalid file extension. Select a .zip file.',
};

const FILE_TYPE_TO_EXTENSION: {[key in FileInputType]: string[]} = {
    [FileInputType.HtmlPage]: ['.html', '.htm'],
    [FileInputType.ZipFile]: ['.zip'],
};

const controls = [
    {
        name: 'Component',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'FileInput',
                id: 'file-input',
            },
            {
                name: 'FileInput with ref test',
                id: 'file-input-ref',
            },
            {
                name: 'ReactDropzone',
                id: 'react-dropzone',
            },
        ],
    },
    {
        name: 'Button text',
        id: 'buttonName',
        type: 'union',
        viewCategories: ['file-input', 'react-dropzone'],
        values: [
            {
                name: '“Upload” (default)',
                id: 'upload',
            },
            {
                name: '“Select”',
                id: 'select',
            },
            {
                name: '“Browse files...”',
                id: 'browse',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        viewCategories: ['file-input'],
        values: [
            {
                name: 'Placeholder',
                id: 'hasPlaceholder',
            },
            {
                name: 'Label',
                id: 'hasLabel',
            },
            {
                name: 'Description',
                id: 'hasDescription',
            },
            {
                name: 'Disabled',
                id: 'disabled',
            },
            {
                name: 'Error state',
                id: 'isInvalid',
            },
            {
                name: 'Allow multiple files',
                id: 'multiple',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        viewCategory: 'file-input',
        buttonName: 'upload',
        hasLabel: true,
        hasPlaceholder: false,
        hasDescription: true,
        isInvalid: false,
        disabled: false,
        multiple: false,
    },
}

const MAX_FILE_SIZE = 20000000; // 20MB in bytes;

const InteractiveExample = ({controlState}) => {

    const [fileName, setFileName] = useState<string | undefined>('');

    const [isInvalid, setIsInvalid] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const onDrop = (acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
        if (rejectedFiles && rejectedFiles.length > 0) {
            // handled by onDropRejected
            return;
        }

        const [acceptedFile] = acceptedFiles;

        console.log('acceptedFile: ', acceptedFile);
        if (acceptedFile) {
            console.log('accepted: ', acceptedFile.name);
            setFileName(acceptedFile.name);
        }
        // onFileChanged(acceptedFile);
        setErrorMessage('');
        setIsInvalid(false);
        // onValidationChange(false);
    };

    const onDropRejected = (rejectedFiles: FileRejection[]) => {
        setIsInvalid(true);
        console.log('drop rejected');
        // onValidationChange(true);
        // onFileChanged(undefined);

        if (rejectedFiles.length > 1) {
            setErrorMessage('Select just 1 file.');
        } else {
            const [rejectedFile] = rejectedFiles;
            const {errors} = rejectedFile;
            // File may have many errors, lets just show the first one
            const [error] = errors;

            // codes taken from https://github.com/react-dropzone/react-dropzone/blob/master/src/utils/index.js#L3
            switch (error.code) {
                case FileInputErrorCodes.FileInvalidType:
                    setErrorMessage('file input type');
                    // setErrorMessage(INVALID_FILE_TYPE_ERROR[fileInputType]);
                    break;
                case FileInputErrorCodes.FileTooLarge:
                    setErrorMessage(`The file is too large. Upload a file under 20MB.`);
                    break;
                default:
                    setErrorMessage('Something went wrong');
                    break;
            }
        }
    };

    const dropzoneOptions: DropzoneOptions = {
        accept: '.html, .htm' as any,
        maxSize: MAX_FILE_SIZE,
        multiple: false,
        onDrop,
        onDropRejected,
        noClick: true,
        // useFsAccessApi: false,
    };



    const getButtonText = {
        'upload': 'Upload',
        'select': 'Select',
        'browse': 'Browse files...',
    }

    const inputRef = React.createRef();

    useEffect(() => {
        if (!inputRef.current) {
return;
}
        console.log('ref', inputRef);
    });

    const {getRootProps, getInputProps} = useDropzone(dropzoneOptions);

    const {...rootProps} = getRootProps({
        onClick: event => console.log(event),
    });

    // console.log('rootProps', rootProps);


    // const placeHolderText = file ? file.name : 'Select file or drop it here';

    return (<React.Fragment> {controlState.viewCategory === 'file-input'
        ? <FileInput
                buttonName={getButtonText[controlState.buttonName]}
                id="preview"
                label="Zip file with images"
                hideLabel={!controlState.hasLabel}
                description={controlState.hasDescription ? `The maximum file size is 20MB.` : null}
                fileName={fileName}
                onChange={(event) => {
                const {currentTarget} = event;
                const {value} = currentTarget;

                setFileName(value);
            }}
                isInvalid={controlState.isInvalid}
                errorMessage="This file is too large. Please select a smaller file."
                placeholder={controlState.hasPlaceholder && 'Select file or drop it here'}
                disabled={controlState.disabled}
                multiple={controlState.multiple}
        />
        : null}
        {controlState.viewCategory === 'file-input-ref'
        ? <React.Fragment>
            <FileInput
                buttonName={getButtonText[controlState.buttonName]}
                id="preview"
                label="Zip file with images"
                onChange={(event) => {
                    const {currentTarget} = event;
                    const {value} = currentTarget;

                    setFileName(value);
                }}
                ref={inputRef}
            />
            <div style={{marginTop: '16px'}}>
                <Button appearance="secondary" id="sup" onClick={() => inputRef.current.focus()}>Focus the file input</Button>
            </div>
        </React.Fragment> : null}
        {controlState.viewCategory === 'react-dropzone'
        ? <React.Fragment>
            <div {...getRootProps()}>
            <FileInput
                buttonName={getButtonText[controlState.buttonName]}
                hideLabel={!controlState.hasLabel}
                description={controlState.hasDescription ? `The maximum file size is 20MB.` : null}
                fileName={fileName}
                isInvalid={controlState.isInvalid}
                errorMessage="This file is too large. Please select a smaller file."
                placeholder={controlState.hasPlaceholder && 'Select file or drop it here'}
                disabled={controlState.disabled}
                multiple={controlState.multiple}
                {...getInputProps()}
                id="preview"
                label="Zip file with images"
            //     onChange={(event) => {
            //         const {currentTarget} = event;
            //         const {value} = currentTarget;

            //         setFileName(value);
            // }}
            /></div>
        </React.Fragment> : null}
    </React.Fragment>)

}


const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
        codeSample: ({controlState}) => `const [fileName, setFileName] = useState<string | undefined>(undefined);

<FileInput
    buttonName="${controlState.buttonName}"
    id="preview"
    fileName={fileName}
    label="Zip file with images"${controlState.hasLabel
        ? ''
        : `
    hideLabel={true}`}
    onChange={(event) => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        setFileName(value);
    }}${controlState.hasPlaceholder
        ? `
    placeholder="Select file or drop it here"`
        : ''
    }${controlState.hasDescription
        ? `
    description="The maximum file size is 20MB"`
        : ''
    }${controlState.isInvalid
        ? `
    isInvalid={true}`
        : ''
    }${controlState.isInvalid
        ? `
    errorMessage="This file is too large. Please select a smaller file."`
        : ''
    }${controlState.disabled
        ? `
    disabled={true}`
        : ''
    }${controlState.multiple
        ? `
    multiple={true}`
        : ''}
/>`,
    },
];

export {examples};
