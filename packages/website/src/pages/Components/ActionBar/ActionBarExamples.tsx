import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {ActionBar} from '@cmds/action-bar';
import {ActionBarButton} from '@cmds/action-bar';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {CopyIcon, DeleteIcon, PreviewIcon} from '@cmds/icon';
import {Dialog} from '@cmds/dialog';
import {InlineDialog} from '@cmds/inline-dialog';
import {Spacing} from '@cmds/spacing';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [
    {
        prop: 'previewButton',
        value: false,
        override: {
            previewButton: null,
        },
    },
    {
        prop: 'noIconButton',
        value: false,
        override: {
            noIconButton: null,
        },
    },
    {
        prop: 'copyButton',
        value: false,
        override: {
            copyButton: null,
        },
    },
    {
        prop: 'deleteButton',
        value: false,
        override: {
            deleteButton: null,
        },
    },
];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const ActionBarExamples = () => {
    const [isDialogOpen, setDialogOpen] = useState(false);
    const [dialogOffset, setDialogOffset] = useState({
        top: '60px',
        bottom: 'auto',
        right: 'auto',
        left: 'auto',
    });
    const [dialogActive, setDialogActive] = useState(false);

    const [exampleState, setExampleState] = useState<any>({
        appearance: 'primary',
        size: 'large',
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

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <ActionBar
                                descriptionSlot={
                                    <React.Fragment>
                                        <div>this is description</div>
                                        <div>
                                            <Button
                                                appearance="link"
                                                onClick={() => {
                                                    console.log('Clicked the action');
                                                }}>
                                                Select All
                                            </Button>
                                        </div>
                                    </React.Fragment>
                                }
                                actionSlot={[
                                    <ActionBarButton
                                        icon={<PreviewIcon size="base" />}
                                        text="Preview"
                                        onClick={() => {
                                            console.log('preview clicked');
                                        }}
                                    />,
                                    <ActionBarButton
                                        text="No Icon"
                                        onClick={() => {
                                            console.log('preview clicked');
                                        }}
                                    />,
                                    <InlineDialog
                                        onClose={() => {
                                            setDialogOpen(false);
                                        }}
                                        onTriggerClick={(openState) => {
                                            setDialogOpen(openState);
                                        }}
                                        triggerButtonSlot={
                                            <button
                                                className="cmds-action-bar__button cmds-g-layout-grouping cmds-g-layout-grouping--tiny"
                                                onClick={() => {
                                                    console.log('button clicked');
                                                }} // your own function
                                            >
                                                <CopyIcon size="base" />
                                                <span>Copy</span>
                                            </button>
                                        }
                                        contentSlot={
                                            <Spacing inside="base">
                                                <Choice
                                                    id="lists"
                                                    name="recipient-type"
                                                    onChange={() => {
                                                        console.log('button clicked');
                                                    }} // your own function
                                                    type="checkbox"
                                                    label="Lists"
                                                />
                                                <Choice
                                                    id="segments"
                                                    name="recipient-type"
                                                    onChange={() => {
                                                        console.log('button clicked');
                                                    }} // your own function
                                                    type="checkbox"
                                                    label="Segments"
                                                />
                                                <Choice
                                                    id="engagement-segments"
                                                    name="recipient-type"
                                                    onChange={() => {
                                                        console.log('button clicked');
                                                    }} // your own function
                                                    type="checkbox"
                                                    label="Engagement segments"
                                                />
                                            </Spacing>
                                        }
                                        offset={dialogOffset}
                                        isDialogControlledOpen={isDialogOpen}
                                        id="dialog-examplepreview"
                                    />,
                                    <React.Fragment>
                                        <button
                                            className="cmds-action-bar__button cmds-g-layout-grouping cmds-g-layout-grouping--tiny"
                                            onClick={() => {
                                                setDialogActive(true);
                                            }} // your own function
                                        >
                                            <DeleteIcon size="base" />
                                            <span>Delete</span>
                                        </button>
                                        {dialogActive && (
                                            <Dialog
                                                appearance="dialog"
                                                hasDividers={true}
                                                onClose={() => setDialogActive(false)} // use a hook
                                                headingSlot={
                                                    <h1 className="cmds-font-size--large">
                                                        Are you sure you want to delete this list?
                                                    </h1>
                                                }
                                                contentSlot={
                                                    <Spacing inside="medium" between="medium">
                                                        <div>
                                                            You are about to delete{' '}
                                                            <strong>1a COVID-19 New South Wales</strong> and all of its
                                                            subscribers. This will not affect the same subscribers in
                                                            any other lists, even if they use the same email. This
                                                            action cannot be undone.
                                                        </div>
                                                        <Choice
                                                            label="Yes, delete 1a COVID-19 New South Wales and 13 subscribers"
                                                            id="remove"
                                                            name="example-dialog-delete"
                                                            type="checkbox"
                                                            onChange={() => {
                                                                console.log('Choice clicked');
                                                            }}
                                                        />
                                                    </Spacing>
                                                }
                                                actionSlot={[
                                                    {
                                                        appearance: 'primary',
                                                        text: 'Delete list',
                                                        onClick: () => {
                                                            setDialogActive(false);
                                                        },
                                                    },
                                                    {
                                                        appearance: 'link',
                                                        text: 'No, cancel',
                                                        onClick: () => {
                                                            setDialogActive(false);
                                                        },
                                                    },
                                                ]}
                                            />
                                        )}
                                    </React.Fragment>,
                                ]}
                            />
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
                hiddenProps={['hasIcon']}
                name="Button"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                alwaysRenderProps={`\n\tonClick={() => { console.log('do something')}}`}
                overrideOutput={`
const [isDialogOpen, setDialogOpen] = useState(false);
const [dialogOffset, setDialogOffset] = useState({
    top: '60px',
    bottom: 'auto',
    right: 'auto',
    left: 'auto',
});
const [dialogActive, setDialogActive] = useState(false);

return(
    <ActionBar
        descriptionSlot={
            <React.Fragment>
                <div>this is description</div>
                <div>
                    <Button
                        appearance="link"
                        onClick={() => {
                            console.log('Clicked the action');
                        }}>
                        Select All
                    </Button>
                </div>
            </React.Fragment>
        }
        actionSlot={[
            <ActionBarButton
                icon={<PreviewIcon size="base" />}
                text="Preview"
                onClick={() => {
                    console.log('preview clicked');
                }}
            />,
            <ActionBarButton
                text="No Icon"
                onClick={() => {
                    console.log('preview clicked');
                }}
            />,
            <InlineDialog
                onClose={() => {
                    setDialogOpen(false);
                }}
                onTriggerClick={(openState) => {
                    setDialogOpen(openState);
                }}
                triggerButtonSlot={
                    <button
                        className="cmds-action-bar__button cmds-g-layout-grouping cmds-g-layout-grouping--tiny"
                        onClick={() => {
                            console.log('button clicked');
                        }} // your own function
                    >
                        <CopyIcon size="base" />
                        <span>Copy</span>
                    </button>
                }
                contentSlot={
                    <Spacing inside="base">
                        <Choice
                            id="lists"
                            name="recipient-type"
                            onChange={() => {
                                console.log('button clicked');
                            }} // your own function
                            type="checkbox"
                            label="Lists"
                        />
                        <Choice
                            id="segments"
                            name="recipient-type"
                            onChange={() => {
                                console.log('button clicked');
                            }} // your own function
                            type="checkbox"
                            label="Segments"
                        />
                        <Choice
                            id="engagement-segments"
                            name="recipient-type"
                            onChange={() => {
                                console.log('button clicked');
                            }} // your own function
                            type="checkbox"
                            label="Engagement segments"
                        />
                    </Spacing>
                }
                offset={dialogOffset}
                isDialogControlledOpen={isDialogOpen}
                id="dialog-examplepreview"
            />,
            <React.Fragment>
                <button
                    className="cmds-action-bar__button cmds-g-layout-grouping cmds-g-layout-grouping--tiny"
                    onClick={() => {
                        setDialogActive(true);
                    }} // your own function
                >
                    <DeleteIcon size="base" />
                    <span>Delete</span>
                </button>
                {dialogActive && (
                    <Dialog
                        appearance="dialog"
                        hasDividers={true}
                        onClose={() => setDialogActive(false)} // use a hook
                        headingSlot={
                            <h1 className="cmds-font-size--large">
                                Are you sure you want to delete this list?
                            </h1>
                        }
                        contentSlot={
                            <Spacing inside="medium" between="medium">
                                <div>
                                    You are about to delete{' '}
                                    <strong>1a COVID-19 New South Wales</strong> and all of its
                                    subscribers. This will not affect the same subscribers in
                                    any other lists, even if they use the same email. This
                                    action cannot be undone.
                                </div>
                                <Choice
                                    label="Yes, delete 1a COVID-19 New South Wales and 13 subscribers"
                                    id="remove"
                                    name="example-dialog-delete"
                                    type="checkbox"
                                    onChange={() => {
                                        console.log('Choice clicked');
                                    }}
                                />
                            </Spacing>
                        }
                        actionSlot={[
                            {
                                appearance: 'primary',
                                text: 'Delete list',
                                onClick: () => {
                                    setDialogActive(false);
                                },
                            },
                            {
                                appearance: 'link',
                                text: 'No, cancel',
                                onClick: () => {
                                    setDialogActive(false);
                                },
                            },
                        ]}
                    />
                )}
            </React.Fragment>,
        ]}
    />
}`}
            />
        </div>
    );
};

export {ActionBarExamples};
