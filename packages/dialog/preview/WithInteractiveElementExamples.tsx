import React, {useState} from 'react';
import {Dialog} from '../src';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Banner} from '@cmds/banner';
import {Steps} from '@cmds/steps';
import {Tabs, Tab} from '@cmds/tabs';
import {Choice} from '@cmds/choice';
import {Input} from '@cmds/input';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {InlineDialog} from '@cmds/inline-dialog';


const ModalWithEscapeKeyComponents = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    const [isOverflowActive, setOverflowActive] = useState(false);

    const [searchTerm, setSearchTerm] = useState('');

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="dqd-dialog-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li><code>hasCloseButton={`{true}`}</code></li>
                        <li><code>hasDividers={`{true}`}</code></li>
                        <li><code>width="666px"</code></li>
                        <li>contains <code>headingSlot</code>, <code>contentSlot</code>, <code>footerSlot</code></li>
                    </ul>
                </Banner>
            </Spacing>
            <Button appearance="secondary" id="god-mode-dialog" onClick={() => setDialogActive(true)}>click me 🔥 doomguy 😡</Button>
            {isDialogActive && (
                <Dialog
                    id="dqd"
                    hasDividers={true}
                    hasCloseButton={true}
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
                                <Choice onChange={() => {}} name="rudepartae" label="Yes, remove these emails" id="remove" type="checkbox" />

                                <Input
                                    label="search"
                                    onKeyDown={(event) => {
                                        if (event.key === 'Escape') {
                                            setSearchTerm('');
                                        }
                                    }}
                                    value={searchTerm}
                                    connectRight={<button
                                        onClick={() => {
                                            console.log('clearing');
                                        setSearchTerm('');
                                    }} type="button" id="close">x</button>}
                                    id="search" onChange={(event) => {
                                    setSearchTerm(event.currentTarget.value);
                                }} />

                                <div style={{display: 'flex'}}>
                                    <div style={{marginLeft: 'auto'}}>

                                     <OverflowMenu
                                         id="wat"
                                         position="top-left">
                                            <OverflowMenuItem
                                                id="example-item-1"
                                                onClick={() => console.log('Duplicate')}>
                                                Duplicate
                                            </OverflowMenuItem>
                                            <OverflowMenuItem
                                                id="example-item-2"
                                                onClick={() => console.log('Run a design and spam test')}>
                                                Run a design and spam test
                                            </OverflowMenuItem>
                                            <OverflowMenuItem
                                                id="example-item-3"
                                                isDestructiveAction={true}
                                                onClick={() => console.log('Delete!')}>
                                                Delete
                                            </OverflowMenuItem>
                                        </OverflowMenu>
                                        </div>

                                </div>

                                 <div style={{display: 'flex'}}>
                                    <div style={{marginLeft: 'auto'}}>
                                         <InlineDialog
                                             triggerButtonSlot={
                                            <Button
                                                id="search-filter"
                                                appearance="secondary"
                                                onClick={() => {
                                                console.log('button clicked')
                                                }}>
                                                All types
                                            </Button>
                                            }
                                             contentSlot={
                                                <Spacing inside="base">
                                                    <Choice
                                                        id="lists"
                                                        name="recipient-type"
                                                        onChange={() => {}} // your own function
                                                        type="checkbox"
                                                        label="Lists"
                                                    />
                                                    <Choice
                                                        id="segments"
                                                        name="recipient-type"
                                                        onChange={() => {}} // your own function
                                                        type="checkbox"
                                                        label="Segments"
                                                    />
                                                    <Choice
                                                        id="engagement-segments"
                                                        name="recipient-type"
                                                        onChange={() => {}} // your own function
                                                        type="checkbox"
                                                        label="Engagement segments"
                                                    />
                                            </Spacing>
                                            }
                                             id="dialog-examplepreview"
                                        />
                                    </div>
                                </div>


                            </Spacing>
                        </Spacing>
                    }
                    footerSlot={
                        <React.Fragment>
                            <Spacing vertical="base" horizontal="medium">
                                <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                                    <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                                        <Spacing right="small">
                                            <Button
                                                id="next" onClick={() => {
setDialogActive(false)
}}>Next</Button>
                                        </Spacing>
                                        <Button
                                            id="cancel" appearance="link-secondary" onClick={() => {
setDialogActive(false)
}}>Cancel</Button>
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

const interactiveExamples = [
    {
        name: 'The pain',
        category: 'Escapable elements',
        component: ModalWithEscapeKeyComponents,
    },
];

export {interactiveExamples};