import React, {useState} from 'react';
import {Dialog} from '../src';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Banner} from '@cmds/banner';
import {Input} from '@cmds/input';

const FocusLockDialog = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="focus-lock-dialog-banner">
                    <p>Behaviours:</p>
                    <ul className="c-list">
                        <li>The first button can be focused with the keyboard.</li>
                        <li>When the dialog is opened with the keyboard, the input (the first focusable element in the dialog) is automatically focused.</li>
                    </ul>
                </Banner>
            </Spacing>
            <Spacing below="large"><Button appearance="secondary">Button outside dialog can take focus</Button></Spacing>
            <Button id="simple-dialog" onClick={() => setDialogActive(true)}>🎒 Open dialog</Button>
            {isDialogActive && (
                <Dialog
                    id="focus-lock-dialog"
                    ariaLabel="Focus lock"
                    headingSlot={<h1 className="cmds-font-size--large">Focus lock example</h1>}
                    contentSlot={
                        <Spacing inside="medium" between="base">
                            <div>A Dialog is a secondary window with information that catches the
                                attention of the user and temporarily covers the content of the page,
                                but is still within the context of the task.</div>
                            <Input label="Your name" />
                            <div>The Dialog can be built with different sizes and anatomy to best fit the
                                amount of content you have. It should never completely cover the screen
                                it belongs to.</div>
                            <div>
                                The Dialog must be triggered by user interaction, but should never be
                                triggered from another dialog – a dialog should never appear inside of
                                another dialog.</div>
                        </Spacing>
                    }
                    width="666px"
                    onClose={() => setDialogActive(false)}
                />
            )}
        </React.Fragment>
    );
}

const FocusLockOff = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="focus-lock-off-dialog-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li><code>autoFocusLock={`{false}`}</code></li>
                    </ul>
                    <p>Behaviours:</p>
                    <ul className="c-list">
                        <li>When the dialog is opened, nothing is automatically focused.</li>
                        <li>When the dialog is opened with the keyboard, and the Tab key is pressed, the input (the first focusable element in the dialog) is focused.</li>
                    </ul>
                </Banner>
            </Spacing>
            <Button id="simple-dialog" onClick={() => setDialogActive(true)}>🍉 Open dialog</Button>
            {isDialogActive && (
                <Dialog
                    id="focus-lock-off-dialog"
                    autoFocusLock={false}
                    ariaLabel="Focus lock"
                    headingSlot={<h1 className="cmds-font-size--large">Focus lock example</h1>}
                    contentSlot={
                        <Spacing inside="medium" between="base">
                            <div>A Dialog is a secondary window with information that catches the
                                attention of the user and temporarily covers the content of the page,
                                but is still within the context of the task.</div>
                            <Input label="Your name" />
                            <div>The Dialog can be built with different sizes and anatomy to best fit the
                                amount of content you have. It should never completely cover the screen
                                it belongs to.</div>
                            <div>
                                The Dialog must be triggered by user interaction, but should never be
                                triggered from another dialog – a dialog should never appear inside of
                                another dialog.</div>
                        </Spacing>
                    }
                    width="666px"
                    onClose={() => setDialogActive(false)}
                />
            )}
        </React.Fragment>
    );
}

const CustomInputFocus = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="custom-input-focus-dialog-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li>There are two inputs in the Dialog</li>
                        <li>second input in Dialog has <code>isFocused={`{true}`}</code></li>
                    </ul>
                    <p>Behaviours:</p>
                    <ul className="c-list">
                        <li>When the dialog is opened with the keyboard, the second input is automatically focused.</li>
                        <li>Pressing the Tab key will focus on the next focusable element, the close button.</li>
                    </ul>
                </Banner>
            </Spacing>
            <Button id="simple-dialog" onClick={() => setDialogActive(true)}>🙌 Open dialog</Button>
            {isDialogActive && (
                <Dialog
                    id="custom-input-focus-dialog"
                    ariaLabel="Focus lock"
                    headingSlot={<h1 className="cmds-font-size--large">Custom input focus example</h1>}
                    contentSlot={
                        <Spacing inside="medium" between="base">
                            <div>A Dialog is a secondary window with information that catches the
                                attention of the user and temporarily covers the content of the page,
                                but is still within the context of the task.</div>
                            <Input label="Your name" />
                            <Input label="Your last name" isFocused={true} />
                            <div>The Dialog can be built with different sizes and anatomy to best fit the
                                amount of content you have. It should never completely cover the screen
                                it belongs to.</div>
                            <div>
                                The Dialog must be triggered by user interaction, but should never be
                                triggered from another dialog – a dialog should never appear inside of
                                another dialog.</div>
                        </Spacing>
                    }
                    width="666px"
                    onClose={() => setDialogActive(false)}
                />
            )}
        </React.Fragment>
    );
}


const focusLockExamples = [
    {
        name: 'Default',
        category: 'Focus lock',
        component: FocusLockDialog
    },
    {
        name: 'Focus lock off',
        category: 'Focus lock',
        component: FocusLockOff
    },
    {
        name: 'Custom input focus',
        category: 'Focus lock',
        component: CustomInputFocus
    },
];

export {focusLockExamples};