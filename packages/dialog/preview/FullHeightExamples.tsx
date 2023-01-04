import React, {useState} from 'react';
import {Dialog} from '../src';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Button} from '@cmds/button';
import {Steps} from '@cmds/steps';
import {Tabs, Tab} from '@cmds/tabs';

const FullScreenHeight = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="full-screen-dialog-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li>
                            <code>width="1200px"</code>
                        </li>
                        <li>
                            <code>hasDividers={`{true}`}</code>
                        </li>
                        <li>
                            <code>isFullScreenHeight={`{true}`}</code>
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
                            The height of the dialog is as tall as the viewport height, with 16px spacing applied on top
                            and bottom.
                        </li>
                        <li>
                            The height will remain the same (based on the total viewport height) even if content does
                            not fill the space.
                        </li>
                        <li>
                            If the viewport height is smaller than the contents of the dialog, the contents of{' '}
                            <code>contentSlot</code> becomes scrollable.
                        </li>
                    </ul>
                </Banner>
            </Spacing>
            <Button id="full-screen-dialog-button" onClick={() => setDialogActive(true)}>
                🍵 Open dialog
            </Button>
            {isDialogActive && (
                <Dialog
                    id="full-screen-dialog"
                    ariaLabel="Set up domain authentication"
                    hasDividers={true}
                    isFullScreenHeight={true}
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

const FullScreenHeightNoDivider = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner id="full-screen-dialog-no-divider-banner">
                    <p>Configuration:</p>
                    <ul className="c-list">
                        <li>
                            <code>width="1200px"</code>
                        </li>
                        <li>
                            <code>isFullScreenHeight={`{true}`}</code>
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
                            The height of the dialog is as tall as the viewport height, with 16px spacing applied on top
                            and bottom.
                        </li>
                        <li>
                            The height will remain the same (based on the total viewport height) even if content does
                            not fill the space.
                        </li>
                        <li>
                            If the viewport height is smaller than the contents of the dialog, the entire dialog
                            contents become scrollable.
                        </li>
                    </ul>
                </Banner>
            </Spacing>
            <Button id="full-screen-dialog-no-divider-button" onClick={() => setDialogActive(true)}>
                🙅🏻‍♀️ Open dialog with no dividers
            </Button>
            {isDialogActive && (
                <Dialog
                    id="full-screen-dialog-no-divider"
                    ariaLabel="Set up domain authentication"
                    isFullScreenHeight={true}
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
const fullHeightExamples = [
    {
        name: 'Default',
        category: 'Full screen height',
        component: FullScreenHeight,
    },
    {
        name: 'No dividers',
        category: 'Full screen height',
        component: FullScreenHeightNoDivider,
    },
];

export {fullHeightExamples};
