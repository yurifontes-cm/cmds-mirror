import React, {useState} from 'react';
import {Dialog} from '../src';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Banner} from '@cmds/banner';
import {Steps} from '@cmds/steps';
import {Tabs, Tab} from '@cmds/tabs';
import {Divider} from '@cmds/divider';
import {Choice} from '@cmds/choice';

const AllSlots = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="dqd-dialog-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li><code>hasCloseButton={`{false}`}</code></li>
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
                    hasCloseButton={false}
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
                                <Choice label="Yes, remove these emails" id="remove" type="checkbox" />
                            </Spacing>
                        </Spacing>
                    }
                    footerSlot={
                        <React.Fragment>
                            <Divider />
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

const godModeExamples = [
    {
        name: 'All the things',
        category: 'God mode',
        component: AllSlots
    },
];

export {godModeExamples};