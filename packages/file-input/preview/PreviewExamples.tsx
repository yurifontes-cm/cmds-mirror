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
                name: 'Has placeholder',
                id: 'hasPlaceholder',
            },
            {
                name: 'Disabled',
                id: 'disabled',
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
        hasPlaceholder: false,
        disabled: true,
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
            fileName={fileName}
            onChange={(event) => {
                const {currentTarget} = event;
                const {value} = currentTarget;

                setFileName(value);
            }}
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
    onChange={(event) => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        setFileName(value);
    }}${controlState.hasPlaceholder
        ? `
    placeholder="Select file or drop it here"`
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
