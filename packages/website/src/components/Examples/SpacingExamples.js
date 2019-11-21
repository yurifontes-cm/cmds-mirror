import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Button} from '@cmds/button';
import {Input} from '@cmds/input';
import {Feedback} from '~components/Feedback';
import {Tabs, Tab} from '@cmds/tabs';
import {CodeBlock} from '~components/CodeBlock';

const SpacingExamples = () => (
    <div className="c-content">
        <Spacing outsideSize="xx-large">
            <Spacing childrenSize="base">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                    <div className="cmds-grid__item">
                        <h1 className="doc-h1">Spacing</h1>
                    </div>
                    <div className="cmds-grid__item cmds-grid--split">
                        <Feedback componentName="Spacing" />
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
                    <div className="cmds-grid__item">
                        <span className="c-component-version">v2.2.0</span>
                    </div>
                    <div className="cmds-grid__item">
                        <span className="c-component-status c-component-status--stable">Stable</span>
                    </div>
                </div>
                <Banner
                    appearance="info"
                    heading="This documentation is for the Spacing component"
                >
                    View legacy <Button
                        appearance="link"
                        href="/#/spacing-legacy"
                    >class-based spacing</Button> documentation
                </Banner>
                <p className="doc-shortdesc">
                    Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside
                    spacing to its children.
                </p>
            </Spacing>
        </Spacing>
        <Tabs label="Spacing documentation">
            <Tab id="current" title="Current version">
                <Spacing insideVerticalSize="medium">
                    <Spacing childrenSize="base">
                        <h2 className="cmds-heading-headline--large">
                            <span role="img" aria-label="Sparkles icon" aria-hidden="false">✨</span>  Current version 2.2.0
                        </h2>
                        <div className="doc-description">
                            <p>
                                Spacing comes with nine properties:
                            </p>
                            <ul>
                                <li><code>insideVerticalSize</code></li>
                                <li><code>insideHorizontalSize</code></li>
                                <li><code>insideSize</code></li>
                                <li><code>outsideSize</code></li>
                                <li><code>childrenSize</code></li>
                                <li><code>topSize</code></li>
                                <li><code>rightSize</code></li>
                                <li><code>bottomSize</code></li>
                                <li><code>leftSize</code></li>
                            </ul>
                            <p>In the case of conflicting properties, the most specific property always wins. E.g <code>topSize</code> beats <code>insideVerticalSize</code> which beats <code>insideSize</code>.</p>
                            <p>Each of the properties comes with the following values for size:</p>
                            <ul>
                                <li><code>tiny</code> (8px)</li>
                                <li><code>small</code> (16px)</li>
                                <li><code>base</code> (24px)</li>
                                <li><code>medium</code> (32px)</li>
                                <li><code>large</code> (48px)</li>
                                <li><code>x-large</code> (64px)</li>
                                <li><code>xx-large</code> (96px)</li>
                                <li><code>none</code></li>
                            </ul>
                        </div>
                        <div className="doc-description">
                            <h2 className="doc-h2">Inside spacing</h2>
                            <h3 className="doc-h3">Usage</h3>
                            <p>Applies spacing inside content. Use <code>insideSize</code> to apply spacing and the desired <code>size</code> value. The examples below show it being applied to padding to all sides.</p>
                            <Spacing outsideSize="large">
                                <CodeBlock>
                                    {`<Spacing insideSize={size}>
    <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
</Spacing>`}
                                </CodeBlock>
                            </Spacing>
                        </div>
                        <div className="doc-description">
                            <h3 className="doc-h3">Examples</h3>
                            <Spacing outsideSize="large">
                                <p>These examples apply spacing to the paragraph of text.</p>
                            </Spacing>
                            <div className="cmds-spacing--children-base">
                                <div className="doc-c-bg-grey-box">
                                    <Spacing insideSize="tiny">
                                        <div className="doc-c-bg-white">
                                            <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>tiny</p>
                                <div className="doc-c-bg-grey-box">
                                    <Spacing insideSize="small">
                                        <div className="doc-c-bg-white">
                                            <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>small</p>
                                <div className="doc-c-bg-grey-box">
                                    <Spacing insideSize="base">
                                        <div className="doc-c-bg-white">
                                            <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>base</p>
                                <div className="doc-c-bg-grey-box">
                                    <Spacing insideSize="medium">
                                        <div className="doc-c-bg-white">
                                            <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>medium</p>
                                <div className="doc-c-bg-grey-box">
                                    <Spacing insideSize="medium">
                                        <div className="doc-c-bg-white">
                                            <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>large</p>
                                <div className="x-large doc-c-bg-grey-box">
                                    <Spacing insideSize="x-large">
                                        <div className="doc-c-bg-white">
                                            <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>x-large</p>
                                <div className="x-large doc-c-bg-grey-box">
                                    <Spacing insideSize="xx-large">
                                        <div className="doc-c-bg-white">
                                            <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>xx-large</p>
                            </div>
                        </div>
                        <div className="doc-description">
                            <h2 className="doc-h2">Inside horizontal spacing</h2>
                            <h3 className="doc-h3">Usage</h3>
                            <p>Applies inside spacing horizontally only. Use <code>insideHorizontalSize</code> and the desired <code>size</code> value. The examples below show it being applied to the sides of the form.</p>
                            <Spacing outsideSize="large">
                                <CodeBlock>
                                    {`<Spacing insideHorizontalSize={size}>
    <h2 className="cmds-heading-sub-title">Reimbursement</h2>
    <p>Use the form below to calculate how much you will be reimbursed.</p>
    <Input id="input-connectright" label="Amount spent"
        connectRight={<Button>Calculate</Button>}
    />
</Spacing>`}
                                </CodeBlock>
                            </Spacing>
                        </div>
                        <div className="doc-c-example">
                            <h3 className="doc-h3">Examples</h3>
                            <div className="cmds-spacing--children-base">
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing insideHorizontalSize="tiny">
                                        <div className="doc-c-bg-white">
                                            <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                            <p>Use the form below to calculate how much you will be reimbursed.</p>
                                            <Input id="input-connectright" label="Amount spent"
                                                connectRight={<Button>Calculate</Button>}
                                            />
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>tiny</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing insideHorizontalSize="small">
                                        <div className="doc-c-bg-white">
                                            <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                            <p>Use the form below to calculate how much you will be reimbursed.</p>
                                            <Input id="input-connectright" label="Amount spent"
                                                connectRight={<Button>Calculate</Button>}
                                            />
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>small</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing insideHorizontalSize="base">
                                        <div className="doc-c-bg-white">
                                            <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                            <p>Use the form below to calculate how much you will be reimbursed.</p>
                                            <Input id="input-connectright" label="Amount spent"
                                                connectRight={<Button>Calculate</Button>}
                                            />
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>base</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing insideHorizontalSize="medium">
                                        <div className="doc-c-bg-white">
                                            <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                            <p>Use the form below to calculate how much you will be reimbursed.</p>
                                            <Input id="input-connectright" label="Amount spent"
                                                connectRight={<Button>Calculate</Button>}
                                            />
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>medium</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing insideHorizontalSize="large">
                                        <div className="doc-c-bg-white">
                                            <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                            <p>Use the form below to calculate how much you will be reimbursed.</p>
                                            <Input id="input-connectright" label="Amount spent"
                                                connectRight={<Button>Calculate</Button>}
                                            />
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>large</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing insideHorizontalSize="x-large">
                                        <div className="doc-c-bg-white">
                                            <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                            <p>Use the form below to calculate how much you will be reimbursed.</p>
                                            <Input id="input-connectright" label="Amount spent"
                                                connectRight={<Button>Calculate</Button>}
                                            />
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>extra large</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing insideHorizontalSize="xx-large">
                                        <div className="doc-c-bg-white">
                                            <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                            <p>Use the form below to calculate how much you will be reimbursed.</p>
                                            <Input id="input-connectright" label="Amount spent"
                                                connectRight={<Button>Calculate</Button>}
                                            />
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>extra extra large</p>
                            </div>
                        </div>
                        <div className="doc-description">
                            <h2 className="doc-h2">Inside vertical spacing</h2>
                            <h3 className="doc-h3">Usage</h3>
                            <p>Applies inside spacing vertically only. Use <code>insideVerticalSize</code> and the desired <code>size</code> value. The examples below show it being applied above and below the Input.</p>
                            <Spacing outsideSize="large">
                                <CodeBlock>
                                    {`<Spacing insideVerticalSize={size}>
    <Input
        id="input-placeholder"
        label="Last name"
        placeholder="Smith"
    />
</Spacing>`}
                                </CodeBlock>
                            </Spacing>
                        </div>
                        <div className="doc-c-example">
                            <h3 className="doc-h3">Examples</h3>
                            <div className="cmds-spacing--children-base">
                                <Spacing childrenSize="base">
                                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                        <Spacing insideVerticalSize="tiny">
                                            <Input
                                                id="input-placeholder"
                                                label="Last name"
                                                placeholder="Smith"
                                            />
                                        </Spacing>
                                    </div>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>tiny</p>
                                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                        <Spacing insideVerticalSize="small">
                                            <Input
                                                id="input-placeholder"
                                                label="Last name"
                                                placeholder="Smith"
                                            />
                                        </Spacing>
                                    </div>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>small</p>
                                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                        <Spacing insideVerticalSize="base">
                                            <Input
                                                id="input-placeholder"
                                                label="Last name"
                                                placeholder="Smith"
                                            />
                                        </Spacing>
                                    </div>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>base</p>
                                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                        <Spacing insideVerticalSize="medium">
                                            <Input
                                                id="input-placeholder"
                                                label="Last name"
                                                placeholder="Smith"
                                            />
                                        </Spacing>
                                    </div>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>medium</p>
                                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                        <Spacing insideVerticalSize="large">
                                            <Input
                                                id="input-placeholder"
                                                label="Last name"
                                                placeholder="Smith"
                                            />
                                        </Spacing>
                                    </div>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>large</p>
                                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                        <Spacing insideVerticalSize="x-large">
                                            <Input
                                                id="input-placeholder"
                                                label="Last name"
                                                placeholder="Smith"
                                            />
                                        </Spacing>
                                    </div>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>extra large</p>
                                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                        <Spacing insideVerticalSize="xx-large">
                                            <Input
                                                id="input-placeholder"
                                                label="Last name"
                                                placeholder="Smith"
                                            />
                                        </Spacing>
                                    </div>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>extra extra large</p>
                                </Spacing>
                            </div>
                        </div>
                        <div className="doc-description">
                            <h2 className="doc-h2">Outside spacing</h2>
                            <h3 className="doc-h3">Usage</h3>
                            <p>Use <code>outsideSize</code> and the desired <code>size</code> value. Outside spacing applies to the bottom of the
                            content, and is often used to adjust spacing below a single component and the first component of the next section of content. The examples below show it being applied under a Banner, before a page title.</p>
                            <Spacing outsideSize="large">
                                <CodeBlock>
                                    {`<Spacing outsideSize={size}>
    <Banner appearance="success"
        heading="Your card has been saved"
    />
</Spacing>
<h2 className="cmds-heading-sub-title">Update card details</h2>
<p>Update your card details below...</p>`}
                                </CodeBlock>
                            </Spacing>
                        </div>
                        <div className="doc-c-example">
                            <div className="doc-description">
                                <h3 className="doc-h3">Examples</h3>
                            </div>
                            <Spacing childrenSize="base">
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing outsideSize="tiny">
                                        <Banner appearance="success"
                                            heading="Your card has been saved"
                                        />
                                    </Spacing>
                                    <h2 className="cmds-heading-sub-title">Update card details</h2>
                                    <p>Update your card details below...</p>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>tiny</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing outsideSize="small">
                                        <Banner appearance="success"
                                            heading="Your card has been saved"
                                        />
                                    </Spacing>
                                    <h2 className="cmds-heading-sub-title">Update card details</h2>
                                    <p>Update your card details below...</p>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>small</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing outsideSize="base">
                                        <Banner appearance="success"
                                            heading="Your card has been saved"
                                        />
                                    </Spacing>
                                    <h2 className="cmds-heading-sub-title">Update card details</h2>
                                    <p>Update your card details below...</p>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>base</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing outsideSize="medium">
                                        <Banner appearance="success"
                                            heading="Your card has been saved"
                                        />
                                    </Spacing>
                                    <h2 className="cmds-heading-sub-title">Update card details</h2>
                                    <p>Update your card details below...</p>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>medium</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing outsideSize="large">
                                        <Banner appearance="success"
                                            heading="Your card has been saved"
                                        />
                                    </Spacing>
                                    <h2 className="cmds-heading-sub-title">Update card details</h2>
                                    <p>Update your card details below...</p>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>large</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing outsideSize="x-large">
                                        <Banner appearance="success"
                                            heading="Your card has been saved"
                                        />
                                    </Spacing>
                                    <h2 className="cmds-heading-sub-title">Update card details</h2>
                                    <p>Update your card details below...</p>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>extra large</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing outsideSize="xx-large">
                                        <Banner appearance="success"
                                            heading="Your card has been saved"
                                        />
                                    </Spacing>
                                    <h2 className="cmds-heading-sub-title">Update card details</h2>
                                    <p>Update your card details below...</p>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>extra extra large</p>
                            </Spacing>
                        </div>
                        <div className="doc-description">
                            <h2 className="doc-h2">Children spacing</h2>
                            <h3 className="doc-h3">Usage</h3>
                            <p>Use <code>childrenSize</code> and the desired <code>size</code> value. Applies outside spacing to child elements.</p>
                            <Spacing outsideSize="large">
                                <CodeBlock>
                                    {`<Spacing childrenSize={size}>
    <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
    <p>Paragraph of text: Children spacing applies outside spacing to child elements, so the elements become visually spaced out.</p>
    <Banner
        appearance="info"
        heading="Your card has been saved"
    >
        <p>Make sure you purchase a ticket for the lottery.</p>
    </Banner>
    <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
    <p>Do you want to click the button below?</p>
    <Button>Approve</Button>
</Spacing>`}
                                </CodeBlock>
                            </Spacing>
                        </div>
                        <div className="doc-c-example">
                            <h3 className="doc-h3">Examples</h3>
                            <Spacing childrenSize="base">
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing childrenSize="tiny">
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Paragraph of text: Children spacing applies outside spacing to child elements, so the elements become visually spaced out.</p>
                                        <Banner
                                            appearance="info"
                                            heading="Your card has been saved"
                                        >
                                            <p>Make sure you purchase a ticket for the lottery.</p>
                                        </Banner>
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Do you want to click the button below?</p>
                                        <Button>Approve</Button>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>tiny</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing childrenSize="small">
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Paragraph of text: Children spacing applies outside spacing to child elements, so the elements become visually spaced out.</p>
                                        <Banner
                                            appearance="info"
                                            heading="Your card has been saved"
                                        >
                                            <p>Make sure you purchase a ticket for the lottery.</p>
                                        </Banner>
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Do you want to click the button below?</p>
                                        <Button>Approve</Button>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>small</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing childrenSize="base">
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Paragraph of text: Children spacing applies outside spacing to child elements, so the elements become visually spaced out.</p>
                                        <Banner
                                            appearance="info"
                                            heading="Your card has been saved"
                                        >
                                            <p>Make sure you purchase a ticket for the lottery.</p>
                                        </Banner>
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Do you want to click the button below?</p>
                                        <Button>Approve</Button>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>base</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing childrenSize="medium">
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Paragraph of text: Children spacing applies outside spacing to child elements, so the elements become visually spaced out.</p>
                                        <Banner
                                            appearance="info"
                                            heading="Your card has been saved"
                                        >
                                            <p>Make sure you purchase a ticket for the lottery.</p>
                                        </Banner>
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Do you want to click the button below?</p>
                                        <Button>Approve</Button>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>medium</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing childrenSize="large">
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Paragraph of text: Children spacing applies outside spacing to child elements, so the elements become visually spaced out.</p>
                                        <Banner
                                            appearance="info"
                                            heading="Your card has been saved"
                                        >
                                            <p>Make sure you purchase a ticket for the lottery.</p>
                                        </Banner>
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Do you want to click the button below?</p>
                                        <Button>Approve</Button>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>large</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing childrenSize="x-large">
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Paragraph of text: Children spacing applies outside spacing to child elements, so the elements become visually spaced out.</p>
                                        <Banner
                                            appearance="info"
                                            heading="Your card has been saved"
                                        >
                                            <p>Make sure you purchase a ticket for the lottery.</p>
                                        </Banner>
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Do you want to click the button below?</p>
                                        <Button>Approve</Button>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>extra large</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing childrenSize="xx-large">
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Paragraph of text: Children spacing applies outside spacing to child elements, so the elements become visually spaced out.</p>
                                        <Banner
                                            appearance="info"
                                            heading="Your card has been saved"
                                        >
                                            <p>Make sure you purchase a ticket for the lottery.</p>
                                        </Banner>
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Do you want to click the button below?</p>
                                        <Button>Approve</Button>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>extra extra large</p>
                            </Spacing>
                        </div>
                    </Spacing>
                </Spacing>
            </Tab>
            <Tab id="pre-v2" title="Versions older than 2.2.0">
                <div className="doc-description">
                    <Spacing insideVerticalSize="medium">
                        <Spacing childrenSize="base">
                            <h2 className="cmds-heading-headline--large">
                                <span role="img" aria-label="Old clock icon" aria-hidden="false">🕰</span> Versions older than 2.2.0
                            </h2>
                            <p>
                                Spacing comes with two properties, <code>size</code> and <code>type</code>.
                            </p>
                            <h3 className="doc-h3">Size values</h3>
                            <ul>
                                <li><code>tiny</code> (8px)</li>
                                <li><code>small</code> (16px)</li>
                                <li><code>base</code> (24px)</li>
                                <li><code>medium</code> (32px)</li>
                                <li><code>large</code> (48px)</li>
                                <li><code>x-large</code> (64px)</li>
                                <li><code>xx-large</code> (96px)</li>
                            </ul>
                            <h3 className="doc-h3">Type values</h3>
                            <ul>
                                <li><code>inside</code></li>
                                <li><code>inside-horizontal</code></li>
                                <li><code>inside-vertical</code></li>
                                <li><code>outside</code></li>
                                <li><code>children</code></li>
                            </ul>
                            <p>If no size or type is specified, <code>size="base"</code> and <code>type="inside"</code> will be applied.</p>
                        </Spacing>

                        <div className="doc-c-example">
                            <h3 className="doc-h3">Default example</h3>
                            <div className="doc-c-bg-grey-box">
                                <Spacing insideVerticalSize="base" insideHorizontalSize="base">
                                    Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.
                                </Spacing>
                            </div>
                        </div>
                        <div className="doc-description">
                            <h2 className="doc-h2">Inside spacing</h2>
                            <h3 className="doc-h3">Usage</h3>
                            <p>Applies spacing inside content. Use <code>type="inside"</code> and the desired <code>size</code> value.</p>
                            <Spacing outsideSize="large">
                                <CodeBlock>
                    {`<Spacing size={size} type="inside">
<p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
</Spacing>`}
                                </CodeBlock>
                            </Spacing>
                        </div>
                        <div className="doc-c-example">
                            <h3 className="doc-h3">Examples</h3>
                            <Spacing outsideSize="large">
                                <p>These examples apply spacing to the paragraph of text.</p>
                            </Spacing>
                            <div className="cmds-spacing--children-base">
                                <div className="doc-c-bg-grey-box">
                                    <Spacing insideVerticalSize="tiny" insideHorizontalSize="tiny">
                                        <div className="doc-c-bg-white">
                                            <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside off that content. It can also be used to apply outside spacing to its children.</p>
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>tiny</p>
                                <div className="doc-c-bg-grey-box">
                                    <Spacing insideVerticalSize="small" insideHorizontalSize="small">
                                        <div className="doc-c-bg-white">
                                            <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>small</p>
                                <div className="doc-c-bg-grey-box">
                                    <Spacing insideVerticalSize="base" insideHorizontalSize="base">
                                        <div className="doc-c-bg-white">
                                            <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>base</p>
                                <div className="doc-c-bg-grey-box">
                                    <Spacing insideVerticalSize="medium" insideHorizontalSize="medium">
                                        <div className="doc-c-bg-white">
                                            <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>medium</p>
                                <div className="doc-c-bg-grey-box">
                                    <Spacing insideVerticalSize="large" insideHorizontalSize="large">
                                        <div className="doc-c-bg-white">
                                            <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>large</p>
                                <div className="x-large doc-c-bg-grey-box">
                                    <Spacing insideVerticalSize="x-large" insideHorizontalSize="x-large">
                                        <div className="doc-c-bg-white">
                                            <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>x-large</p>
                                <div className="x-large doc-c-bg-grey-box">
                                    <Spacing insideVerticalSize="xx-large" insideHorizontalSize="xx-large">
                                        <div className="doc-c-bg-white">
                                            <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>xx-large</p>
                            </div>
                        </div>
                        <div className="doc-description">
                            <h2 className="doc-h2">Inside horizontal spacing</h2>
                            <h3 className="doc-h3">Usage</h3>
                            <p>Applies inside spacing horizontally only. Use <code>type="inside-horizontal"</code> and the desired <code>size</code> value. The examples below show it being applied to the sides of the form.</p>
                            <Spacing outsideSize="large">
                                <CodeBlock>
                    {`<Spacing size={size} type="inside-horizontal">
<h2 className="cmds-heading-sub-title">Reimbursement</h2>
<p>Use the form below to calculate how much you will be reimbursed.</p>
<Input id="input-connectright" label="Amount spent"
    connectRight={<Button>Calculate</Button>}
/>
</Spacing>`}
                                </CodeBlock>
                            </Spacing>
                        </div>
                        <div className="doc-c-example">
                            <h3 className="doc-h3">Examples</h3>
                            <div className="cmds-spacing--children-base">
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing insideHorizontalSize="tiny">
                                        <div className="doc-c-bg-white">
                                            <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                            <p>Use the form below to calculate how much you will be reimbursed.</p>
                                            <Input id="input-connectright" label="Amount spent"
                                                connectRight={<Button>Calculate</Button>}
                                            />
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>tiny</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing insideHorizontalSize="small">
                                        <div className="doc-c-bg-white">
                                            <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                            <p>Use the form below to calculate how much you will be reimbursed.</p>
                                            <Input id="input-connectright" label="Amount spent"
                                                connectRight={<Button>Calculate</Button>}
                                            />
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>small</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing insideHorizontalSize="base">
                                        <div className="doc-c-bg-white">
                                            <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                            <p>Use the form below to calculate how much you will be reimbursed.</p>
                                            <Input id="input-connectright" label="Amount spent"
                                                connectRight={<Button>Calculate</Button>}
                                            />
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>base</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing insideHorizontalSize="medium">
                                        <div className="doc-c-bg-white">
                                            <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                            <p>Use the form below to calculate how much you will be reimbursed.</p>
                                            <Input id="input-connectright" label="Amount spent"
                                                connectRight={<Button>Calculate</Button>}
                                            />
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>medium</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing insideHorizontalSize="large">
                                        <div className="doc-c-bg-white">
                                            <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                            <p>Use the form below to calculate how much you will be reimbursed.</p>
                                            <Input id="input-connectright" label="Amount spent"
                                                connectRight={<Button>Calculate</Button>}
                                            />
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>large</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing insideHorizontalSize="x-large">
                                        <div className="doc-c-bg-white">
                                            <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                            <p>Use the form below to calculate how much you will be reimbursed.</p>
                                            <Input id="input-connectright" label="Amount spent"
                                                connectRight={<Button>Calculate</Button>}
                                            />
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>extra large</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing insideHorizontalSize="xx-large">
                                        <div className="doc-c-bg-white">
                                            <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                            <p>Use the form below to calculate how much you will be reimbursed.</p>
                                            <Input id="input-connectright" label="Amount spent"
                                                connectRight={<Button>Calculate</Button>}
                                            />
                                        </div>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>extra extra large</p>
                            </div>
                        </div>
                        <div className="doc-description">
                            <h2 className="doc-h2">Inside vertical spacing</h2>
                            <h3 className="doc-h3">Usage</h3>
                            <p>Applies inside spacing vertically only. Use <code>type="inside-vertical"</code> and the desired <code>size</code> value. The examples below show it being applied above and below the Input.</p>
                            <Spacing outsideSize="large">
                                <CodeBlock>
                    {`<Spacing size={size} type="inside-vertical">
<Input
    id="input-placeholder"
    label="Last name"
    placeholder="Smith"
/>
</Spacing>`}
                                </CodeBlock>
                            </Spacing>
                        </div>
                        <div className="doc-c-example">
                            <h3 className="doc-h3">Examples</h3>
                            <div className="cmds-spacing--children-base">
                                <Spacing childrenSize="base">
                                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                        <Spacing insideVerticalSize="tiny">
                                            <Input
                                                id="input-placeholder"
                                                label="Last name"
                                                placeholder="Smith"
                                            />
                                        </Spacing>
                                    </div>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>tiny</p>
                                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                        <Spacing insideVerticalSize="small">
                                            <Input
                                                id="input-placeholder"
                                                label="Last name"
                                                placeholder="Smith"
                                            />
                                        </Spacing>
                                    </div>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>small</p>
                                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                        <Spacing insideVerticalSize="base">
                                            <Input
                                                id="input-placeholder"
                                                label="Last name"
                                                placeholder="Smith"
                                            />
                                        </Spacing>
                                    </div>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>base</p>
                                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                        <Spacing insideVerticalSize="medium">
                                            <Input
                                                id="input-placeholder"
                                                label="Last name"
                                                placeholder="Smith"
                                            />
                                        </Spacing>
                                    </div>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>medium</p>
                                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                        <Spacing insideVerticalSize="large">
                                            <Input
                                                id="input-placeholder"
                                                label="Last name"
                                                placeholder="Smith"
                                            />
                                        </Spacing>
                                    </div>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>large</p>
                                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                        <Spacing insideVerticalSize="x-large">
                                            <Input
                                                id="input-placeholder"
                                                label="Last name"
                                                placeholder="Smith"
                                            />
                                        </Spacing>
                                    </div>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>extra large</p>
                                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                        <Spacing insideVerticalSize="xx-large">
                                            <Input
                                                id="input-placeholder"
                                                label="Last name"
                                                placeholder="Smith"
                                            />
                                        </Spacing>
                                    </div>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>extra extra large</p>
                                </Spacing>
                            </div>
                        </div>
                        <div className="doc-description">
                            <h2 className="doc-h2">Outside spacing</h2>
                            <h3 className="doc-h3">Usage</h3>
                            <p>Use <code>type="outside"</code> and the desired <code>size</code> value. Outside spacing applies to the bottom of the
                            content, and is often used to adjust spacing below a single component and the first component of the next section of content. The examples below show it being applied under a Banner, before a page title.</p>
                            <Spacing outsideSize="large">
                                <CodeBlock>
                    {`<Spacing size={size} type="outside">
    <Banner appearance="success"
        heading="Your card has been saved"
    />
</Spacing>
<h2 className="cmds-heading-sub-title">Update card details</h2>
<p>Update your card details below...</p>`}
                                </CodeBlock>
                            </Spacing>
                        </div>
                        <div className="doc-c-example">
                            <div className="doc-description">
                                <h3 className="doc-h3">Examples</h3>
                            </div>
                            <Spacing childrenSize="base">
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing outsideSize="tiny">
                                        <Banner appearance="success"
                                            heading="Your card has been saved"
                                        />
                                    </Spacing>
                                    <h2 className="cmds-heading-sub-title">Update card details</h2>
                                    <p>Update your card details below...</p>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>tiny</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing outsideSize="small">
                                        <Banner appearance="success"
                                            heading="Your card has been saved"
                                        />
                                    </Spacing>
                                    <h2 className="cmds-heading-sub-title">Update card details</h2>
                                    <p>Update your card details below...</p>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>small</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing outsideSize="base">
                                        <Banner appearance="success"
                                            heading="Your card has been saved"
                                        />
                                    </Spacing>
                                    <h2 className="cmds-heading-sub-title">Update card details</h2>
                                    <p>Update your card details below...</p>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>base</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing outsideSize="medium">
                                        <Banner appearance="success"
                                            heading="Your card has been saved"
                                        />
                                    </Spacing>
                                    <h2 className="cmds-heading-sub-title">Update card details</h2>
                                    <p>Update your card details below...</p>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>medium</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing outsideSize="large">
                                        <Banner appearance="success"
                                            heading="Your card has been saved"
                                        />
                                    </Spacing>
                                    <h2 className="cmds-heading-sub-title">Update card details</h2>
                                    <p>Update your card details below...</p>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>large</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing outsideSize="x-large">
                                        <Banner appearance="success"
                                            heading="Your card has been saved"
                                        />
                                    </Spacing>
                                    <h2 className="cmds-heading-sub-title">Update card details</h2>
                                    <p>Update your card details below...</p>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>extra large</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing outsideSize="xx-large">
                                        <Banner appearance="success"
                                            heading="Your card has been saved"
                                        />
                                    </Spacing>
                                    <h2 className="cmds-heading-sub-title">Update card details</h2>
                                    <p>Update your card details below...</p>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>extra extra large</p>
                            </Spacing>
                        </div>
                        <div className="doc-description">
                            <h2 className="doc-h2">Children spacing</h2>
                            <h3 className="doc-h3">Usage</h3>
                            <p>Use <code>type="children"</code> and the desired <code>size</code> value. Applies outside spacing to child elements.</p>
                            <Spacing outsideSize="large">
                                <CodeBlock>
                    {`<Spacing size={size} type="children">
    <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
    <p>Paragraph of text: Children spacing applies outside spacing to child elements, so the elements become visually spaced out.</p>
    <Banner
        appearance="info"
        heading="Your card has been saved"
    >
        <p>Make sure you purchase a ticket for the lottery.</p>
    </Banner>
    <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
    <p>Do you want to click the button below?</p>
    <Button>Approve</Button>
</Spacing>`}
                                </CodeBlock>
                            </Spacing>
                        </div>
                        <div className="doc-c-example">
                            <h3 className="doc-h3">Examples</h3>
                            <Spacing childrenSize="base">
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing childrenSize="tiny">
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Paragraph of text: Children spacing applies outside spacing to child elements, so the elements become visually spaced out.</p>
                                        <Banner
                                            appearance="info"
                                            heading="Your card has been saved"
                                        >
                                            <p>Make sure you purchase a ticket for the lottery.</p>
                                        </Banner>
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Do you want to click the button below?</p>
                                        <Button>Approve</Button>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>tiny</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing childrenSize="small">
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Paragraph of text: Children spacing applies outside spacing to child elements, so the elements become visually spaced out.</p>
                                        <Banner
                                            appearance="info"
                                            heading="Your card has been saved"
                                        >
                                            <p>Make sure you purchase a ticket for the lottery.</p>
                                        </Banner>
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Do you want to click the button below?</p>
                                        <Button>Approve</Button>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>small</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing childrenSize="base">
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Paragraph of text: Children spacing applies outside spacing to child elements, so the elements become visually spaced out.</p>
                                        <Banner
                                            appearance="info"
                                            heading="Your card has been saved"
                                        >
                                            <p>Make sure you purchase a ticket for the lottery.</p>
                                        </Banner>
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Do you want to click the button below?</p>
                                        <Button>Approve</Button>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>base</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing childrenSize="medium">
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Paragraph of text: Children spacing applies outside spacing to child elements, so the elements become visually spaced out.</p>
                                        <Banner
                                            appearance="info"
                                            heading="Your card has been saved"
                                        >
                                            <p>Make sure you purchase a ticket for the lottery.</p>
                                        </Banner>
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Do you want to click the button below?</p>
                                        <Button>Approve</Button>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>medium</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing childrenSize="large">
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Paragraph of text: Children spacing applies outside spacing to child elements, so the elements become visually spaced out.</p>
                                        <Banner
                                            appearance="info"
                                            heading="Your card has been saved"
                                        >
                                            <p>Make sure you purchase a ticket for the lottery.</p>
                                        </Banner>
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Do you want to click the button below?</p>
                                        <Button>Approve</Button>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>large</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing childrenSize="x-large">
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Paragraph of text: Children spacing applies outside spacing to child elements, so the elements become visually spaced out.</p>
                                        <Banner
                                            appearance="info"
                                            heading="Your card has been saved"
                                        >
                                            <p>Make sure you purchase a ticket for the lottery.</p>
                                        </Banner>
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Do you want to click the button below?</p>
                                        <Button>Approve</Button>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>extra large</p>
                                <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                                    <Spacing childrenSize="xx-large">
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Paragraph of text: Children spacing applies outside spacing to child elements, so the elements become visually spaced out.</p>
                                        <Banner
                                            appearance="info"
                                            heading="Your card has been saved"
                                        >
                                            <p>Make sure you purchase a ticket for the lottery.</p>
                                        </Banner>
                                        <h2 className="cmds-heading-sub-title">Subtitle of page</h2>
                                        <p>Do you want to click the button below?</p>
                                        <Button>Approve</Button>
                                    </Spacing>
                                </div>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>extra extra large</p>
                            </Spacing>
                        </div>
                    </Spacing>
                </div>
            </Tab>
            <Tab id="install" title="Installation">
                <Spacing insideVerticalSize="medium">
                    <div className="doc-install">
                        <Spacing outsideSize="base">
                            <h2 className="cmds-heading-headline--large">
                                <span role="img" aria-label="Hammer and spanner icon" aria-hidden="false">🛠</span> Installation
                            </h2>
                        </Spacing>
                        <p>Install the component dependency:</p>
                        <CodeBlock>
                            {`yarn add @cmds/spacing`}
                        </CodeBlock>
                        <p>Include this component in your application</p>
                        <CodeBlock>
                            {`import {Spacing} from '@cmds/spacing';`}
                        </CodeBlock>
                        <p>Import CSS for the component:</p>
                        <CodeBlock>
                            {`@import '@cmds/spacing/dist/component.css';`}
                        </CodeBlock>
                    </div>
                </Spacing>
            </Tab>
        </Tabs>
    </div>
);

export {SpacingExamples};
