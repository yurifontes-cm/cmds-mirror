import React, {useState} from 'react';
import {Dialog} from '../src';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Banner} from '@cmds/banner';
import {Steps} from '@cmds/steps';
import {Tabs, Tab} from '@cmds/tabs';
import {Divider} from '@cmds/divider';

const DefaultModal = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="default-cmds-modal-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li><code>width="666px"</code></li>
                        <li>contains <code>contentSlot</code> and <code>footerSlot</code></li>
                    </ul>
                </Banner>
            </Spacing>
            <Button id="default-cmds-modal" onClick={() => setDialogActive(true)}>🌈 Open default</Button>
            {isDialogActive && (
                <Dialog
                    id="default-cmds-modal"
                    ariaLabel="Are you sure you want to skip"
                    contentSlot={
                        <Spacing inside="medium" horizontal="large">
                            <Spacing below="medium" top="small">
                                <h1 style={{fontSize: '28px', fontWeight: '500'}}>Are you sure you want to skip?</h1>
                            </Spacing>
                            <Spacing below="tiny">
                                <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
                            </Spacing>
                        </Spacing>
                    }
                    footerSlot={
                        <Spacing horizontal="large" bottom="large">
                            <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                                <Spacing right="small">
                                    <Button onClick={() => {setDialogActive(false)}}>Take me back</Button>
                                </Spacing>
                                <Button appearance="link-secondary" onClick={() => {setDialogActive(false)}}>Cancel</Button>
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

const Structured = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="structured-cmds-modal-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li><code>width="800px"</code></li>
                        <li><code>hasDividers={`{true}`}</code></li>
                        <li>contains <code>headingSlot</code>, <code>contentSlot</code> and <code>footerSlot</code></li>
                        <li><code>contentSlot</code> content is wrapped with a <code>div</code> of <code>height: calc(100vh - 400px)</code></li>
                    </ul>
                </Banner>
            </Spacing>
            <Button id="structured" onClick={() => setDialogActive(true)}>🖼 Structured</Button>
            {isDialogActive && (
                <Dialog
                    id="structured-cmds-modal"
                    ariaLabel="Structured modal"
                    hasDividers={true}
                    headingSlot={
                        <Spacing horizontal="small">
                            <h1 style={{fontSize: '28px', fontWeight: '500'}}>Set up domain authentication</h1>
                        </Spacing>
                    }
                    contentSlot={
                        <div style={{height: 'calc(100vh - 400px)'}}>
                            <Spacing inside="medium" horizontal="large">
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
                                                Donec ullamcorper nulla non metus auctor fringilla. Integer posuere erat a ante venenatis
                                                dapibus posuere velit aliquet.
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
                                        consectetur ac, vestibulum at eros. Nullam quis risus eget urna mollis ornare vel eu leo. Integer
                                        posuere erat a ante venenatis dapibus posuere velit aliquet.
                                    </p>
                                </Steps>
                            </Spacing>
                        </div>
                    }
                    width="800px"
                    footerSlot={
                        <React.Fragment>
                            <Divider />
                            <Spacing vertical="base" horizontal="large">
                                <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                                    <Spacing right="small">
                                        <Button onClick={() => {setDialogActive(false)}}>Next</Button>
                                    </Spacing>
                                    <Button appearance="link-secondary" onClick={() => {setDialogActive(false)}}>Cancel</Button>
                                </div>
                            </Spacing>
                        </React.Fragment>
                    }
                    onClose={() => setDialogActive(false)}
                />
            )}
        </React.Fragment>
    );
}

const cmdsModalExamples = [
    {
        name: 'Default',
        category: 'CMDS Modal recreation',
        component: DefaultModal
    },
    {
        name: 'Structured',
        category: 'CMDS Modal recreation',
        component: Structured
    },
];

export {cmdsModalExamples};