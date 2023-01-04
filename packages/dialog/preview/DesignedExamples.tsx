import React, {useState} from 'react';
import {Dialog} from '../src';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Banner} from '@cmds/banner';
import {Steps} from '@cmds/steps';
import {Tabs, Tab} from '@cmds/tabs';

const AlertDialog = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="alert-dialog-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li>
                            <code>width="646px"</code>
                        </li>
                        <li>
                            contains <code>headingSlot</code>, <code>contentSlot</code>, <code>actionSlot</code>
                        </li>
                    </ul>
                    <p>Behaviours:</p>
                    <ul className="c-list">
                        <li>
                            Spacing of 16px is applied to all four sides of the dialog so that the edges do not meet the
                            sides of the viewport.
                        </li>
                        <li>If the viewport width is smaller than the specified width, it will scale down to fit.</li>
                        <li>
                            If the viewport height is smaller than the contents of the dialog, the entire dialog
                            contents become scrollable.
                        </li>
                    </ul>
                </Banner>
            </Spacing>
            <Button id="alert-dialog" onClick={() => setDialogActive(true)}>
                ☢️ Open alert dialog
            </Button>
            {isDialogActive && (
                <Dialog
                    id="alert"
                    ariaLabel="Delete segment"
                    headingSlot={<h1 className="cmds-typography-subtitle">Delete segment</h1>}
                    contentSlot={<Spacing vertical="small" horizontal="base">Are you sure you want to do this?</Spacing>}
                    actionSlot={[
                        {
                            appearance: 'flat-primary',
                            text: 'Yes',
                            onClick: () => {
                                setDialogActive(false);
                            },
                        },
                        {
                            appearance: 'link',
                            text: 'Cancel',
                            onClick: () => {
                                setDialogActive(false);
                            },
                        },
                    ]}
                    width="640px"
                    onClose={() => setDialogActive(false)}
                />
            )}
        </React.Fragment>
    );
};

const SimpleDialog = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="simple-dialog-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li>
                            <code>width="666px"</code>
                        </li>
                        <li>
                            contains <code>headingSlot</code> and <code>contentSlot</code>
                        </li>
                    </ul>
                    <p>Behaviours:</p>
                    <ul className="c-list">
                        <li>
                            Spacing of 16px is applied to all four sides of the dialog so that the edges do not meet the
                            sides of the viewport.
                        </li>
                        <li>If the viewport width is smaller than the specified width, it will scale down to fit.</li>
                        <li>
                            If the viewport height is smaller than the contents of the dialog, the entire dialog
                            contents become scrollable.
                        </li>
                    </ul>
                </Banner>
            </Spacing>
            <Button id="simple-dialog" onClick={() => setDialogActive(true)}>
                🌼 Open simple dialog
            </Button>
            {isDialogActive && (
                <Dialog
                    id="simple"
                    ariaLabel="Like dialogs"
                    headingSlot={<h1 className="cmds-font-size--large">I heard you like dialogs.</h1>}
                    contentSlot={
                        <Spacing inside="medium" between="base">
                            <div>
                                A Dialog is a secondary window with information that catches the attention of the user
                                and temporarily covers the content of the page, but is still within the context of the
                                task.
                            </div>
                            <div>
                                The Dialog can be built with different sizes and anatomy to best fit the amount of
                                content you have. It should never completely cover the screen it belongs to.
                            </div>
                            <div>
                                The Dialog must be triggered by user interaction, but should never be triggered from
                                another dialog – a dialog should never appear inside of another dialog.
                            </div>
                        </Spacing>
                    }
                    width="666px"
                    onClose={() => setDialogActive(false)}
                />
            )}
        </React.Fragment>
    );
};

const ConfirmationDialog = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="confirmation-dialog-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li>
                            <code>width="1200px"</code>
                        </li>
                        <li>
                            <code>hasDividers={`{true}`}</code>
                        </li>
                        <li>
                            contains <code>headingSlot</code>, <code>contentSlot</code> and <code>actionSlot</code>
                        </li>
                    </ul>
                    <p>Behaviours:</p>
                    <ul className="c-list">
                        <li>
                            Spacing of 16px is applied to all four sides of the dialog so that the edges do not meet the
                            sides of the viewport.
                        </li>
                        <li>If the viewport width is smaller than the specified width, it will scale down to fit.</li>
                        <li>
                            If the viewport height is smaller than the contents of the dialog, the contents of{' '}
                            <code>contentSlot</code> becomes scrollable.
                        </li>
                    </ul>
                </Banner>
            </Spacing>
            <Button id="confirmation-dialog" onClick={() => setDialogActive(true)}>
                🧽 Open confirmation dialog
            </Button>
            {isDialogActive && (
                <Dialog
                    id="confirmation"
                    ariaLabel="Set up domain authentication"
                    hasDividers={true}
                    headingSlot={<h1 className="cmds-font-size--large">Set up domain authentication</h1>}
                    contentSlot={
                        <Spacing inside="medium">
                            <Steps step={1} status="completed" title="Your domain">
                                <div>@ripcurl.com.au</div>
                            </Steps>
                            <Steps step={2} status="active" title="DNS settings">
                                <Spacing below="large">
                                    <p>
                                        You (or someone else) will need access to your domain's DNS host to complete
                                        this.
                                    </p>
                                </Spacing>
                                <Tabs label="Label for tab group">
                                    <Tab id="tab-id-1" title="Instructions">
                                        <p>Sed posuere consectetur est at lobortis.</p>
                                    </Tab>
                                    <Tab id="tab-id-2" title="Share instructions">
                                        <p>
                                            Donec ullamcorper nulla non metus auctor fringilla. Integer posuere erat a
                                            ante venenatis dapibus posuere velit aliquet.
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
                                    Maecenas faucibus mollis interdum. Morbi leo risus, porta ac consectetur ac,
                                    vestibulum at eros. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor
                                    auctor. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Nullam quis
                                    risus eget urna mollis ornare vel eu leo. Integer posuere erat a ante venenatis
                                    dapibus posuere velit aliquet.
                                </p>
                            </Steps>
                        </Spacing>
                    }
                    width="1200px"
                    actionSlot={[
                        {
                            appearance: 'flat-primary',
                            text: 'Done',
                            onClick: () => {
                                setDialogActive(false);
                            },
                        },
                        {
                            appearance: 'link',
                            text: 'Cancel',
                            onClick: () => {
                                setDialogActive(false);
                            },
                        },
                    ]}
                    onClose={() => setDialogActive(false)}
                />
            )}
        </React.Fragment>
    );
};

const designedExamples = [
    {
        name: 'Alert',
        category: 'Design Dialog types',
        component: AlertDialog,
    },
    {
        name: 'Simple',
        category: 'Design Dialog types',
        component: SimpleDialog,
    },
    {
        name: 'Confirmation',
        category: 'Design Dialog types',
        component: ConfirmationDialog,
    },
];

export {designedExamples};
