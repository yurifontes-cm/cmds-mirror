import React, {useState} from 'react';
import {Dialog} from '../src';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Banner} from '@cmds/banner';
import {Input} from '@cmds/input';
import {Choice} from '@cmds/choice';
import {Textarea} from '@cmds/textarea';
import {Codeblock} from '@cmds/codeblock';
import {designedExamples} from './DesignedExamples';
import {fullHeightExamples} from './FullHeightExamples';
import {focusLockExamples} from './FocusLockExamples';
import {cmdsModalExamples} from './CMDSModalExamples';
import {godModeExamples} from './GodModeExamples';

const DismissibleOutside = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="dismissible-outside-dialog-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li><code>isDismissibleOutside={`{true}`}</code></li>
                        <li><code>hasCloseButton={`{false}`}</code></li>
                    </ul>
                    <p>Behaviours:</p>
                    <ul className="c-list">
                        <li>There is no close button.</li>
                        <li>If you click outside the bounds of the dialog, it disappears.</li>
                    </ul>
                </Banner>
            </Spacing>
            <Button id="dismissible-outside-dialog-button" onClick={() => setDialogActive(true)} appearance="secondary">Open dialog, dismiss it outside</Button>
            {isDialogActive && (
                <Dialog
                    id="dismissible-outside-dialog"
                    ariaLabel="Like dialogs"
                    isDismissibleOutside={true}
                    hasCloseButton={false}
                    headingSlot={<h1 className="cmds-font-size--large">I heard you like dialogs.</h1>}
                    contentSlot={
                        <Spacing inside="medium" between="base">
                            <div><strong>👋 Click outside the dialog to dismiss. There is no close button.</strong></div>
                            <div>A Dialog is a secondary window with information that catches the
                                attention of the user and temporarily covers the content of the page,
                                but is still within the context of the task.</div>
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

const FooterSlot = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="footerslot-dialog-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li><code>hasDividers={`{true}`}</code></li>
                        <li><code>width="666px"</code></li>
                        <li>contains <code>headingSlot</code>, <code>contentSlot</code>, <code>footerSlot</code></li>
                    </ul>
                </Banner>
            </Spacing>
            <Button appearance="secondary" id="footerslot-dialog" onClick={() => setDialogActive(true)}>footerSlot with dividers</Button>
            {isDialogActive && (
                <Dialog
                    id="footerslot"
                    hasDividers={true}
                    ariaLabel="Remove email addresses"
                    headingSlot={
                        <h1 style={{fontSize: '18px'}}>Remove email addresses</h1>
                    }
                    contentSlot={
                        <Spacing inside="medium">
                            <Spacing between="base">
                                <p>You are about to remove <strong>50 email addresses</strong>.</p>
                                <p>These email addresses can now be imported or subscribed to any of your regular lists. We recommend that you do not remove bounced emails.</p>
                                <Choice label="Yes, remove these emails" id="remove" type="checkbox" />
                            </Spacing>
                        </Spacing>
                    }
                    footerSlot={
                        <Spacing vertical="base" horizontal="medium">
                            <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                                <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                                    <Spacing right="small">
                                        <Button onClick={() => {setDialogActive(false)}}>Next</Button>
                                    </Spacing>
                                    <Button appearance="link-secondary" onClick={() => {setDialogActive(false)}}>Cancel</Button>
                                </div>
                                <div style={{color: '#8e9aad'}}>
                                    Step 1 of 2
                                </div>
                            </div>
                        </Spacing>
                    }
                    width="666px"
                    onClose={() => setDialogActive(false)}
                />
            )}
        </React.Fragment>
    );
}

const CustomScroll = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="custom-scroll-dialog-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li><code>hasDividers={`{true}`}</code></li>
                        <li>contains <code>headingSlot</code> and <code>contentSlot</code></li>
                        <li><code>contentSlot</code> contains a <code>div</code> with <code>height: 380px; overflow-y: auto</code></li>
                    </ul>
                    <p>Behaviours:</p>
                    <ul className="c-list">
                        <li>The implementer has applied a custom height of <code>380px</code>; if the contents of the dialog exceed this, it will scroll.</li>
                        <li>If the viewport height is smaller than the contents of the dialog, the entire dialog contents become scrollable, but the custom scroll in the 380px height <code>contentSlot</code> will be present <strong>as well</strong>.</li>
                    </ul>
                </Banner>
            </Spacing>
            <Button id="custom-scroll-dialog-button" onClick={() => setDialogActive(true)} appearance="secondary">Open dialog with custom scroll</Button>
            {isDialogActive && (
                <Dialog
                    id="custom-scroll-dialog"
                    ariaLabel="Like dialogs"
                    hasDividers={true}
                    headingSlot={<h1 className="cmds-font-size--large">I heard you like dialogs.</h1>}
                    contentSlot={
                        <div style={{height: '380px', overflowY: 'auto'}}>
                            <Spacing inside="medium" between="base">
                                <div><strong>👋 Click outside the dialog to dismiss. There is no close button.</strong></div>
                                <div>A Dialog is a secondary window with information that catches the
                                    attention of the user and temporarily covers the content of the page,
                                    but is still within the context of the task.</div>
                                <div>The Dialog can be built with different sizes and anatomy to best fit the
                                    amount of content you have. It should never completely cover the screen
                                    it belongs to.</div>
                                <div>
                                    The Dialog must be triggered by user interaction, but should never be
                                    triggered from another dialog – a dialog should never appear inside of
                                    another dialog.</div>
                                <div>A Dialog is a secondary window with information that catches the
                                    attention of the user and temporarily covers the content of the page,
                                    but is still within the context of the task.</div>
                                <div>The Dialog can be built with different sizes and anatomy to best fit the
                                    amount of content you have. It should never completely cover the screen
                                    it belongs to.</div>
                                <div>
                                    The Dialog must be triggered by user interaction, but should never be
                                    triggered from another dialog – a dialog should never appear inside of
                                    another dialog.</div>
                                <div>A Dialog is a secondary window with information that catches the
                                    attention of the user and temporarily covers the content of the page,
                                    but is still within the context of the task.</div>
                                <div>The Dialog can be built with different sizes and anatomy to best fit the
                                    amount of content you have. It should never completely cover the screen
                                    it belongs to.</div>
                                <div>
                                    The Dialog must be triggered by user interaction, but should never be
                                    triggered from another dialog – a dialog should never appear inside of
                                    another dialog.</div>
                            </Spacing>
                        </div>
                    }
                    width="666px"
                    onClose={() => setDialogActive(false)}
                />
            )}
        </React.Fragment>
    );
}

const ScrollBodyContent = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="scroll-body-dialog-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li><code>isHtmlBodyScrollable={`{true}`}</code></li>
                        <li><code>hasDividers={`{true}`}</code></li>
                        <li>contains <code>headingSlot</code> and <code>contentSlot</code></li>
                    </ul>
                    <p>Behaviours:</p>
                    <ul className="c-list">
                        <li>The body of the page behind the dialog should scroll.</li>
                    </ul>
                </Banner>
            </Spacing>
            <Spacing between="large">
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
            </Spacing>
            <Spacing top="large" below="large">
                <Button id="scroll-body-dialog-button" onClick={() => setDialogActive(true)} appearance="secondary">Open dialog to allow scrollable page</Button>
            </Spacing>
            {isDialogActive && (
                <Dialog
                    id="scroll-body-dialog"
                    ariaLabel="Like dialogs"
                    isHtmlBodyScrollable={true}
                    hasDividers={true}
                    headingSlot={<h1 className="cmds-font-size--large">I heard you like dialogs.</h1>}
                    contentSlot={
                        <Spacing inside="medium" between="base">
                            <div><strong>👋 Click outside the dialog to dismiss. There is no close button.</strong></div>
                            <div>A Dialog is a secondary window with information that catches the
                                attention of the user and temporarily covers the content of the page,
                                but is still within the context of the task.</div>
                            <div>The Dialog can be built with different sizes and anatomy to best fit the
                                amount of content you have. It should never completely cover the screen
                                it belongs to.</div>
                            <div>
                                The Dialog must be triggered by user interaction, but should never be
                                triggered from another dialog – a dialog should never appear inside of
                                another dialog.</div>
                            <div>A Dialog is a secondary window with information that catches the
                                attention of the user and temporarily covers the content of the page,
                                but is still within the context of the task.</div>
                            <div>The Dialog can be built with different sizes and anatomy to best fit the
                                amount of content you have. It should never completely cover the screen
                                it belongs to.</div>
                        </Spacing>
                    }
                    width="666px"
                    onClose={() => setDialogActive(false)}
                />
            )}
            <Spacing between="large">
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                    possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                    consequuntur asperiores quam?
                </p>
            </Spacing>
        </React.Fragment>
    );
}

const CloseExclusions = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="exclusions-dialog-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li>There are several focusable elements (including form elements) in the Dialog</li>
                        <li><code>onCloseExclusions={`{['input', 'textarea']}`}</code></li>
                        <li><code>hasDividers={`{true}`}</code></li>
                    </ul>
                    <p>Behaviours:</p>
                    <ul className="c-list">
                        <li>When the dialog is opened, the button (the first focusable element in the dialog) is automatically focused.</li>
                        <li>Pressing the Tab key will focus on the next focusable element, the first input.</li>
                        <li>Pressing the Esc key while the input or textarea are focused will not do anything.</li>
                        <li>Pressing the Esc key while any button (including the close button) are focused will close the dialog.</li>
                    </ul>
                </Banner>
            </Spacing>
            <Button id="exclusions-dialog-button" onClick={() => setDialogActive(true)}>Escape from me</Button>
            {isDialogActive && (
                <Dialog
                    id="exclusions-dialog"
                    hasDividers={true}
                    onCloseExclusions={['input', 'textarea']}
                    ariaLabel="Dialog escape test"
                    headingSlot={<h1 className="cmds-font-size--large">You cannot Escape from this Modal when any input is focused</h1>}
                    contentSlot={
                        <Spacing inside="medium" between="base">
                            <h2 className="cmds-title">Just try. <span role="img">😜</span></h2>
                            <p>Use this address to share these results with anyone. They'll only see these test results, and won't have any access to your account.</p>
                            <Button id="random-button">Some random button</Button>
                            <Input label="Your name" />
                            <Textarea label="Why are you here?" />
                            <Codeblock isButtonVisible={true} language="none">
                            {`https://g1.deploycreatesend.com/screens/r/53EA7DB738BE17FA`}
                            </Codeblock>
                        </Spacing>
                    }
                    width="666px"
                    onClose={() => setDialogActive(false)}
                />
            )}
        </React.Fragment>
    );
}

const variants = [
    {
        name: 'Default',
        category: 'Dismissible outside',
        component: DismissibleOutside
    },
    {
        name: 'With dividers',
        category: 'footerSlot',
        component: FooterSlot
    },
    {
        name: 'Default',
        category: 'Custom contentSlot',
        component: CustomScroll
    },
    {
        name: 'Default',
        category: 'Page scrollable',
        component: ScrollBodyContent
    },
    {
        name: 'Default',
        category: 'Escape exclusion',
        component: CloseExclusions
    },
];

const examples = [
    ...designedExamples,
    ...fullHeightExamples,
    ...focusLockExamples,
    ...variants,
    ...cmdsModalExamples,
    ...godModeExamples
]

export {examples};
