import React, {useState} from 'react';
import {Dialog} from '../src';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Banner} from '@cmds/banner';
import {Input} from '@cmds/input';
import {Choice} from '@cmds/choice';
import {Textarea} from '@cmds/textarea';
import {Codeblock} from '@cmds/codeblock';
import {Typeahead} from '@cmds/typeahead';
import {designedExamples} from './DesignedExamples';
import {fullHeightExamples} from './FullHeightExamples';
import {focusLockExamples} from './FocusLockExamples';
import {cmdsModalExamples} from './CMDSModalExamples';
import {godModeExamples} from './GodModeExamples';
import {interactiveExamples} from './WithInteractiveElementExamples';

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
                                <Choice onChange={() => {}} name="what" label="Yes, remove these emails" id="remove" type="checkbox" />
                            </Spacing>
                        </Spacing>
                    }
                    footerSlot={
                        <Spacing vertical="base" horizontal="medium">
                            <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                                <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                                    <Spacing right="small">
                                        <Button
                                            id="fff"
                                            onClick={() => {
setDialogActive(false)
}}>Next</Button>
                                    </Spacing>
                                    <Button
                                        id="hokay"
                                        appearance="link-secondary" onClick={() => {
setDialogActive(false)
}}>Cancel</Button>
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

const RecipientsCalc = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <div>
            <Spacing top="large" below="large">
                <Button id="scroll-body-dialog-button" onClick={() => setDialogActive(true)} appearance="secondary">Open dialog to allow scrollable page</Button>
            </Spacing>
        {isDialogActive ?
        <Dialog
            autoFocusLock={false}
            ariaLabel="How are the total recipients calculated?"
            headingSlot={
                <h1 className="cmds-font-size--large cmds-font-weight--medium">
                    How are the total recipients calculated?
                </h1>
            }
            isDismissibleOutside={true}
            onClose={() => {
                console.log('on close fired');
                // onClose();
                setDialogActive(false);
            }}
            id="recipient-calculation-modal"
            width="800px"
            contentSlot={
                <div>
                    <div style={{height: '1000px'}}>
                        Gonna make a scrollbar
                    </div>

                    <Spacing bottom="small" left="medium" right="medium" top="medium">
                        <div className="c-recipient-calculation-total-wrapper">
                            <Spacing bottom="small" top="small">
                                <div className="c-recipient-calculation-total">
                                    <div>
                                        <p className="cmds-font-size--large">Total unique recipients</p>
                                    </div>
                                    <p className="cmds-font-size--large c-recipient-calculation-total-value">
                                       1000000
                                    </p>
                                </div>
                            </Spacing>
                        </div>
                    </Spacing>
                </div>
            }></Dialog> : null}</div>
    )
}

const ContentScrollableFalse = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="content-scrollable-false-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li><code>isContentScrollable={`{false}`}</code></li>
                        <li><code>hasCloseButton={`{false}`}</code></li>
                        <li><code>width="666px"</code></li>
                        <li>contains <code>headingSlot</code>, <code>contentSlot</code>, <code>footerSlot</code></li>
                    </ul>
                </Banner>
            </Spacing>
            <Button appearance="secondary" id="content-scrollable-false-dialog" onClick={() => setDialogActive(true)}>Open and interact with typeahead</Button>
            {isDialogActive && (
                <Dialog
                    id="content-scrollable-false-dialog"
                    hasCloseButton={false}
                    isContentScrollable={false}
                    ariaLabel="Remove email addresses"
                    headingSlot={
                        <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                            <div>
                                <h1 style={{fontSize: '18px'}}>Remove email addresses</h1>
                            </div>
                            <div style={{color: '#8e9aad'}}>
                                Step 1 of 2
                            </div>
                        </div>
                    }
                    contentSlot={
                        <Spacing inside="medium">
                            <Spacing between="base">
                                <p>You are about to remove <strong>50 email addresses</strong>.</p>
                                <p>First of all, are you out of your mind? 😰</p>
                                <p>These email addresses can now be imported or subscribed to any of your regular lists. We recommend that you do not remove bounced emails.</p>
                                <Typeahead
                                    label="Long"
                                    id="long"
                                    onChange={(selected) => {
                                        console.log('you selected', selected);
                                    }}
                                    options={[
                                        {value: '1', label: 'Across The Universe'},
                                        {value: '2', label: 'The Continuing Story of Bungalow Bill'},
                                        {value: '3', label: 'Sexy Sadie'},
                                        {value: '4', label: 'Please Please Me'},
                                        {value: '5', label: 'I Saw Her Standing There'},
                                        {value: '6', label: 'Yesterday'},
                                        {value: '7', label: 'You’ve Got To Hide Your Love Away'},
                                        {value: '8', label: 'Eleanor Rigby'},
                                        {value: '9', label: 'While My Guitar Gently Weeps'},
                                        {value: '10', label: 'I Am The Walrus'},
                                        {value: '11', label: 'Glass Onion'},
                                        {value: '12', label: 'Yellow Submarine'},
                                        {value: '13', label: 'Dig A Pony'},
                                        {value: '14', label: 'Drive My Car'},
                                        {value: '15', label: 'Something'},
                                        {value: '16', label: 'When I’m Sixty-Four'},
                                        {value: '17', label: 'Lucy In The Sky With Diamonds'},
                                        {value: '18', label: 'Her Majesty'},
                                        {value: '19', label: 'Maxwell’s Silver Hammer'},
                                        {value: '20', label: 'Revolution'},
                                        {value: '21', label: 'Michelle'},
                                        {value: '22', label: 'In My Life'},
                                        {value: '23', label: 'Octopus’ Garden'},
                                        {value: '24', label: 'Norwegian Wood'},
                                        {value: '25', label: 'Ob-La-Di, Ob-La-Da'},
                                        {value: '26', label: 'Penny Lane'},
                                        {value: '27', label: 'Strawberry Fields Forever'},
                                        {value: '28', label: 'Let It Be'},
                                        {value: '29', label: 'The Long And Winding Road'},
                                        {value: '30', label: 'The Fool On The Hill'},
                                        {value: '31', label: 'Baby, You’re A Rich Man'},
                                        {value: '32', label: 'Ticket To Ride'},
                                        {value: '33', label: 'Fixing A Hole'},
                                        {value: '34', label: 'Help!'},
                                        {value: '35', label: 'Paperback Writer'},
                                        {value: '36', label: 'A Hard Day’s Night'},
                                        {value: '37', label: 'Twist and Shout'},
                                        {value: '38', label: 'Do You Want To Know A Secret'},
                                        {value: '39', label: 'Baby It’s You'},
                                    ]}
                                    placeholder="Select your favourite Beatles song"
                                />
                                <Choice label="Yes, remove these emails" id="remove" type="checkbox" />
                            </Spacing>
                        </Spacing>
                    }
                    footerSlot={
                        <React.Fragment>
                            <Spacing vertical="base" horizontal="medium">
                                <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                                    <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                                        <Spacing right="small">
                                            <Button onClick={() => {setDialogActive(false)}}>Next</Button>
                                        </Spacing>
                                        <Button appearance="link-secondary" onClick={() => {setDialogActive(false)}}>Cancel</Button>
                                    </div>
                                    <div>
                                        <a className="cmds-link--secondary" href="https://cmds.campmon.com/" target="_blank">Learn more</a>
                                    </div>
                                </div>
                            </Spacing>
                        </React.Fragment>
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
        component: DismissibleOutside,
    },
    {
        name: 'With dividers',
        category: 'footerSlot',
        component: FooterSlot,
    },
    {
        name: 'Default',
        category: 'Custom contentSlot',
        component: CustomScroll,
    },
    {
        name: 'Default',
        category: 'Page scrollable',
        component: ScrollBodyContent,
    },
    {
        name: 'Default',
        category: 'Scrollbars',
        component: RecipientsCalc,
    },
    {
        name: 'isContentScrollable false',
        category: 'Scrollbars',
        component: ContentScrollableFalse,
    },
];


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
    ...designedExamples,
    ...fullHeightExamples,
    ...focusLockExamples,
    ...variants,
    ...cmdsModalExamples,
    ...godModeExamples,
    ...interactiveExamples,
]

export {examples};
