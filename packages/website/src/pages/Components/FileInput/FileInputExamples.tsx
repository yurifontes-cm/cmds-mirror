import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import { FileInput } from '@cmds/file-input';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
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
    }
];

export const FileInputExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        buttonName: 'upload',
        hasLabel: true,
        hasPlaceholder: false,
        hasDescription: false,
        isInvalid: false,
        disabled: false,
        multiple: false,
    });

    useEffect(() => {
        const queryProps = getPropsFromQueryString();

        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];

            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    const panelLayoutStyle = {
        display: 'grid', 
        gridTemplateColumns: '1fr 250px'
    }

    const mappedOptions = {}

    const [fileName, setFileName] = useState<string | undefined>(undefined);

    const getButtonText = {
        'upload': 'Upload',
        'select': 'Select',
        'browse': 'Browse files...',
    }

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={panelLayoutStyle}>
                    <ExampleRender
                        isResizable={true}
                        componentSlot={
                            <div style={{width: '100%'}}>
                                <FileInput
                                    buttonName={getButtonText[exampleState.buttonName]}
                                    id="preview"
                                    label="Zip file with images"
                                    hideLabel={!exampleState.hasLabel}
                                    description={exampleState.hasDescription ? `The maximum file size is 20MB.` : null}
                                    fileName={fileName}
                                    onChange={(event) => {
                                        const {currentTarget} = event;
                                        const {value} = currentTarget;

                                        setFileName(value);
                                    }}
                                    isInvalid={exampleState.isInvalid}
                                    errorMessage="This file is too large. Please select a smaller file."
                                    placeholder={exampleState.hasPlaceholder && 'Select file or drop it here'}
                                    disabled={exampleState.disabled}
                                    multiple={exampleState.multiple}
                                />
                            </div>
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                hiddenProps={['isDismissible']}
                name="FileInput"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={[]}
                mappedOptions={mappedOptions}
                overrideOutput={`import React, {useState} from 'react';
import {FileInput} from '@cmds/file-input';

const Example = () => {
    const [fileName, setFileName] = useState<string | undefined>(undefined)

    return (
        <FileInput
            buttonName="${exampleState.buttonName}"
            id="preview"
            fileName={fileName}
            label="Zip file with images"${exampleState.hasLabel
                ? ''
                : `
            hideLabel={true}`}
            onChange={(event) => {
                const {currentTarget} = event;
                const {value} = currentTarget;

                setFileName(value);
            }}${exampleState.hasPlaceholder
                ? `
            placeholder="Select file or drop it here"`
                : ''
            }${exampleState.hasDescription
                ? `
            description="The maximum file size is 20MB"`
                : ''
            }${exampleState.isInvalid
                ? `
            isInvalid={true}`
                : ''
            }${exampleState.isInvalid
                ? `
            errorMessage="This file is too large. Please select a smaller file."`
                : ''
            }${exampleState.disabled
                ? `
            disabled={true}`
                : ''
            }${exampleState.multiple
                ? `
            multiple={true}`
                : ''}
        />
    );
}
                `}
            />
        </div>
    );
};
