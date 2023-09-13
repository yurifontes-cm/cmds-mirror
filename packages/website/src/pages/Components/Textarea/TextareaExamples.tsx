import React, {useState, useEffect} from 'react';
import classNames from 'classnames';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Spacing} from '../../../components/Spacing';
import {Textarea} from '@cmds/textarea';
import './TextareaExamples.scss';
import {Icon} from '@cmds/icon';
import {InlineDialog} from '@cmds/inline-dialog';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Height',
        id: 'height',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Small',
                id: 'small',
            },
            {
                name: 'Medium',
                id: 'medium',
            },
            {
                name: 'Large',
                id: 'large',
            },
            {
                name: 'X-Large',
                id: 'x-large',
            },
        ],
    },
    {
        name: 'Resize',
        id: 'resize',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Horizontal',
                id: 'horizontal',
            },
            {
                name: 'Vertical',
                id: 'vertical',
            },
        ],
    },
    {
        name: 'Counter position',
        id: 'counterPosition',
        type: 'union',
        values: [
            {
                name: 'Top',
                id: 'top',
            },
            {
                name: 'Bottom',
                id: 'bottom',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Required',
                id: 'required',
            },
            {
                name: 'Label',
                id: 'hasLabel',
            },
            {
                name: 'Placeholder',
                id: 'hasPlaceholder',
            },
            {
                name: 'Description',
                id: 'hasDescription',
            },
            {
                name: 'Error state',
                id: 'isInvalid',
            },
            {
                name: 'Disabled',
                id: 'disabled',
            },
            {
                name: 'readonly',
                id: 'readonly',
            },
            {
                name: 'Counter',
                id: 'isCounterVisible',
            },
            {
                name: 'Custom counter',
                id: 'hasCustomCounter',
            },
            {
                name: 'Toolbar',
                id: 'hasToolbar',
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const TextareaExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        height: 'default',
        hasLabel: true,
        required: false,
        isInvalid: false,
        hasPlaceholder: true,
        hasDescription: true,
        resize: 'vertical',
        counterPosition: 'bottom',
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

    const [textValue, setTextValue] = useState('');
    const [isPersonalizationDialogOpen, setPersonalizationDialogOpen] = useState(false);
    const [isLinkDialogOpen, setLinkDialogOpen] = useState(false);

    const [dialogOffset, setDialogOffset] = useState({
        top: 'auto',
        bottom: '56px',
        right: 'auto',
        left: 'auto',
    });

    const showToolbar =
        (<div className="c-textarea-toolbar">
            <InlineDialog
                onClose={() => {
                    setPersonalizationDialogOpen(false);
                }}
                onTriggerClick={(isActive) => {
                    setLinkDialogOpen(false);
                    setPersonalizationDialogOpen(isActive);
                }}
                buttonSlot={
                    <button
                        className="c-textarea-toolbar-button"
                        id="toolbar-user"
                    >
                        <Icon
                            size="base"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path d="M20 20v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 10a4 4 0 100-8 4 4 0 000 8z" />
                        </Icon>
                    </button>
                }
                contentSlot={
                    <Spacing inside="16">Personalization menu</Spacing>
                }
                offset={dialogOffset}
                isDialogControlledOpen={isPersonalizationDialogOpen}
            />
            <InlineDialog
                onClose={() => {
                    setLinkDialogOpen(false);
                }}
                onTriggerClick={(isActive) => {
                    setPersonalizationDialogOpen(false);
                    setLinkDialogOpen(isActive);
                }}
                buttonSlot={
                    <button
                        className="c-textarea-toolbar-button"
                        id="toolbar-link"
                    >
                        <Icon
                            size="base"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                        </Icon>
                    </button>
                }
                contentSlot={
                    <Spacing inside="16">Insert important links menu</Spacing>
                }
                offset={dialogOffset}
                isDialogControlledOpen={isLinkDialogOpen}
            />
        </div>);

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        isResizable={true}
                        componentSlot={
                            <div style={{width: '100%'}}>
                                <Textarea
                                    onChange={(event) => {
                                        setTextValue(event.currentTarget.value);
                                    }}
                                    value={textValue}
                                    id="textarea-example"
                                    label="Favourite CMDS component and why"
                                    {...{
                                        required: exampleState.required,
                                        hideLabel: !exampleState.hasLabel,
                                        placeholder: exampleState.hasPlaceholder && 'The Button! It’s easy to use',
                                        description:
                                            exampleState.hasDescription && 'This can give us ideas on how to improve',
                                        errorMessage: exampleState.isInvalid && 'Sorry, you need a better description',
                                        disabled: exampleState.disabled,
                                        readOnly: exampleState.readonly,
                                        isInvalid: exampleState.isInvalid,
                                        counterSlot: exampleState.hasCustomCounter && <React.Fragment>191 characters - 2 SMS
                                        </React.Fragment>,
                                        isCounterVisible: exampleState.isCounterVisible,
                                        maxLength: exampleState.isCounterVisible && 500,
                                        height: exampleState.height,
                                        resize: exampleState.resize,
                                        counterPosition: exampleState.counterPosition,
                                    }}
                                    toolbarSlot={exampleState.hasToolbar && showToolbar}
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
                name="Textarea"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Textarea} from '@cmds/textarea';

const Example = () => {

    const [textValue, setTextValue] = useState('');

    return (
        <Textarea
            id="favorite-cmds-component"
            label="Favourite CMDS component and why" ${
                !exampleState.hasLabel
                    ? `
            hideLabel={true}`
                    : ''
            } ${
                    exampleState.height !== 'default'
                        ? `
            height="${exampleState.height}"`
                        : ''
                } ${
                    exampleState.disabled
                        ? `
            disabled={true}`
                        : ''
                } ${
                    exampleState.readonly
                        ? `
            readonly={true}`
                        : ''
                } ${
                    exampleState.required
                        ? `
            required={true}`
                        : ''
                } ${
                    exampleState.isCounterVisible
                        ? `
            maxLength={500}
            isCounterVisible={true}`
                        : ''
                } ${
                    exampleState.isInvalid
                        ? `
            errorMessage="Sorry, you need a better description"
            isInvalid={true}`
                        : ''
                } ${
                    exampleState.hasPlaceholder
                        ? `
            placeholder="The Button! It’s easy to use"`
                        : ''
                } ${
                    exampleState.hasDescription
                        ? `
            description="This can give us ideas on how to improve"`
                        : ''
                } ${
                    exampleState.resize !== 'vertical'
                        ? `
            resize="${exampleState.resize}"`
                        : ''
                } ${
                    exampleState.hasCustomCounter ? `
            counterSlot={<React.Fragment>191 characters - 2 SMS
                        </React.Fragment>}` : ``
                }
            value={textValue}${exampleState.counterPosition === 'top' ? `
            counterPosition="top"` : ``}
            onChange={(event) => {
                setTextValue(event.currentTarget.value);
            }} ${exampleState.hasToolbar ? `
            toolbarSlot={
                <div>
                    <button
                        onClick={() => console.log('clicked personalization button')}
                        className="c-plain-text-version-toolbar-button"
                        id="plain-text-version-personalization"
                    >
                        <UserIcon>
                    </button>
                    <button
                        onClick={() => console.log('clicked link button')}
                        className="c-plain-text-version-toolbar-button"
                        id="plain-text-version-important-links"
                    >
                        <LinkIcon>
                    </button>
                </div>
            }` : ''}
        />
    );
}

export {Example};
`}
            />
        </div>
    );
};

export {TextareaExamples};
