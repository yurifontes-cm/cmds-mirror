import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Button} from '@cmds/button';
import {Dialog} from '@cmds/dialog';
import {Spacing} from '@cmds/spacing';
import {Choice} from '@cmds/choice';
import {Typeahead} from '@cmds/typeahead';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {DialogTypeaheadExample} from './DialogTypeaheadExample';

const DialogForm = ({children, isForm, onClose}) => {
    return isForm ? (
        <form
            onSubmit={(event) => {
                event.preventDefault();
                onClose();
            }}>
            {children}
        </form>
    ) : (
        <React.Fragment>{children}</React.Fragment>
    );
};

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Dialog (default)',
                id: 'dialog',
                default: true,
            },
            {
                name: 'Takeover',
                id: 'takeover',
            },
        ],
    },
    {
        name: 'Dialog contents',
        id: 'contents',
        type: 'options',
        values: [
            {
                name: 'Dividers',
                id: 'hasDividers',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        isContentScrollable: true,
                    };
                },
            },
            {
                name: 'Full screen height',
                id: 'isFullScreenHeight',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        isContentScrollable: true,
                    };
                },
            },
        ],
    },
    {
        name: 'Dialog footer',
        id: 'footer',
        type: 'union',
        values: [
            {
                name: 'Action slot',
                id: 'hasActions',
            },
            {
                name: 'Custom footer slot (will override actionSlot)',
                id: 'hasFooterSlot',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Dismissible',
                id: 'hasCloseButton',
            },
            {
                name: 'Dismissible outside',
                id: 'isDismissibleOutside',
            },
            {
                name: 'As a form (enter submits)',
                id: 'isFormSubmit',
            },
            {
                name: 'Content scrollable',
                id: 'isContentScrollable',
                enableRule: (event: any, exampleState: any) => {
                    if (exampleState.isContentScrollable) {
                        return {
                            hasDividers: false,
                            isFullScreenHeight: false,
                        };
                    }
                },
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

const DialogExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'dialog',
        hasDividers: true,
        hasActions: true,
        hasCloseButton: true,
        footer: 'hasActions',
        isFormSubmit: false,
        isContentScrollable: true,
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

    const [isDialogActive, setDialogActive] = useState(false);

    const dialogFormOverrideOutput = `<form>
                    <Dialog
                        ariaLabel="Delete list?"
                        id="example-dialog" ${
                            exampleState.appearance === 'takeover'
                                ? `
                        appearance="takeover"`
                                : ''
                        } ${
                exampleState.hasDividers
                    ? `
                        hasDividers={true}`
                    : ''
            } ${
                !exampleState.hasCloseButton
                    ? `
                        hasCloseButton={false}`
                    : ''
            } ${
                !exampleState.isContentScrollable
                    ? `
                        isContentScrollable={false}`
                    : ''
            } ${
                exampleState.isDismissibleOutside
                    ? `
                        isDismissibleOutside={true}`
                    : ''
            } ${
                exampleState.isFullScreenHeight
                    ? `
                        isFullScreenHeight={true}`
                    : ''
            }
                        width="666px"
                        onClose={() => setDialogActive(false)} // use a hook
                        headingSlot={<h1 className="cmds-font-size--large">${
                            exampleState.isContentScrollable ? 'Delete list?' : 'Export list'
                        }</h1>}
                        contentSlot={
                            ${
                                exampleState.isContentScrollable
                                    ? exampleState.hasDividers
                                        ? `<Spacing inside="medium" between="medium">
                                <div>You are about to delete <strong>1a COVID-19 New South Wales</strong> and all of its subscribers. This will not affect the same subscribers in any other lists, even if they use the same email. This action cannot be undone.</div>
                                <Choice
                                    label="Yes, delete 1a COVID-19 New South Wales and 13 subscribers"
                                    id="remove"
                                    name="example-dialog-delete"
                                    type="checkbox"
                                    onChange={() => {console.log('Choice clicked')}}
                                />
                            </Spacing>`
                                        : `<Spacing inside="medium">
                                The list <strong>1a COVID-19 New South Wales</strong> will be deleted.
                            </Spacing>`
                                    : `<Spacing inside="medium">
                                <Typeahead
                                    label="Select the custom fields you want to export"
                                    id="custom-fields-export"
                                    isMulti={true}
                                    onChange={(selected) => {
                                        console.log('you selected', selected);
                                    }}
                                    options={[
                                        {value: '1', label: 'Name'},
                                        {value: '2', label: 'Email address'},
                                        {value: '3', label: 'DOB'},
                                        {value: '4', label: 'Date added'},
                                        {value: '5', label: 'Favorite food'},
                                        {value: '6', label: 'City'},
                                        {value: '7', label: 'Post code'},
                                        {value: '8', label: 'Country'},
                                        {value: '9', label: 'Special'},
                                    ]}
                                    placeholder="Select or type to search"
                                />
                            </Spacing>`
                            }
                        }
                        ${
                            exampleState.footer === 'hasActions'
                                ? `actionSlot={[
                            {
                                appearance: 'primary',
                                text: '${exampleState.isContentScrollable ? 'Delete list' : 'Export subscribers'}',
                                onClick: () => {
                                    setDialogActive(false);
                                },
                                type: 'submit',
                            },
                            {
                                appearance: 'link',
                                text: '${exampleState.isContentScrollable ? 'No, cancel' : 'Cancel'}',
                                onClick: () => {
                                    setDialogActive(false);
                                },
                            },
                        ]}`
                                : ''
                        }${
                exampleState.footer === 'hasFooterSlot'
                    ? `footerSlot={
                            <Spacing vertical="base" horizontal="medium">
                                <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                                    <div className="cmds-g-layout-grouping">
                                        <Button
                                            onClick={() => {setDialogActive(false)}}${
                                                exampleState.isFormSubmit
                                                    ? `
                                            type="submit"`
                                                    : ''
                                            }
                                        >
                                            ${exampleState.isContentScrollable ? 'Next' : 'Export subscribers'}
                                        </Button>
                                        <Button appearance="link-secondary" onClick={() => {setDialogActive(false)}}>Cancel</Button>
                                    </div>
                                    <div>
                                        Step 1 of 2
                                    </div>
                                </div>
                            </Spacing>
                        }`
                    : ''
            }
                    />
                </form>`;

    const dialogOverrideOutput = `<Dialog
                    ariaLabel="Are you sure you want to delete this list?"
                    id="example-dialog" ${
                        exampleState.appearance === 'takeover'
                            ? `
                    appearance="takeover"`
                            : ''
                    } ${
                exampleState.hasDividers
                    ? `
                    hasDividers={true}`
                    : ''
            } ${
                !exampleState.hasCloseButton
                    ? `
                    hasCloseButton={false}`
                    : ''
            } ${
                !exampleState.isContentScrollable
                    ? `
                    isContentScrollable={false}`
                    : ''
            } ${
                exampleState.isDismissibleOutside
                    ? `
                    isDismissibleOutside={true}`
                    : ''
            } ${
                exampleState.isFullScreenHeight
                    ? `
                    isFullScreenHeight={true}`
                    : ''
            }
                    width="666px"
                    onClose={() => setDialogActive(false)} // use a hook
                    headingSlot={<h1 className="cmds-font-size--large">${
                        exampleState.isContentScrollable ? 'Are you sure you want to delete this list?' : 'Export list'
                    }</h1>}
                    contentSlot={
                        ${
                            exampleState.isContentScrollable
                                ? exampleState.hasDividers
                                    ? `<Spacing inside="medium" between="medium">
                            <div>You are about to delete <strong>1a COVID-19 New South Wales</strong> and all of its subscribers. This will not affect the same subscribers in any other lists, even if they use the same email. This action cannot be undone.</div>
                            <Choice
                                label="Yes, delete 1a COVID-19 New South Wales and 13 subscribers"
                                id="remove"
                                name="example-dialog-delete"
                                type="checkbox"
                                onChange={() => {console.log('Choice clicked')}}
                            />
                        </Spacing>`
                                    : `<Spacing inside="medium">
                            The list <strong>1a COVID-19 New South Wales</strong> will be deleted.
                        </Spacing>`
                                : `<Spacing inside="medium">
                            <Typeahead
                                label="Select the custom fields you want to export"
                                id="custom-fields-export"
                                isMulti={true}
                                onChange={(selected) => {
                                    console.log('you selected', selected);
                                }}
                                options={[
                                    {value: '1', label: 'Name'},
                                    {value: '2', label: 'Email address'},
                                    {value: '3', label: 'DOB'},
                                    {value: '4', label: 'Date added'},
                                    {value: '5', label: 'Favorite food'},
                                    {value: '6', label: 'City'},
                                    {value: '7', label: 'Post code'},
                                    {value: '8', label: 'Country'},
                                    {value: '9', label: 'Special'},
                                ]}
                                placeholder="Select or type to search"
                            />
                        </Spacing>`
                        }
                    }
                    ${
                        exampleState.footer === 'hasActions'
                            ? `actionSlot={[
                        {
                            appearance: 'primary',
                            text: '${exampleState.isContentScrollable ? 'Delete list' : 'Export subscribers'}',
                            onClick: () => {
                                setDialogActive(false);
                            },
                        },
                        {
                            appearance: 'link',
                            text: '${exampleState.isContentScrollable ? 'No, cancel' : 'Cancel'}',
                            onClick: () => {
                                setDialogActive(false);
                            },
                        },
                    ]}`
                            : ''
                    }${
                exampleState.footer === 'hasFooterSlot'
                    ? `footerSlot={
                        <Spacing vertical="base" horizontal="medium">
                            <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                                <div className="cmds-g-layout-grouping">
                                    <Button onClick={() => {setDialogActive(false)}}>${
                                        exampleState.isContentScrollable ? 'Next' : 'Export subscribers'
                                    }</Button>
                                    <Button appearance="link-secondary" onClick={() => {setDialogActive(false)}}>Cancel</Button>
                                </div>
                                <div>
                                    Step 1 of 2
                                </div>
                            </div>
                        </Spacing>
                    }`
                    : ''
            }
                />`;

    const showContentScrollableExample = () =>
        exampleState.hasDividers ? (
            <Spacing inside="medium" between="medium">
                <div>
                    You are about to delete <strong>1a COVID-19 New South Wales</strong> and all of its subscribers.
                    This will not affect the same subscribers in any other lists, even if they use the same email. This
                    action cannot be undone.
                </div>
                <div>Are you sure you want to do this?</div>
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
        ) : (
            <Spacing inside="medium">
                The list <strong>1a COVID-19 New South Wales</strong> will be deleted.
            </Spacing>
        );

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div>
                                <Button id="alert-dialog" onClick={() => setDialogActive(true)}>
                                    Open dialog example
                                </Button>
                                {isDialogActive && (
                                    <DialogForm
                                        onClose={() => setDialogActive(false)}
                                        isForm={exampleState.isFormSubmit}>
                                        <Dialog
                                            id="example-dialog"
                                            ariaLabel="CMDS example Dialog"
                                            headingSlot={
                                                <h1 className="cmds-font-size--large">
                                                    {exampleState.isContentScrollable
                                                        ? 'Are you sure you want to delete this list?'
                                                        : 'Export list'}
                                                </h1>
                                            }
                                            contentSlot={
                                                exampleState.isContentScrollable ? (
                                                    showContentScrollableExample()
                                                ) : (
                                                    <Spacing inside="medium">
                                                        <DialogTypeaheadExample />
                                                    </Spacing>
                                                )
                                            }
                                            width="666px"
                                            onClose={() => setDialogActive(false)}
                                            actionSlot={
                                                exampleState.footer === 'hasActions'
                                                    ? [
                                                          {
                                                              appearance: 'primary',
                                                              text: exampleState.isContentScrollable
                                                                  ? 'Delete list'
                                                                  : 'Export subscribers',
                                                              onClick: () => {
                                                                  setDialogActive(false);
                                                              },
                                                              type: 'submit',
                                                          },
                                                          {
                                                              appearance: 'link',
                                                              text: exampleState.isContentScrollable
                                                                  ? 'No, cancel'
                                                                  : 'Cancel',
                                                              onClick: () => {
                                                                  setDialogActive(false);
                                                              },
                                                          },
                                                      ]
                                                    : undefined
                                            }
                                            footerSlot={
                                                exampleState.footer === 'hasFooterSlot' ? (
                                                    <Spacing vertical="base" horizontal="medium">
                                                        <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                                                            <div className="cmds-g-layout-grouping">
                                                                <Button
                                                                    onClick={() => {
                                                                        setDialogActive(false);
                                                                    }}>
                                                                    {exampleState.isContentScrollable
                                                                        ? 'Next'
                                                                        : 'Export subscribers'}
                                                                </Button>
                                                                <Button
                                                                    appearance="link-secondary"
                                                                    onClick={() => {
                                                                        setDialogActive(false);
                                                                    }}>
                                                                    Cancel
                                                                </Button>
                                                            </div>
                                                            <div style={{color: '#8e9aad'}}>Step 1 of 2</div>
                                                        </div>
                                                    </Spacing>
                                                ) : (
                                                    undefined
                                                )
                                            }
                                            {...{
                                                appearance: exampleState.appearance,
                                                hasCloseButton: exampleState.hasCloseButton,
                                                hasDividers: exampleState.hasDividers,
                                                isContentScrollable: exampleState.isContentScrollable,
                                                isDismissibleOutside: exampleState.isDismissibleOutside,
                                                isFullScreenHeight: exampleState.isFullScreenHeight,
                                            }}
                                        />
                                    </DialogForm>
                                )}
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
                name="Dialog"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Dialog} from '@cmds/dialog';
import {Choice} from '@cmds/choice';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';

const Example = () => {

    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Button id="alert-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
                ${exampleState.isFormSubmit ? dialogFormOverrideOutput : dialogOverrideOutput}
            )}
        </React.Fragment>
    );
}

export {Example};`}
            />
        </div>
    );
};

export {DialogExamples};
