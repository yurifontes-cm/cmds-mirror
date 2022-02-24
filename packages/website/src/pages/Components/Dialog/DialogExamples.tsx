import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Button} from '@cmds/button';
import {Dialog, AlertDialog, CreateDialog, ChoiceDialog} from '@cmds/dialog';
import {Input} from '@cmds/input';
import {Spacing} from '@cmds/spacing';
import {Choice} from '@cmds/choice';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {DialogTypeaheadExample} from './DialogTypeaheadExample';
import {CreateDialogPanel} from '@cmds/dialog/dist/CreateDialog';
import {NewCampaignIllustration, NewSubscriberListIllustration, NewJourneyIllustration} from './Illustration';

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
        name: 'Component',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Dialog',
                id: 'dialog',
            },
            {
                name: 'AlertDialog',
                id: 'alertdialog',
            },
            {
                name: 'CreateDialog',
                id: 'createdialog',
            },
            {
                name: 'ChoiceDialog',
                id: 'choicedialog',
            },
        ],
    },
    {
        viewCategories: ['createdialog'],
        name: 'Panels',
        id: 'panels',
        type: 'union',
        values: [
            {
                name: 'Two',
                id: 'two-panels',
            },
            {
                name: 'Three',
                id: 'three-panels',
                default: true,
            },
            {
                name: 'Four',
                id: 'four-panels',
            },
            {
                name: 'Five',
                id: 'five-panels',
            },
        ],
    },
    {
        viewCategories: ['createdialog'],
        name: 'Attributes',
        id: 'create-attributes',
        type: 'options',
        values: [
            {
                name: 'Tooltip first item',
                id: 'hasTooltip',
            },
            {
                name: 'Disabled first item',
                id: 'hasDisabled',
            },
        ],
    },
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        viewCategories: ['dialog'],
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
        viewCategories: ['dialog'],
        name: 'Dialog contents',
        id: 'contents',
        type: 'options',
        hideGroup: (exampleState: any) => {
            return exampleState.isContentScrollable === false;
        },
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
        viewCategories: ['dialog'],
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
        viewCategories: ['alertdialog', 'choicedialog'],
        name: 'Options',
        type: 'options',
        id: 'alert-options',
        values: [
            {
                name: 'With secondary button',
                id: 'hasSecondaryButton',
            },
        ],
    },
    {
        viewCategories: ['dialog'],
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
                enableRule: (event: any, exampleState: any) => {
                    if (exampleState.isDismissibleOutside === true) {
                        return {
                            hasCloseButton: false,
                        }
                    } else {
                        return {
                            hasCloseButton: true,
                        }
                    }
                },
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

// eslint-disable-next-line complexity
const DialogExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'dialog',
        hasDividers: true,
        hasActions: true,
        hasCloseButton: true,
        footer: 'hasActions',
        isFormSubmit: false,
        isContentScrollable: true,
        viewCategory: 'dialog',
        hasSecondaryButton: true,
        panels: 'three-panels',
        hasTooltip: false,
        hasDisabled: false,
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




    const createDialogItems: CreateDialogPanel[] = [
                {
                    id: 'create-campaign',
                    title: 'Campaign',
                    description: 'Design your email and choose to send immediately or schedule to send later.',
                    icon: <NewCampaignIllustration customerType={'Direct' as any} />,
                    onClick: () => {
                        setDialogActive(false);
                    },
                    tooltipText: exampleState.hasTooltip ? 'well, this is exciting' : undefined,
                    isDisabled: exampleState.hasDisabled ? true : undefined,
                },
                {
                    id: 'create-list',
                    title: 'List of subscribers',
                    description: 'Grow your audience by uploading a file or adding new subscribers manually.',
                    icon: <NewSubscriberListIllustration customerType={'Direct' as any} />,
                    onClick: () => {
                        setDialogActive(false);
                    },
                },
                {
                    id: 'create-automation',
                    title: 'Automated journey',
                    description: 'Set up automated emails based on a trigger such as an event, date or subscriber activity.',
                    icon: <NewJourneyIllustration customerType={'Direct' as any} />,
                    onClick: () => {
                        setDialogActive(false);
                    },
                },
                {
                    id: 'extra-automation',
                    title: 'Extra journey',
                    description: 'Set up automated emails based on a trigger such as an event, date or subscriber activity.',
                    icon: <NewJourneyIllustration customerType={'Direct' as any} />,
                    onClick: () => {
                        setDialogActive(false);
                    },
                },
                {
                    id: 'extra-automation2',
                    title: 'Extra journey2',
                    description: 'Set up automated emails based on a trigger such as an event, date or subscriber activity.',
                    icon: <NewJourneyIllustration customerType={'Direct' as any} />,
                    onClick: () => {
                        setDialogActive(false);
                    },
                },
            ];

    const panelsToNumber = {
        'two-panels': 2,
        'three-panels': 3,
        'four-panels': 4,
        'five-panels': 5,
    }

    const numberOfPanels = panelsToNumber[exampleState.panels];

    const panelItems = createDialogItems.filter((panel, index) => {
        return index < numberOfPanels;
    })



    const dialogFormOverrideOutput = `<form onSubmit={(e) => {e.preventDefault();}}>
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
                        headingSlot={<h1 className="cmds-typography-subtitle">${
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
                                appearance: 'link-secondary',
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
                    ariaLabel="${exampleState.isContentScrollable ? `Delete this list?` : `Export list`}"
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
                    width="652px"
                    onClose={() => setDialogActive(false)} // use a hook
                    headingSlot={<h1 className="cmds-typography-subtitle">${
                        exampleState.isContentScrollable ? 'Delete this list?' : 'Export list'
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
                            appearance: 'link-secondary',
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
        (exampleState.hasDividers ? (
            <Spacing inside="medium" between="medium">
                <div>
                    You are about to delete <strong>1a COVID-19 New South Wales</strong> and all of its subscribers.
                    This will not affect the same subscribers in any other lists, even if they use the same email. This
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
        ) : (
            <Spacing inside="medium">
                The list <strong>1a COVID-19 New South Wales</strong> will be deleted.
            </Spacing>
        ));

    const dialogExampleCode = `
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

export {Example};`;

const alertDialogExampleCode = `
import React, {useState} from 'react';
import {AlertDialog} from '@cmds/dialog';
import {Button} from '@cmds/button';

const Example = () => {

    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Button id="alert-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
                <AlertDialog
                    title="Cancel ‘My campaign 202058’?"
                    message="Once the scheduled campaign has been cancelled it will be moved to Drafts. Please note that this process cannot be undone."
                    primaryButtonSlot={
                        <Button id="yes-cancel" onClick={() => {setDialogActive(false);}}>Yes, cancel</Button>
                    }${exampleState.hasSecondaryButton ? `
                    secondaryButtonSlot={
                        <Button appearance="link-secondary" id="no-remain">No, remain scheduled</Button>
                    }` : ''}
                />
            )}
        </React.Fragment>
    );
}

export {Example};`;

const createDialogExampleCode = `
import React, {useState} from 'react';
import {CreateDialog} from '@cmds/dialog';
// type definition
import {CreateDialogPanel} from '@cmds/dialog/dist/CreateDialog';
// import illustrations to be used
import {NewSubscriberListIllustration, NewCampaignIllustration, NewJourneyIllustration} from './Illustration';

const Example = () => {

    const [isDialogActive, setDialogActive] = useState(false);

    const panelItems = [
        {
            id: 'create-campaign',
            title: 'Campaign',
            description: 'Design your email and choose to send immediately or schedule to send later.',
            icon: <NewCampaignIllustration customerType="Direct" />,
            onClick: () => {
                setDialogActive(false);
            },${exampleState.hasTooltip ? `
            tooltipText: 'well, this is exciting',` : ''}${exampleState.hasDisabled ? `
            isDisabled: false,` : ''}
        },
        {
            id: 'create-list',
            title: 'List of subscribers',
            description: 'Grow your audience by uploading a file or adding new subscribers manually.',
            icon: <NewSubscriberListIllustration customerType="Direct" />,
            onClick: () => {
                setDialogActive(false);
            },
        },
    ]

    return (
        <React.Fragment>
            <Button id="create-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
                <CreateDialog
                    onClose={() => {
                    setDialogActive(false);
                }} panels={panelItems} />
            )}
        </React.Fragment>
    );
}

export {Example};`;

const choiceDialogExampleCode = `
import React, {useState} from 'react';
import {ChoiceDialog} from '@cmds/dialog';
import {Button} from '@cmds/button';
import {Input} from '@cmds/input';

const Example = () => {

    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Button id="choice-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
                <ChoiceDialog
                    onClose={() => {
                        setDialogActive(false);
                    }}
                    title="Edit campaign name"
                    primaryButtonSlot={
                        <Button
                            id="save" onClick={() => {
                                setDialogActive(false);
                            }}>Save</Button>}${exampleState.hasSecondaryButton ? `
                    secondaryButtonSlot={
                        <Button appearance="link-secondary" id="cancel" onClick={() => {
                                setDialogActive(false);
                            }}>Cancel</Button>
                    }` : ''}
                >
                    <Input id="campaign-name" label="Name your campaign" onChange={() => {}} />
                </ChoiceDialog>
            )}
        </React.Fragment>
    );
}

export {Example};`;

    const viewCategoryCode = {
        dialog: dialogExampleCode,
        alertdialog: alertDialogExampleCode,
        createdialog: createDialogExampleCode,
        choicedialog: choiceDialogExampleCode,
    }

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div>
                                <Button id="open-dialog" onClick={() => setDialogActive(true)}>
                                    Open dialog example
                                </Button>
                                {isDialogActive && (
                                    <React.Fragment>
                                        {exampleState.viewCategory === 'dialog'
                                    ? <DialogForm
                                            onClose={() => setDialogActive(false)}
                                            isForm={exampleState.isFormSubmit}>
                                        <Dialog
                                            id="example-dialog"
                                            ariaLabel="CMDS example Dialog"
                                            headingSlot={
                                                <h1 className="cmds-typography-subtitle">
                                                    {exampleState.isContentScrollable
                                                        ? 'Delete this list?'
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
                                                              appearance: 'link-secondary',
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
                                                                    id="next-export"
                                                                    onClick={() => {
                                                                        setDialogActive(false);
                                                                    }}>
                                                                    {exampleState.isContentScrollable
                                                                        ? 'Next'
                                                                        : 'Export subscribers'}
                                                                </Button>
                                                                <Button
                                                                    id="cancel"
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
                    : null }
                    {exampleState.viewCategory === 'choicedialog' ? <ChoiceDialog
                        onClose={() => {
                        setDialogActive(false);
                    }}
                        title="Edit campaign name"
                        primaryButtonSlot={
                        <Button
                            id="save" onClick={() => {
                                setDialogActive(false);
                            }}>Save</Button>}
                        secondaryButtonSlot={exampleState.hasSecondaryButton ? <Button appearance="link-secondary" id="cancel">Cancel</Button> : undefined}
                >
                    <Input id="campaign-name" label="Name your campaign" onChange={() => {}} />
                </ChoiceDialog> : null}
                    {exampleState.viewCategory === 'alertdialog' ? <AlertDialog
                        title="Cancel ‘My campaign 202058’?"
                        message="Once the scheduled campaign has been cancelled it will be moved to Drafts. Please note that this process cannot be undone."
                        primaryButtonSlot={
                        <Button
                            id="yes-cancel" onClick={() => {
                                setDialogActive(false);
                            }}>Yes, cancel</Button>}
                        secondaryButtonSlot={exampleState.hasSecondaryButton ? <Button appearance="link-secondary" id="no-remain">No, remain scheduled</Button> : undefined}
                /> : null}
                {exampleState.viewCategory === 'createdialog' ? <CreateDialog
                    onClose={() => {
                    setDialogActive(false);
                }} panels={panelItems} /> : null}
                                    </React.Fragment>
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
                overrideOutput={viewCategoryCode[exampleState.viewCategory]}
            />
        </div>
    );
};

export {DialogExamples};
