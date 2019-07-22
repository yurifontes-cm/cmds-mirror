import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Button} from '@cmds/button';
import {Input} from '@cmds/input';
import {Feedback} from '~components/Feedback';
import {CodeBlock} from '~components/CodeBlock';

const SpacingExamples = () => (
    <div className="c-content">
        <div className="c-content__header">
            <div className="doc-o-container">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                    <div className="cmds-grid__item">
                        <h1 className="doc-h1">Spacing</h1>
                    </div>
                    <div className="cmds-grid__item cmds-grid--split">
                        <Feedback componentName="Spacing" />
                    </div>
                </div>
                <Banner
                    appearance="info"
                    heading="This page reflects the new Spacing documentation"
                >
                    <p>
                        <Button
                            appearance="link"
                            href="/#/spacing-legacy"
                        >Visit legacy Spacing documentation</Button>
                    </p>
                </Banner>
                <div className="c-section--description">
                    <p>
                        Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside
                        spacing to its children.
                    </p>
                    <h2 className="cmds-heading-headline--large">Include this component on the page</h2>
                    <CodeBlock>
                        {`import {Spacing} from '@cmds/spacing';`}
                    </CodeBlock>
                    <p>
                        Spacing comes with two properties, <code>size</code> and <code>type</code>.
                    </p>
                    <h3 className="doc-h3">Size values</h3>
                    <ul>
                        <li><code>tiny</code></li>
                        <li><code>small</code></li>
                        <li><code>base</code></li>
                        <li><code>medium</code></li>
                        <li><code>large</code></li>
                        <li><code>x-large</code></li>
                        <li><code>xx-large</code></li>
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
                </div>
            </div>
        </div>

        <div className="c-details">
            <div className="doc-c-example">
                <div className="doc-o-container">
                    <h3 className="doc-h3">Default example</h3>
                </div>
                <div className="doc-c-bg-grey-box">
                    <Spacing>
                        Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.
                    </Spacing>
                </div>
            </div>
            <div className="doc-o-container c-section--description">
                <h2 className="doc-h2">Inside spacing</h2>
                <h3 className="doc-h3">Usage</h3>
                <p>Applies spacing inside content. Use <code>type="inside"</code> and the desired <code>size</code> value.</p>
                <Spacing size="large"
    type="outside">
                    <CodeBlock>
                        {`<Spacing size={size} type="inside">
    <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
</Spacing>`}
                    </CodeBlock>
                </Spacing>
            </div>
            <div className="doc-c-example">
                <div className="doc-o-container">
                    <h3 className="doc-h3">Examples</h3>
                    <Spacing type="outside" size="large">
                        <p>These examples apply spacing to the paragraph of text.</p>
                    </Spacing>
                </div>
                <div className="doc-o-container doc-o-container--wider cmds-spacing--children-base">
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="tiny">
                            <div className="doc-c-bg-white">
                                <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                            </div>
                        </Spacing>
                    </div>
                    <p class="doc-small-text" style={{textAlign: 'center'}}>tiny</p>
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="small">
                            <div className="doc-c-bg-white">
                                <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                            </div>
                        </Spacing>
                    </div>
                    <p class="doc-small-text" style={{textAlign: 'center'}}>small</p>
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="base">
                            <div className="doc-c-bg-white">
                                <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                            </div>
                        </Spacing>
                    </div>
                    <p class="doc-small-text" style={{textAlign: 'center'}}>base</p>
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="medium">
                            <div className="doc-c-bg-white">
                                <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                            </div>
                        </Spacing>
                    </div>
                    <p class="doc-small-text" style={{textAlign: 'center'}}>medium</p>
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="large">
                            <div className="doc-c-bg-white">
                                <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                            </div>
                        </Spacing>
                    </div>
                    <p class="doc-small-text" style={{textAlign: 'center'}}>large</p>
                    <div className="x-large doc-c-bg-grey-box">
                        <Spacing size="x-large">
                            <div className="doc-c-bg-white">
                                <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                            </div>
                        </Spacing>
                    </div>
                    <p class="doc-small-text" style={{textAlign: 'center'}}>x-large</p>
                    <div className="x-large doc-c-bg-grey-box">
                        <Spacing size="xx-large">
                            <div className="doc-c-bg-white">
                                <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                            </div>
                        </Spacing>
                    </div>
                    <p class="doc-small-text" style={{textAlign: 'center'}}>xx-large</p>
                </div>
            </div>
            <div className="doc-o-container c-section--description">
                <h2 className="doc-h2">Inside horizontal spacing</h2>
                <h3 className="doc-h3">Usage</h3>
                <p>Applies inside spacing horizontally only. Use <code>type="inside-horizontal"</code> and the desired <code>size</code> value. The examples below show it being applied to the sides of the form.</p>
                <Spacing size="large"
    type="outside">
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
                <div className="doc-o-container">
                    <h3 className="doc-h3">Examples</h3>
                </div>
                <div className="doc-o-container doc-o-container--wider cmds-spacing--children-base">
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing size="tiny" type="inside-horizontal">
                            <div className="doc-c-bg-white">
                                <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                <p>Use the form below to calculate how much you will be reimbursed.</p>
                                <Input id="input-connectright" label="Amount spent"
                                    connectRight={<Button>Calculate</Button>}
                                />
                            </div>
                        </Spacing>
                    </div>
                    <p class="doc-small-text" style={{textAlign: 'center'}}>tiny</p>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing size="small" type="inside-horizontal">
                            <div className="doc-c-bg-white">
                                <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                <p>Use the form below to calculate how much you will be reimbursed.</p>
                                <Input id="input-connectright" label="Amount spent"
                                    connectRight={<Button>Calculate</Button>}
                                />
                            </div>
                        </Spacing>
                    </div>
                    <p class="doc-small-text" style={{textAlign: 'center'}}>small</p>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing size="base" type="inside-horizontal">
                            <div className="doc-c-bg-white">
                                <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                <p>Use the form below to calculate how much you will be reimbursed.</p>
                                <Input id="input-connectright" label="Amount spent"
                                    connectRight={<Button>Calculate</Button>}
                                />
                            </div>
                        </Spacing>
                    </div>
                    <p class="doc-small-text" style={{textAlign: 'center'}}>base</p>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing size="medium" type="inside-horizontal">
                            <div className="doc-c-bg-white">
                                <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                <p>Use the form below to calculate how much you will be reimbursed.</p>
                                <Input id="input-connectright" label="Amount spent"
                                    connectRight={<Button>Calculate</Button>}
                                />
                            </div>
                        </Spacing>
                    </div>
                    <p class="doc-small-text" style={{textAlign: 'center'}}>medium</p>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing size="large" type="inside-horizontal">
                            <div className="doc-c-bg-white">
                                <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                <p>Use the form below to calculate how much you will be reimbursed.</p>
                                <Input id="input-connectright" label="Amount spent"
                                    connectRight={<Button>Calculate</Button>}
                                />
                            </div>
                        </Spacing>
                    </div>
                    <p class="doc-small-text" style={{textAlign: 'center'}}>large</p>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing size="x-large" type="inside-horizontal">
                            <div className="doc-c-bg-white">
                                <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                <p>Use the form below to calculate how much you will be reimbursed.</p>
                                <Input id="input-connectright" label="Amount spent"
                                    connectRight={<Button>Calculate</Button>}
                                />
                            </div>
                        </Spacing>
                    </div>
                    <p class="doc-small-text" style={{textAlign: 'center'}}>extra large</p>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing size="xx-large" type="inside-horizontal">
                            <div className="doc-c-bg-white">
                                <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                <p>Use the form below to calculate how much you will be reimbursed.</p>
                                <Input id="input-connectright" label="Amount spent"
                                    connectRight={<Button>Calculate</Button>}
                                />
                            </div>
                        </Spacing>
                    </div>
                    <p class="doc-small-text" style={{textAlign: 'center'}}>extra extra large</p>
                </div>
            </div>
            <div className="doc-o-container c-section--description">
                <h2 className="doc-h2">Inside vertical spacing</h2>
                <h3 className="doc-h3">Usage</h3>
                <p>Applies inside spacing vertically only. Use <code>type="inside-vertical"</code> and the desired <code>size</code> value. The examples below show it being applied above and below the Input.</p>
                <Spacing size="large" type="outside">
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
                <div className="doc-o-container">
                    <h3 className="doc-h3">Examples</h3>
                </div>
                <div className="doc-o-container doc-o-container--wider cmds-spacing--children-base">
                    <Spacing type="children">
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="tiny" type="inside-vertical">
                                <Input
                                    id="input-placeholder"
                                    label="Last name"
                                    placeholder="Smith"
                                />
                            </Spacing>
                        </div>
                        <p class="doc-small-text" style={{textAlign: 'center'}}>tiny</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="small" type="inside-vertical">
                                <Input
                                    id="input-placeholder"
                                    label="Last name"
                                    placeholder="Smith"
                                />
                            </Spacing>
                        </div>
                        <p class="doc-small-text" style={{textAlign: 'center'}}>small</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="base" type="inside-vertical">
                                <Input
                                    id="input-placeholder"
                                    label="Last name"
                                    placeholder="Smith"
                                />
                            </Spacing>
                        </div>
                        <p class="doc-small-text" style={{textAlign: 'center'}}>base</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="medium" type="inside-vertical">
                                <Input
                                    id="input-placeholder"
                                    label="Last name"
                                    placeholder="Smith"
                                />
                            </Spacing>
                        </div>
                        <p class="doc-small-text" style={{textAlign: 'center'}}>medium</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="large" type="inside-vertical">
                                <Input
                                    id="input-placeholder"
                                    label="Last name"
                                    placeholder="Smith"
                                />
                            </Spacing>
                        </div>
                        <p class="doc-small-text" style={{textAlign: 'center'}}>large</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="x-large" type="inside-vertical">
                                <Input
                                    id="input-placeholder"
                                    label="Last name"
                                    placeholder="Smith"
                                />
                            </Spacing>
                        </div>
                        <p class="doc-small-text" style={{textAlign: 'center'}}>extra large</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="xx-large" type="inside-vertical">
                                <Input
                                    id="input-placeholder"
                                    label="Last name"
                                    placeholder="Smith"
                                />
                            </Spacing>
                        </div>
                        <p class="doc-small-text" style={{textAlign: 'center'}}>extra extra large</p>
                    </Spacing>
                </div>
            </div>
            <div className="doc-o-container c-section--description">
                <h2 className="doc-h2">Outside spacing</h2>
                <h3 className="doc-h3">Usage</h3>
                <p>Use <code>type="outside"</code> and the desired <code>size</code> value. Outside spacing applies to the bottom of the
                content, and is often used to adjust spacing below a single component and the first component of the next section of content. The examples below show it being applied under a Banner, before a page title.</p>
                <Spacing size="large" type="outside">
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
                <div className="doc-o-container c-section--description">
                    <h3 className="doc-h3">Examples</h3>
                </div>
                <div className="doc-o-container doc-o-container--wider">
                    <Spacing type="children">
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="tiny" type="outside">
                                <Banner appearance="success"
                                    heading="Your card has been saved"
                                />
                            </Spacing>
                            <h2 className="cmds-heading-sub-title">Update card details</h2>
                            <p>Update your card details below...</p>
                        </div>
                        <p class="doc-small-text" style={{textAlign: 'center'}}>tiny</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="small" type="outside">
                                <Banner appearance="success"
                                    heading="Your card has been saved"
                                />
                            </Spacing>
                            <h2 className="cmds-heading-sub-title">Update card details</h2>
                            <p>Update your card details below...</p>
                        </div>
                        <p class="doc-small-text" style={{textAlign: 'center'}}>small</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="base" type="outside">
                                <Banner appearance="success"
                                    heading="Your card has been saved"
                                />
                            </Spacing>
                            <h2 className="cmds-heading-sub-title">Update card details</h2>
                            <p>Update your card details below...</p>
                        </div>
                        <p class="doc-small-text" style={{textAlign: 'center'}}>base</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="medium" type="outside">
                                <Banner appearance="success"
                                    heading="Your card has been saved"
                                />
                            </Spacing>
                            <h2 className="cmds-heading-sub-title">Update card details</h2>
                            <p>Update your card details below...</p>
                        </div>
                        <p class="doc-small-text" style={{textAlign: 'center'}}>medium</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="large" type="outside">
                                <Banner appearance="success"
                                    heading="Your card has been saved"
                                />
                            </Spacing>
                            <h2 className="cmds-heading-sub-title">Update card details</h2>
                            <p>Update your card details below...</p>
                        </div>
                        <p class="doc-small-text" style={{textAlign: 'center'}}>large</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="x-large" type="outside">
                                <Banner appearance="success"
                                    heading="Your card has been saved"
                                />
                            </Spacing>
                            <h2 className="cmds-heading-sub-title">Update card details</h2>
                            <p>Update your card details below...</p>
                        </div>
                        <p class="doc-small-text" style={{textAlign: 'center'}}>extra large</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="xx-large" type="outside">
                                <Banner appearance="success"
                                    heading="Your card has been saved"
                                />
                            </Spacing>
                            <h2 className="cmds-heading-sub-title">Update card details</h2>
                            <p>Update your card details below...</p>
                        </div>
                        <p class="doc-small-text" style={{textAlign: 'center'}}>extra extra large</p>
                    </Spacing>
                </div>
            </div>
            <div className="doc-o-container c-section--description">
                <h2 className="doc-h2">Children spacing</h2>
                <h3 className="doc-h3">Usage</h3>
                <p>Use <code>type="children"</code> and the desired <code>size</code> value. Applies outside spacing to child elements.</p>
                <Spacing size="large"
    type="outside">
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
                <div className="doc-o-container">
                    <h3 className="doc-h3">Examples</h3>
                </div>
                <div className="doc-o-container doc-o-container--wider">
                    <Spacing type="children">
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="tiny" type="children">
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
                        <p class="doc-small-text" style={{textAlign: 'center'}}>tiny</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="small" type="children">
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
                        <p class="doc-small-text" style={{textAlign: 'center'}}>small</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="base" type="children">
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
                        <p class="doc-small-text" style={{textAlign: 'center'}}>base</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="medium" type="children">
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
                        <p class="doc-small-text" style={{textAlign: 'center'}}>medium</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="large" type="children">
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
                        <p class="doc-small-text" style={{textAlign: 'center'}}>large</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="x-large" type="children">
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
                        <p class="doc-small-text" style={{textAlign: 'center'}}>extra large</p>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <Spacing size="xx-large" type="children">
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
                        <p class="doc-small-text" style={{textAlign: 'center'}}>extra extra large</p>
                    </Spacing>
                </div>
            </div>
            <div className="c-section">
                <Spacing type="outside">
                    <h2 className="cmds-heading-headline--large">Installation</h2>
                </Spacing>
                <p>Install the component dependency:</p>
                <CodeBlock>
                    {`npm install @cmds/spacing`}
                </CodeBlock>
                <p>Import CSS for the component:</p>
                <CodeBlock>
                    {`@import '@cmds/spacing/dist/component.css';`}
                </CodeBlock>
            </div>
        </div>
    </div>
);

export {SpacingExamples};
