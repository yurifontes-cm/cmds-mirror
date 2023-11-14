import React, {useState, useRef, useEffect} from 'react';
import classNames from 'classnames';
import {Dialog, FlatDialog} from '../src';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Checkbox} from '@cmds/checkbox';
import {Typeahead} from '@cmds/typeahead';
import {Tabs, Tab} from '@cmds/tabs';
import {staticExamples} from './StaticExamples';
import {createDialogExamples} from './CreateDialogExamples';
import {alertDialogExamples} from './AlertDialogExamples';
import {choiceDialogExamples} from './ChoiceDialogExamples';
import {contentDialogExamples} from './ContentDialogExamples';
import {contentToChoiceDialogExamples} from './ContentToChoiceDialogExamples';
import {PromotionalDialog} from '../src';
import { NewCampaignIllustration } from './Illustration';

const controls = [
    {
        name: 'Type',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Component (default)',
                id: 'component',
                default: true,
            },
            {
                name: 'Dialog element',
                id: 'element',
            },
        ],
    },
    {
        name: 'Appearance',
        id: 'appearance',
        viewCategories: ['component'],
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
        viewCategories: ['component', 'element'],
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
        viewCategories: ['component', 'element'],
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
        viewCategories: ['component', 'element'],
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
                name: 'Custom max height',
                id: 'hasCustomMaxHeight',
            },
            {
                name: 'Custom overlay color',
                id: 'hasCustomOverlayColor',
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
                    return {
                        isScrollable: false,
                    };
                },
            },
            {
                name: 'Whole dialog scrollable',
                id: 'isScrollable',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        hasDividers: false,
                        isContentScrollable: false,
                    };
                },
            },
        ],
    },
    {
        name: 'Theme',
        id: 'theme',
        viewCategories: ['component'],
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'theme-none',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        viewCategory: 'component',
        appearance: 'dialog',
        hasDividers: true,
        hasActions: true,
        hasCloseButton: true,
        footer: 'hasActions',
        isFormSubmit: false,
        isContentScrollable: true,
        isScrollable: false,
        theme: 'theme-none',
    },
};

const DialogTypeaheadExample = () => (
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
);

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

const InteractiveExample = ({controlState: exampleState}) => {
    const [isDialogActive, setDialogActive] = useState(false);

    const showContentScrollableExample = () =>
        (exampleState.hasDividers ? (
            <Spacing inside="base" between="base">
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
            </Spacing>
        ) : (
            <Spacing inside="base">
                The list <strong>1a COVID-19 New South Wales</strong> will be deleted.
            </Spacing>
        ));

    const showContentNotScrollableExample = (isDialogScrollable: boolean) =>
        (isDialogScrollable ? (
            <Spacing inside="base">
                <Spacing between="base" bottom="base">
                    <div>
                        <strong>👋 Hello.</strong>
                    </div>
                    <div>
                        A Dialog is a secondary window with information that catches the attention of the user and
                        temporarily covers the content of the page, but is still within the context of the task.
                    </div>
                    <div>
                        The Dialog can be built with different sizes and anatomy to best fit the amount of content you
                        have. It should never completely cover the screen it belongs to.
                    </div>
                    <div>
                        The Dialog must be triggered by user interaction, but should never be triggered from another
                        dialog – a dialog should never appear inside of another dialog.
                    </div>
                    <div>
                        A Dialog is a secondary window with information that catches the attention of the user and
                        temporarily covers the content of the page, but is still within the context of the task.
                    </div>
                    <div>
                        The Dialog can be built with different sizes and anatomy to best fit the amount of content you
                        have. It should never completely cover the screen it belongs to.
                    </div>
                    <div>
                        The Dialog must be triggered by user interaction, but should never be triggered from another
                        dialog – a dialog should never appear inside of another dialog.
                    </div>
                </Spacing>
                <Spacing between="base" bottom="base">
                    <div>
                        <strong>👋 Hello.</strong>
                    </div>
                    <div>
                        A Dialog is a secondary window with information that catches the attention of the user and
                        temporarily covers the content of the page, but is still within the context of the task.
                    </div>
                    <div>
                        The Dialog can be built with different sizes and anatomy to best fit the amount of content you
                        have. It should never completely cover the screen it belongs to.
                    </div>
                    <div>
                        The Dialog must be triggered by user interaction, but should never be triggered from another
                        dialog – a dialog should never appear inside of another dialog.
                    </div>
                    <div>
                        A Dialog is a secondary window with information that catches the attention of the user and
                        temporarily covers the content of the page, but is still within the context of the task.
                    </div>
                    <div>
                        The Dialog can be built with different sizes and anatomy to best fit the amount of content you
                        have. It should never completely cover the screen it belongs to.
                    </div>
                    <div>
                        The Dialog must be triggered by user interaction, but should never be triggered from another
                        dialog – a dialog should never appear inside of another dialog.
                    </div>
                </Spacing>
            </Spacing>
        ) : (
            <Spacing inside="base">
                <DialogTypeaheadExample />
            </Spacing>
        ));

    const showDialogComponentExample = (
        <div>
            <Button id="alert-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
                <div
                    className={classNames({
                    'c-custom-overlay': exampleState.hasCustomOverlayColor,
                    [`c-preview-dialog-${exampleState.theme}-theme`]: exampleState.theme,
                })}>
                    <DialogForm onClose={() => setDialogActive(false)} isForm={exampleState.isFormSubmit}>
                        <Dialog
                            maxHeight={exampleState.hasCustomMaxHeight ? 'min(80vh, 300px)' : undefined}
                            id="example-dialog"
                            ariaLabel="CMDS example Dialog"
                            headingSlot={
                                <h1 className="cmds-typography-subtitle">
                                    {exampleState.isContentScrollable ? 'Delete list?' : 'Export list'}
                                </h1>
                            }
                            contentSlot={
                                exampleState.isContentScrollable
                                    ? showContentScrollableExample()
                                    : showContentNotScrollableExample(exampleState.isScrollable)
                            }
                            width="666px"
                            onClose={() => setDialogActive(false)}
                            actionSlot={
                                exampleState.footer === 'hasActions'
                                    ? [
                                          {
                                              appearance: 'flat-primary',
                                              text: exampleState.isContentScrollable ? 'Delete list' : 'Export subscribers',
                                              onClick: () => {
                                                  setDialogActive(false);
                                              },
                                              type: 'submit',
                                          },
                                          {
                                              appearance: 'link',
                                              text: exampleState.isContentScrollable ? 'No, cancel' : 'Cancel',
                                              onClick: () => {
                                                  setDialogActive(false);
                                              },
                                          },
                                      ]
                                    : undefined
                            }
                            footerSlot={
                                exampleState.footer === 'hasFooterSlot' ? (
                                    <Spacing vertical="base" horizontal="base">
                                        <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                                            <div className="cmds-g-layout-grouping">
                                                <Button
                                                    onClick={() => {
                                                        setDialogActive(false);
                                                    }}
                                                    type="submit">
                                                    {exampleState.isContentScrollable ? 'Next' : 'Export subscribers'}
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
                                isScrollable: exampleState.isScrollable,
                            }}
                        />
                    </DialogForm>
                </div>
            )}
        </div>
    );

    const [isDialogOpen, setDialogOpen] = useState(false);
    const dialogExampleOnClose = () => {
        console.log('let’s close this');
        setDialogOpen(false);
    };

    const showDialogElementExample = (
        <React.Fragment>
            <Button id="alert-dialog" onClick={() => setDialogOpen(true)}>
                Open dialog example
            </Button>
            <DialogForm onClose={() => setDialogActive(false)} isForm={exampleState.isFormSubmit}>
                <FlatDialog
                    isOpen={isDialogOpen}
                    id="flat-dialog-example"
                    ariaLabel="The Flattening 🥞"
                    headingSlot={
                        <h1 className="cmds-typography-subtitle">
                            The Flattening 🥞
                        </h1>
                    }
                    contentSlot={
                        exampleState.isContentScrollable
                            ? showContentScrollableExample()
                            : showContentNotScrollableExample(exampleState.isScrollable)
                    }
                    width="666px"
                    onClose={dialogExampleOnClose}
                    actionSlot={
                        exampleState.footer === 'hasActions'
                            ? [
                                  {
                                      appearance: 'flat-primary',
                                      text: exampleState.isContentScrollable ? 'Delete list' : 'Export subscribers',
                                      onClick: () => {
                                          setDialogOpen(false);
                                      },
                                      type: 'submit',
                                  },
                                  {
                                      appearance: 'link',
                                      text: exampleState.isContentScrollable ? 'No, cancel' : 'Cancel',
                                      onClick: () => {
                                          setDialogOpen(false);
                                      },
                                  },
                              ]
                            : undefined
                    }
                    footerSlot={
                        exampleState.footer === 'hasFooterSlot' ? (
                            <Spacing vertical="base" horizontal="base">
                                <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                                    <div className="cmds-g-layout-grouping">
                                        <Button
                                            onClick={() => {
                                                setDialogOpen(false);
                                            }}
                                            type="submit">
                                            {exampleState.isContentScrollable ? 'Next' : 'Export subscribers'}
                                        </Button>
                                        <Button
                                            appearance="link-secondary"
                                            onClick={() => {
                                                setDialogOpen(false);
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
                    maxHeight={exampleState.hasCustomMaxHeight ? 'min(80vh, 300px)' : undefined}
                    {...{
                        appearance: exampleState.appearance,
                        hasCloseButton: exampleState.hasCloseButton,
                        hasDividers: exampleState.hasDividers,
                        isContentScrollable: exampleState.isContentScrollable,
                        isDismissibleOutside: exampleState.isDismissibleOutside,
                        isFullScreenHeight: exampleState.isFullScreenHeight,
                        isScrollable: exampleState.isScrollable,
                    }}
                />
            </DialogForm>
        </React.Fragment>
    );

    const showExample = {
        'component': showDialogComponentExample,
        'element': showDialogElementExample,
    }

    return showExample[exampleState.viewCategory];
};

const InteractivePromotionalExample = ({controlState}) => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <div>
            <Button appearance="flat-primary" id="choice-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive
            ? <PromotionalDialog
                    width="900px"
                    displaySlot={controlState.columns === 'two' ? <div className="c-promotional-image"><NewCampaignIllustration /></div> : undefined} onClose={() => {
                        setDialogActive(false);
                    }} title="promo" id="promo-example">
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
                    </PromotionalDialog> : null}
        </div>
    )
}

const addControlSetup = (example) => {
    return {
        ...example,
        controlSetup: {
            controls: [],
            defaultState: {},
        },
    }
}

const promotionalControls = [
    {
        name: 'Columns',
        id: 'columns',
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
];

const promotionalControlSetup = {
    controls: promotionalControls,
    defaultState: {
        columns: 'two',
    },
};

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    {
        name: 'Promotional',
        component: InteractivePromotionalExample,
        category: 'Interactive',
        controlSetup: promotionalControlSetup,
    },
    ...alertDialogExamples,
    ...choiceDialogExamples,
    ...createDialogExamples,
    ...contentDialogExamples,
    ...contentToChoiceDialogExamples,
    ...staticExamples.map(addControlSetup),
];

export {examples};
