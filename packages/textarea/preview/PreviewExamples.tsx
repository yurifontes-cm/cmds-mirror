import React, {useState, useEffect} from 'react';
import {Textarea} from '../src';
import {Button} from '@cmds/button';
import {Icon} from '@cmds/icon';
import {Tooltip} from '@cmds/tooltip';
import {InlineDialog} from '@cmds/inline-dialog';
import {InfoIcon} from '@cmds/icon';

const controls = [
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'type-default',
            },
            {
                name: 'Pre-filled',
                id: 'type-pre-filled',
            },
            {
                name: 'Using ref',
                id: 'type-ref',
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
        name: 'Height',
        id: 'height',
        type: 'union',
        hideGroup: (exampleState) => {
            return exampleState.type === 'type-ref';
        },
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
        hideGroup: (exampleState) => {
            return exampleState.type === 'type-ref';
        },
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
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        hideGroup: (exampleState) => {
            return exampleState.type === 'type-ref';
        },
        values: [
            {
                name: 'Automatically focused',
                id: 'autoFocus',
            },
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
                name: 'Counter',
                id: 'isCounterVisible',
            },
            {
                name: 'Custom counter',
                id: 'isCustomCounter',
            },
            {
                name: 'Toolbar',
                id: 'hasToolbar',
            },
            {
                name: 'Field sizing',
                id: 'hasFieldSizing',
            },
            {
                name: 'Label slot',
                id: 'hasLabelSlot',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'theme',
        type: 'options',
        values: [
            {
                name: 'Custom theme',
                id: 'hasTheme',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        type: 'type-default',
        height: 'default',
        hasLabel: true,
        autoFocus: false,
        required: false,
        isInvalid: false,
        hasPlaceholder: true,
        hasDescription: true,
        hasToolbar: false,
        hasFieldSizing: false,
        resize: 'vertical',
        counterPosition: 'bottom',
    },
}

const InteractiveExample = ({controlState: exampleState}) => {
    const [textValue, setTextValue] = useState('');
    const [textPreFilledValue, setTextPreFilledValue] = useState('Collapse my veins, wearing beautiful shoes, it’s not living if it’s not with you');
    const [isDialogOpen, setDialogOpen] = useState(false);

    const [dialogOffset, setDialogOffset] = useState({
        top: 'auto',
        bottom: '56px',
        right: 'auto',
        left: 'auto',
    });

    const {isCustomCounter} = exampleState;

    const showToolbar =
        (<div>
            <InlineDialog
                onClose={() => {
                    setDialogOpen(false);
                }}
                onTriggerClick={(isActive) => {
                    setDialogOpen(isActive);
                }}
                buttonSlot={
                    <div>
                        <Tooltip
                            type="infotip"
                            width="auto"
                            id="preview-toolbar-button-personalization"
                            isTriggerFocusableElement={true}
                            tooltipSlot="Insert personalization"
                            tooltipTriggerSlot={
                                <button className="c-preview-toolbar-button" id="toolbar-user">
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
                            position="top-center"
                        />
                    </div>
                }
                contentSlot={
                    <div style={{padding: '24px'}}>I’m an inline dialog</div>
                }
                offset={dialogOffset}
                isDialogControlledOpen={isDialogOpen}
            />
            <button className="c-preview-toolbar-button" onClick={() => console.log('clicked button')} id="toolbar-link">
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
        </div>);

    const RefTextarea = () => {
        const textareaRef = React.createRef();

        useEffect(() => {
            if (!textareaRef.current) {
return;
}

            console.log('ref', textareaRef);
        });

        return (
            <div>
                <Textarea ref={textareaRef} id="standard" label="Check console log for the ref" />
                <div style={{marginTop: '16px'}}>
                    <Button size="small" appearance="outline" onClick={() => textareaRef.current.focus()}>Focus the textarea</Button>
                </div>
            </div>
        );
    }

    const textareaState = {
        counterPosition: exampleState.counterPosition,
        autoFocus: exampleState.autoFocus ? true : false,
        required: exampleState.required,
        hideLabel: !exampleState.hasLabel,
        placeholder: exampleState.hasPlaceholder && 'The Button! It’s easy to use',
        description:
            exampleState.hasDescription && 'This can give us ideas on how to improve',
        errorMessage: exampleState.isInvalid && 'Sorry, you need a better description',
        disabled: exampleState.disabled,
        isInvalid: exampleState.isInvalid,
        isCounterVisible: exampleState.isCounterVisible,
        maxLength: exampleState.isCounterVisible && 500,
        height: exampleState.height,
        resize: exampleState.resize,
        hasFieldSizing: exampleState.hasFieldSizing,
        labelSlot:exampleState.hasLabelSlot ? (
            <Tooltip
                id="colorpicker-label-tooltip"
                position="top-center"
                tooltipTriggerSlot={<InfoIcon size="small" />}
                tooltipSlot={<div>Page background will only show if section backgrounds have transparency.</div>}
            />
            ) : undefined,
    }

    const showTextarea = {
        'type-default':
            <Textarea
                onChange={(event) => {
                    const {currentTarget} = event;
                    const {value} = currentTarget;

                    setTextValue(event.currentTarget.value);
                }}
                value={textValue}
                counterSlot={exampleState.isCustomCounter && <React.Fragment>191 characters - 2 SMS</React.Fragment>}
                id="textarea-example"
                label="Favourite CMDS component and why"
                toolbarSlot={exampleState.hasToolbar && showToolbar}


                {...textareaState}
            />,
        'type-pre-filled':
            <Textarea
                onChange={(event) => {
                    const {currentTarget} = event;
                    const {value} = currentTarget;

                    setTextPreFilledValue(event.currentTarget.value);
                }}
                counterSlot={exampleState.isCustomCounter && <React.Fragment>191 characters - 2 SMS</React.Fragment>}
                value={textPreFilledValue}
                id="textarea-example"
                label="Favourite CMDS component and why"
                toolbarSlot={exampleState.hasToolbar && showToolbar}
                {...textareaState}
            />,
        'type-ref': <RefTextarea />,
    };

    return (
        <div className={exampleState.hasTheme && 'c-preview-textarea-theme'} style={{width: '100%'}}>
            {showTextarea[exampleState.type]}
        </div>
    )
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
];

export {examples};
