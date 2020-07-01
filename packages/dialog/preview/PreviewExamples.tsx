import React, {useState} from 'react';
import {Dialog} from '../src';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Banner} from '@cmds/banner';
import {designedExamples} from './DesignedExamples';
import {fullHeightExamples} from './FullHeightExamples';

const DismissibleOutside = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner>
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
            <Button id="alert-dialog" onClick={() => setDialogActive(true)} appearance="secondary">Open dialog, dismiss it outside</Button>
            {isDialogActive && (
                <Dialog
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

const CustomScroll = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner>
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
            <Button id="alert-dialog" onClick={() => setDialogActive(true)} appearance="secondary">Open dialog with custom scroll</Button>
            {isDialogActive && (
                <Dialog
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
                <Banner>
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
                <Button id="alert-dialog" onClick={() => setDialogActive(true)} appearance="secondary">Open dialog to allow scrollable page</Button>
            </Spacing>
            {isDialogActive && (
                <Dialog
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

const variants = [
    {
        name: 'Default',
        category: 'Dismissible outside',
        component: DismissibleOutside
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
];

const examples = [
    ...designedExamples,
    ...fullHeightExamples,
    ...variants
]

export {examples};
