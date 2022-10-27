import React, {useState, useEffect, useRef} from 'react';
import {FileInput} from '../src/index';

const controls = [
    {
        name: 'Button text',
        id: 'buttonName',
        type: 'union',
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
        buttonName: 'upload',
        hasLabel: true,
        hasPlaceholder: false,
        hasDescription: true,
        isInvalid: false,
        disabled: false,
        multiple: false,
    },
}

const InteractiveExample = ({controlState}) => {

    const [fileName, setFileName] = useState<string | undefined>(undefined);

    const getButtonText = {
        'upload': 'Upload',
        'select': 'Select',
        'browse': 'Browse files...',
    }

    return (
        <FileInput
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
    );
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
    }
];

export {examples};
