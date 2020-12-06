import React, {useState} from 'react';
import {Dialog} from '../src';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {Typeahead} from '@cmds/typeahead';
import {staticExamples} from './StaticExamples';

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
                    }
                },
            },
            {
                name: 'Full screen height',
                id: 'isFullScreenHeight',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        isContentScrollable: true,
                    }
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
                        }
                    }
                },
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
    }
}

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

    const showContentScrollableExample = () => (
        exampleState.hasDividers ? (
            <Spacing inside="medium" between="medium">
                <div>
                    You are about to delete{' '}
                    <strong>1a COVID-19 New South Wales</strong> and all of its
                    subscribers. This will not affect the same subscribers in
                    any other lists, even if they use the same email. This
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
                The list <strong>1a COVID-19 New South Wales</strong> will be
                deleted.
            </Spacing>
        )
    );

    return (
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
                                                    {exampleState.isContentScrollable ? 'Are you sure you want to delete this list?' : 'Export list'}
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
                                                              text: exampleState.isContentScrollable ? 'Delete list' : 'Export subscribers',
                                                              onClick: () => {
                                                                  setDialogActive(false);
                                                              },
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
                                                    <Spacing vertical="base" horizontal="medium">
                                                        <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                                                            <div className="cmds-g-layout-grouping">
                                                                <Button
                                                                    onClick={() => {
                                                                        setDialogActive(false);
                                                                    }}>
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
                                            }}
                                        />
                                    </DialogForm>
                                )}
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
    ...staticExamples,
]

export {examples};
