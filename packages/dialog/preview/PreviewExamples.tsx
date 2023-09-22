import React, {useState} from 'react';
import classNames from 'classnames';
import {Dialog} from '../src';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Checkbox} from '@cmds/checkbox';
import {Steps} from '@cmds/steps';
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
                <Steps step={1} status="completed" title="Your domain">
                    <div>@ripcurl.com.au</div>
                </Steps>
                <Steps step={2} status="active" title="DNS settings">
                    <Spacing below="large">
                        <p>You (or someone else) will need access to your domain's DNS host to complete this.</p>
                    </Spacing>
                    <Tabs label="Label for tab group">
                        <Tab id="tab-id-1" title="Instructions">
                            <p>Sed posuere consectetur est at lobortis.</p>
                        </Tab>
                        <Tab id="tab-id-2" title="Share instructions">
                            <p>
                                Donec ullamcorper nulla non metus auctor fringilla. Integer posuere erat a ante
                                venenatis dapibus posuere velit aliquet.
                            </p>
                        </Tab>
                        <Tab id="tab-id-3" title="Use existing details">
                            <p>Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
                            <p>Vestibulum id ligula porta felis euismod semper.</p>
                        </Tab>
                    </Tabs>
                </Steps>
                <Steps step={3} status="inactive" title="Confirmation" />
                <Steps step={4} status="inactive" title="I am a title">
                    <p>
                        Maecenas faucibus mollis interdum. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
                        Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Morbi leo risus, porta ac
                        consectetur ac, vestibulum at eros. Nullam quis risus eget urna mollis ornare vel eu leo.
                        Integer posuere erat a ante venenatis dapibus posuere velit aliquet.
                    </p>
                </Steps>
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

    return (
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
