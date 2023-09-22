import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Button} from '@cmds/button';
import {Dialog, AlertDialog, CreateDialog, ChoiceDialog, ContentDialog, PromotionalDialog} from '@cmds/dialog';
import {Input} from '@cmds/input';
import {Spacing} from '@cmds/spacing';
import {Checkbox} from '@cmds/checkbox';
import {Choice} from '@cmds/choice';
import {Calendar} from '@cmds/calendar';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {DialogTypeaheadExample} from './DialogTypeaheadExample';
import {CreateDialogPanel} from '@cmds/dialog/dist/CreateDialog';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {NewCampaignIllustration, NewSubscriberListIllustration, NewJourneyIllustration} from './Illustration';
import './DialogExamples.scss';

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
            {
                name: 'ContentDialog',
                id: 'contentdialog',
            },
            {
                name: 'Dialog',
                id: 'dialog',
            },
            {
                name: 'PromotionalDialog',
                id: 'promotionaldialog',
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
        viewCategories: ['promotionaldialog'],
        name: 'Number of columns',
        id: 'promotional-columns',
        type: 'union',
        values: [
            {
                name: 'One',
                id: 'one',
            },
            {
                name: 'Two',
                id: 'two',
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
                        };
                    }
                        return {
                            hasCloseButton: true,
                        };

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
    {
        viewCategories: ['contentdialog'],
        name: 'Appearance',
        id: 'contentSize',
        type: 'union',
        values: [
            {
                name: 'Small',
                id: 'small',
            },
            {
                name: 'Medium',
                id: 'medium',
            },
            {
                name: 'Full',
                id: 'full',
            },
        ],
    },
    {
        viewCategories: ['contentdialog'],
        name: 'Dialog contents',
        id: 'content-contents',
        type: 'options',
        values: [
            {
                name: 'Dividers',
                id: 'hasDividers',
            },
        ],
    },
    {
        viewCategories: ['contentdialog'],
        name: 'Dialog footer',
        id: 'content-footer',
        type: 'options',
        values: [
            {
                name: 'Footer slot',
                id: 'hasFooterSlot',
            },
            {
                name: 'Footer hidden',
                id: 'isFooterHidden',
            },
            {
                name: 'Footer sticky',
                id: 'isFooterSticky',
            },
        ],
    },
    {
        viewCategories: ['contentdialog'],
        name: 'Attributes',
        id: 'content-attributes',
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
        ],
    },
    {
        name: 'Non-CMDS helpers',
        id: 'helpers',
        type: 'options',
        values: [
            {
                name: 'Modal Portal (recommended)',
                id: 'hasModalPortal',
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
        appearance: 'alertdialog',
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
        hasFooterSlot: true,
        isDismissibleOutside: true,
        isFooterHidden: false,
        isFooterSticky: true,
        contentSize: 'medium',
        hasModalPortal: false,
        'promotional-columns': 'two',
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
    };

    const numberOfPanels = panelsToNumber[exampleState.panels];

    const panelItems = createDialogItems.filter((panel, index) => {
        return index < numberOfPanels;
    });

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
                                            ? `<Spacing inside="base" between="medium">
                                    <div>You are about to delete <strong>1a COVID-19 New South Wales</strong> and all of its subscribers. This will not affect the same subscribers in any other lists, even if they use the same email. This action cannot be undone.</div>
                                    <Checkbox
                                        label="Yes, delete 1a COVID-19 New South Wales and 13 subscribers"
                                        id="remove"
                                        name="example-dialog-delete"
                                        onChange={() => {console.log('Checkbox clicked')}}
                                    />
                                </Spacing>`
                                            : `<Spacing inside="base">
                                    The list <strong>1a COVID-19 New South Wales</strong> will be deleted.
                                </Spacing>`
                                        : `<Spacing inside="base">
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
                                    appearance: 'flat-primary',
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
                                <Spacing inside="base">
                                    <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                                        <div className="cmds-g-layout-grouping">
                                            <Button
                                                appearance="flat-primary"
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
                                        ? `<Spacing inside="base" between="medium">
                                <div>You are about to delete <strong>1a COVID-19 New South Wales</strong> and all of its subscribers. This will not affect the same subscribers in any other lists, even if they use the same email. This action cannot be undone.</div>
                                <Checkbox
                                    label="Yes, delete 1a COVID-19 New South Wales and 13 subscribers"
                                    id="remove"
                                    name="example-dialog-delete"
                                    onChange={() => {console.log('Checkbox clicked')}}
                                />
                            </Spacing>`
                                        : `<Spacing inside="base">
                                The list <strong>1a COVID-19 New South Wales</strong> will be deleted.
                            </Spacing>`
                                    : `<Spacing inside="base">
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
                                appearance: 'flat-primary',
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
                            <Spacing inside="base">
                                <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                                    <div className="cmds-g-layout-grouping">
                                        <Button appearance="flat-primary" onClick={() => {setDialogActive(false)}}>${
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
            <Spacing inside="base" between="medium">
                <div>
                    You are about to delete <strong>1a COVID-19 New South Wales</strong> and all of its subscribers.
                    This will not affect the same subscribers in any other lists, even if they use the same email. This
                    action cannot be undone.
                </div>
                <Checkbox
                    label="Yes, delete 1a COVID-19 New South Wales and 13 subscribers"
                    id="delete-list"
                    name="example-dialog-delete"
                    onChange={() => {
                        console.log('Checkbox clicked');
                    }}
                />
            </Spacing>
        ) : (
            <Spacing inside="base">
                The list <strong>1a COVID-19 New South Wales</strong> will be deleted.
            </Spacing>
        ));

    const dialogExampleCode = `
import React, {useState} from 'react';
import {Dialog} from '@cmds/dialog';
import {Checkbox} from '@cmds/checkbox';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';${
        exampleState.hasModalPortal
            ? `
import {ModalPortal} from '~components/ModalPortal';`
            : ''
    }

const Example = () => {

    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Button appearance="flat-primary" id="alert-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
                ${exampleState.hasModalPortal ? `<ModalPortal> ` : '<React.Fragment>'}
                    ${exampleState.isFormSubmit ? dialogFormOverrideOutput : dialogOverrideOutput}
                ${exampleState.hasModalPortal ? `</ModalPortal> ` : '</React.Fragment>'}
            )}
        </React.Fragment>
    );
}

export {Example};`;

    const alertDialogExampleCode = `
import React, {useState} from 'react';
import {AlertDialog} from '@cmds/dialog';
import {Button} from '@cmds/button';${
        exampleState.hasModalPortal
            ? `
import {ModalPortal} from '~components/ModalPortal';`
            : ''
    }

const Example = () => {

    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Button appearance="flat-primary" id="alert-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
                ${exampleState.hasModalPortal ? `<ModalPortal> ` : '<React.Fragment>'}
                    <AlertDialog
                        title="Cancel ‘My campaign 202058’?"
                        message="Once the scheduled campaign has been cancelled it will be moved to Drafts. Please note that this process cannot be undone."
                        primaryButtonSlot={
                            <Button appearance="flat-primary" id="yes-cancel" onClick={() => {setDialogActive(false);}}>Yes, cancel</Button>
                        }${
                            exampleState.hasSecondaryButton
                                ? `
                        secondaryButtonSlot={
                            <Button appearance="link-secondary" id="no-remain">No, remain scheduled</Button>
                        }`
                                : ''
                        }
                    />
                ${exampleState.hasModalPortal ? `</ModalPortal>` : '</React.Fragment>'}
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
import {NewSubscriberListIllustration, NewCampaignIllustration, NewJourneyIllustration} from './Illustration';${
        exampleState.hasModalPortal
            ? `
import {ModalPortal} from '~components/ModalPortal';`
            : ''
    }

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
            },${
                exampleState.hasTooltip
                    ? `
            tooltipText: 'well, this is exciting',`
                    : ''
            }${
        exampleState.hasDisabled
            ? `
            isDisabled: false,`
            : ''
    }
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
            <Button appearance="flat-primary" id="create-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
                ${exampleState.hasModalPortal ? `<ModalPortal> ` : '<React.Fragment>'}
                    <CreateDialog
                        onClose={() => {
                            setDialogActive(false);
                        }} panels={panelItems} />
                ${exampleState.hasModalPortal ? `</ModalPortal> ` : '</React.Fragment>'}
            )}
        </React.Fragment>
    );
}

export {Example};`;

    const choiceDialogExampleCode = `
import React, {useState} from 'react';
import {ChoiceDialog} from '@cmds/dialog';
import {Button} from '@cmds/button';
import {Input} from '@cmds/input';${
        exampleState.hasModalPortal
            ? `
import {ModalPortal} from '~components/ModalPortal';`
            : ''
    }

const Example = () => {

    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Button appearance="flat-primary" id="choice-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
                ${exampleState.hasModalPortal ? `<ModalPortal> ` : '<React.Fragment>'}
                    <ChoiceDialog
                        onClose={() => {
                            setDialogActive(false);
                        }}
                        title="Edit campaign name"
                        primaryButtonSlot={
                            <Button
                                appearance="flat-primary"
                                id="save" onClick={() => {
                                    setDialogActive(false);
                                }}>Save</Button>}${
                                    exampleState.hasSecondaryButton
                                        ? `
                        secondaryButtonSlot={
                            <Button appearance="link-secondary" id="cancel" onClick={() => {
                                    setDialogActive(false);
                                }}>Cancel</Button>
                        }`
                                        : ''
                                }
                    >
                        <Input id="campaign-name" label="Name your campaign" onChange={() => {}} />
                    </ChoiceDialog>
                ${exampleState.hasModalPortal ? `</ModalPortal> ` : '</React.Fragment>'}
            )}
        </React.Fragment>
    );
}

export {Example};`;

    const contentDialogExampleCode = `
import React, {useState} from 'react';
import {ContentDialog} from '@cmds/dialog';
import {Button} from '@cmds/button';${
        exampleState.hasModalPortal
            ? `
import {ModalPortal} from '~components/ModalPortal';`
            : ''
    }

const Example = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Button appearance="flat-primary" id="content-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
                ${exampleState.hasModalPortal ? `<ModalPortal> ` : '<React.Fragment>'}
                    <ContentDialog ${
                        exampleState.hasFooterSlot
                            ? `
                        footerSlot={<div style={{color: '#8e9aad'}}>Step 1 of 2</div>}`
                            : ''
                    }
                        hasCloseButton=${exampleState.hasCloseButton ? '{true}' : '{false}'}
                        hasDividers=${exampleState.hasDividers ? '{true}' : '{false}'}
                        isDismissibleOutside=${exampleState.isDismissibleOutside ? '{true}' : '{false}'}
                        isFooterHidden=${exampleState.isFooterHidden ? '{true}' : '{false}'}
                        id="content-dialog-example"
                        title="Cancel ‘My campaign 202058’?"
                        isFooterSticky=${exampleState.isFooterSticky ? '{true}' : '{false}'}
                        size=${exampleState.contentSize ? '{true}' : '{false}'}
                        isFocusLockDisabled={true}
                        onClose={() => {
                            setDialogActive(false);
                            console.log('closed');
                        }}
                        primaryButton={
                            <Button
                                appearance="flat-primary"
                                onClick={() => {
                                    setDialogActive(false);
                                }}
                                type="submit"
                                id="next-id">
                                Next
                            </Button>
                        }
                        secondaryButton={
                            <Button
                                appearance="link-secondary"
                                onClick={() => {
                                    setDialogActive(false);
                                }}
                                id="cancel-id">
                                Cancel
                            </Button>
                        }
                        contentSlot="Dialog content goes here"
                    />
                ${exampleState.hasModalPortal ? `</ModalPortal> ` : '</React.Fragment>'}
            )}
        </React.Fragment>
    )
}

export {Example};
`;

// displaySlot={<div className="c-promotional-image"><NewCampaignIllustration /></div>}
const promotionalDialogExampleCode = `
import React, {useState} from 'react';
import {PromotionalDialog} from '@cmds/dialog';

const Example = () => {
    
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Button appearance="flat-primary" id="content-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
            <PromotionalDialog${exampleState['promotional-columns'] === 'two' ? `
                displaySlot={<div className="c-promotional-image"><NewCampaignIllustration /></div>}` : ``}
                width="800px" title="promo" onClose={() => {
                setDialogActive(false);
            }} id="promotional-example">
                <Spacing inside="base" between="base">
                    <h2 className="cmds-typography-title-2">Add engagement segments</h2>
                    <div>
                        You are about to delete <strong>1a COVID-19 New South Wales</strong> and all of its subscribers.
                        This will not affect the same subscribers in any other lists, even if they use the same email. This
                        action cannot be undone.
                    </div>
                    <div>Are you sure you want to do this?</div>
                    <Checkbox
                        label="Yes, delete 1a COVID-19 New South Wales and 13 subscribers"
                        id="remove"
                        name="example-dialog-delete"
                        onChange={() => {
                            console.log('Choice clicked');
                        }}
                    />
                    <Button id="add" appearance="flat-primary" size="full" onClick={() => setDialogActive(false)}>
                        Add feature
                    </Button>
                </Spacing>
            </PromotionalDialog>) : null}
    )
}

export {Example};
`;

    const viewCategoryCode = {
        dialog: dialogExampleCode,
        alertdialog: alertDialogExampleCode,
        createdialog: createDialogExampleCode,
        choicedialog: choiceDialogExampleCode,
        contentdialog: contentDialogExampleCode,
        promotionaldialog: promotionalDialogExampleCode,
    };

    const [checkedItems, setCheckedItems] = useState([]);
    const [isSendStatus, setSendStatus] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [singleDate, setSingleDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    });
    const [isCalActive, setCalActive] = useState(false);

    const onToggleCheckbox = (id: string) => {
        const newCheckedItems = checkedItems.includes(id)
            ? checkedItems.concat(id)
            : checkedItems.filter((checkedItem) => checkedItem !== id);

        setCheckedItems(newCheckedItems);
    };

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div>
                                <Button
                                    appearance="flat-primary"
                                    id="open-dialog"
                                    onClick={() => setDialogActive(true)}>
                                    Open dialog example
                                </Button>
                                {isDialogActive && (
                                    <React.Fragment>
                                        {exampleState.viewCategory === 'promotionaldialog' ? (
                                            <PromotionalDialog
                                                displaySlot={exampleState['promotional-columns'] === 'two' ? <div className="c-promotional-image"><NewCampaignIllustration /></div> : undefined}
                                                width="800px" title="promo" onClose={() => {
                                                setDialogActive(false);
                                            }} id="promotional-example">
                                                <Spacing inside="base" between="base">
                                                    <h2 className="cmds-typography-title-2">Add engagement segments</h2>
                                                    <div>
                                                        You are about to delete <strong>1a COVID-19 New South Wales</strong> and all of its subscribers.
                                                        This will not affect the same subscribers in any other lists, even if they use the same email. This
                                                        action cannot be undone.
                                                    </div>
                                                    <div>Are you sure you want to do this?</div>
                                                    <Checkbox
                                                        label="Yes, delete 1a COVID-19 New South Wales and 13 subscribers"
                                                        id="remove"
                                                        name="example-dialog-delete"
                                                        onChange={() => {
                                                            console.log('Choice clicked');
                                                        }}
                                                    />
                                                    <Button id="add" appearance="flat-primary" size="full" onClick={() => setDialogActive(false)}>
                                                        Add feature
                                                    </Button>
                                                </Spacing>
                                            </PromotionalDialog>
                                        ) : null}
                                        {exampleState.viewCategory === 'dialog' ? (
                                            <DialogForm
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
                                                            <Spacing inside="base">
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
                                                                      appearance: 'flat-primary',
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
                                                            <Spacing inside="base">
                                                                <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                                                                    <div className="cmds-g-layout-grouping">
                                                                        <Button
                                                                            appearance="flat-primary"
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
                                        ) : null}
                                        {exampleState.viewCategory === 'choicedialog' ? (
                                            <ChoiceDialog
                                                onClose={() => {
                                                    setDialogActive(false);
                                                }}
                                                title="Edit campaign name"
                                                primaryButtonSlot={
                                                    <Button
                                                        appearance="flat-primary"
                                                        id="save"
                                                        onClick={() => {
                                                            setDialogActive(false);
                                                        }}>
                                                        Save
                                                    </Button>
                                                }
                                                secondaryButtonSlot={
                                                    exampleState.hasSecondaryButton ? (
                                                        <Button appearance="link-secondary" id="cancel">
                                                            Cancel
                                                        </Button>
                                                    ) : (
                                                        undefined
                                                    )
                                                }>
                                                <Input
                                                    id="campaign-name"
                                                    label="Name your campaign"
                                                    onChange={() => {}}
                                                />
                                            </ChoiceDialog>
                                        ) : null}
                                        {exampleState.viewCategory === 'alertdialog' ? (
                                            <AlertDialog
                                                title="Cancel ‘My campaign 202058’?"
                                                message="Once the scheduled campaign has been cancelled it will be moved to Drafts. Please note that this process cannot be undone."
                                                primaryButtonSlot={
                                                    <Button
                                                        appearance="flat-primary"
                                                        id="yes-cancel"
                                                        onClick={() => {
                                                            setDialogActive(false);
                                                        }}>
                                                        Yes, cancel
                                                    </Button>
                                                }
                                                secondaryButtonSlot={
                                                    exampleState.hasSecondaryButton ? (
                                                        <Button appearance="link-secondary" id="no-remain">
                                                            No, remain scheduled
                                                        </Button>
                                                    ) : (
                                                        undefined
                                                    )
                                                }
                                            />
                                        ) : null}
                                        {exampleState.viewCategory === 'createdialog' ? (
                                            <CreateDialog
                                                onClose={() => {
                                                    setDialogActive(false);
                                                }}
                                                panels={panelItems}
                                            />
                                        ) : null}

                                        {exampleState.viewCategory === 'contentdialog' ? (
                                            <ContentDialog
                                                footerSlot={
                                                    exampleState.hasFooterSlot && (
                                                        <div style={{color: '#8e9aad'}}>Step 1 of 2</div>
                                                    )
                                                }
                                                hasCloseButton={exampleState.hasCloseButton}
                                                hasDividers={exampleState.hasDividers}
                                                isDismissibleOutside={exampleState.isDismissibleOutside}
                                                isFooterHidden={exampleState.isFooterHidden}
                                                id="content-dialog-example"
                                                title="Cancel ‘My campaign 202058’?"
                                                isFooterSticky={exampleState.isFooterSticky}
                                                size={exampleState.contentSize}
                                                onClose={() => {
                                                    setDialogActive(false);
                                                    console.log('closed');
                                                }}
                                                primaryButton={
                                                    <Button
                                                        appearance="flat-primary"
                                                        onClick={() => {
                                                            setDialogActive(false);
                                                        }}
                                                        type="submit"
                                                        id="next-id">
                                                        Next
                                                    </Button>
                                                }
                                                secondaryButton={
                                                    <Button
                                                        appearance="link-secondary"
                                                        onClick={() => {
                                                            setDialogActive(false);
                                                        }}
                                                        id="cancel-id">
                                                        Cancel
                                                    </Button>
                                                }
                                                contentSlot={
                                                    <Spacing inside="base">
                                                        <div className="cmds-g-layout-grouping">
                                                            <div>
                                                                <Choice
                                                                    checked={checkedItems.includes('1')}
                                                                    name="checkbox-examples"
                                                                    id="example-checkbox1"
                                                                    onChange={(event) => {
                                                                        onToggleCheckbox('1');
                                                                        setSendStatus(false);
                                                                    }}
                                                                    appearance="panel"
                                                                    heading="Immediately"
                                                                />
                                                            </div>
                                                            <div>
                                                                <Choice
                                                                    checked={checkedItems.includes('2')}
                                                                    name="checkbox-examples"
                                                                    id="example-checkbox2"
                                                                    onChange={(event) => {
                                                                        onToggleCheckbox('2');
                                                                        setSendStatus(true);
                                                                    }}
                                                                    appearance="panel"
                                                                    heading="Schedule for later"
                                                                />
                                                            </div>
                                                        </div>
                                                        <Spacing vertical="x-large">
                                                            {isSendStatus ? (
                                                                <div>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>

                                                                    <ReactClickOutside
                                                                        id="tooltip-click-outside"
                                                                        excludeSelectors={[
                                                                            '#snapshot-list-details-trigger',
                                                                        ]}
                                                                        callback={() => {
                                                                            if (!ref.current.scrollStatus) {
                                                                                setCalActive(false);
                                                                            }
                                                                        }}>
                                                                        <Input
                                                                            value={inputValue}
                                                                            id="full-name"
                                                                            label="Full name"
                                                                            hideLabel={true}
                                                                            placeholder="Date"
                                                                            onChange={(event) => {
                                                                                const {currentTarget} = event;

                                                                                const {value} = currentTarget;

                                                                                setInputValue(value);
                                                                            }}
                                                                            onBlur={(event) => {
                                                                                // can also handle blur events and anything an input can use
                                                                                console.log(
                                                                                    'event:',
                                                                                    event.currentTarget.value
                                                                                );
                                                                                // setCalActive(false);
                                                                            }}
                                                                            onFocus={() => {
                                                                                setCalActive(true);
                                                                            }}
                                                                        />

                                                                        <div className="c-cal">
                                                                            <div className="c-cal__inner">
                                                                                {isCalActive && (
                                                                                    <Calendar
                                                                                        id="example"
                                                                                        numberOfMonths="one"
                                                                                        date={{
                                                                                            day: 2,
                                                                                            month: 2,
                                                                                            year: 2020,
                                                                                        }}
                                                                                        type="single-date"
                                                                                        onSelectDate={({
                                                                                            day,
                                                                                            month,
                                                                                            year,
                                                                                        }) => {
                                                                                            setSingleDate({
                                                                                                day,
                                                                                                month,
                                                                                                year,
                                                                                            });
                                                                                        }}
                                                                                    />
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                    </ReactClickOutside>

                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                    <p>
                                                                        Lorem ipsum dolor sit amet consectetur,
                                                                        adipisicing elit. Incidunt quo unde quod porro
                                                                        odio repellat sed aut qui asperiores inventore
                                                                        quisquam corporis eveniet quas ipsam aliquam
                                                                        laborum sint, quidem est.
                                                                    </p>
                                                                </div>
                                                            ) : (
                                                                <div>
                                                                    <p>This is an immediate send</p>
                                                                </div>
                                                            )}
                                                        </Spacing>
                                                    </Spacing>
                                                }
                                            />
                                        ) : null}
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
