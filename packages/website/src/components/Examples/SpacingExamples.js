import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Button} from '@cmds/button';
import {Input} from '@cmds/input';
import {Feedback} from '~components/Feedback';
import {Tabs, Tab} from '@cmds/tabs';
import {Codeblock} from '@cmds/codeblock';

const SpacingExamples = () => (
    <Spacing childrenSize="base">
        <h3 className="doc-h3">Overview</h3>
        <Spacing outsideSize="base">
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
        </Spacing>
        <h2 className="doc-h2">Spacing types</h2>
        <Tabs label="Spacing types">
            <Tab id="inside-spacing" title="Inside (all sides)">
                <div className="doc-description">
                    <h3 className="doc-h3">Regular inside spacing usage</h3>
                    <p>Applies spacing inside content. Use <code>insideSize</code> to apply spacing and the desired <code>size</code> value. The examples below show it being applied to padding to all sides.</p>
                    <Spacing outsideSize="large">
                        <Codeblock language="html">
                            {`<Spacing insideSize={size}>
    <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
</Spacing>`}
                        </Codeblock>
                    </Spacing>
                </div>
                <div className="doc-description">
                    <h3 className="doc-h3">Examples</h3>
                    <Spacing outsideSize="large">
                        <p>These examples apply spacing to the paragraph of text.</p>
                    </Spacing>
                    <Spacing childrenSize="base">
                        <h4 className="doc-h4">Tiny</h4>
                        <div className="doc-c-bg-grey-box">
                            <Spacing insideSize="tiny">
                                <div className="doc-c-bg-white">
                                    <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                </div>
                            </Spacing>
                        </div>
                        <h4 className="doc-h4">Small</h4>
                        <div className="doc-c-bg-grey-box">
                            <Spacing insideSize="small">
                                <div className="doc-c-bg-white">
                                    <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                </div>
                            </Spacing>
                        </div>
                        <h4 className="doc-h4">Base</h4>
                        <div className="doc-c-bg-grey-box">
                            <Spacing insideSize="base">
                                <div className="doc-c-bg-white">
                                    <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                </div>
                            </Spacing>
                        </div>
                        <h4 className="doc-h4">Medium</h4>
                        <div className="doc-c-bg-grey-box">
                            <Spacing insideSize="medium">
                                <div className="doc-c-bg-white">
                                    <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                </div>
                            </Spacing>
                        </div>
                        <h4 className="doc-h4">Large</h4>
                        <div className="doc-c-bg-grey-box">
                            <Spacing insideSize="medium">
                                <div className="doc-c-bg-white">
                                    <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                </div>
                            </Spacing>
                        </div>
                        <h4 className="doc-h4">Extra large</h4>
                        <div className="x-large doc-c-bg-grey-box">
                            <Spacing insideSize="x-large">
                                <div className="doc-c-bg-white">
                                    <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                </div>
                            </Spacing>
                        </div>
                        <h4 className="doc-h4">Extra extra large</h4>
                        <div className="x-large doc-c-bg-grey-box">
                            <Spacing insideSize="xx-large">
                                <div className="doc-c-bg-white">
                                    <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children.</p>
                                </div>
                            </Spacing>
                        </div>
                    </Spacing>
                </div>
            </Tab>
            <Tab id="inside-single-direction-spacing" title="Inside single direction">
                <div className="doc-description">
                    <h3 className="doc-h3">Inside single direction spacing usage</h3>
                    <p>Applies inside spacing to any direction, takes priority over the other inside spacing types.</p>
                    <Spacing outsideSize="large">
                        <Codeblock language="html">
                            {`<Spacing topSize={size} leftSize={size}>
    <h2 className="cmds-heading-sub-title">Reimbursement</h2>
    <p>Use the form below to calculate how much you will be reimbursed.</p>
    <Input id="input-connectright" label="Amount spent"
    connectRight={<Button>Calculate</Button>}
    />
</Spacing>`}
                        </Codeblock>
                    </Spacing>
                </div>
                <h3 className="doc-h3">Examples</h3>
                <Spacing childrenSize="base">
                    <h4 className="doc-h4"><code>topSize</code> medium</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing topSize="medium">
                            <div className="doc-c-bg-white">
                                <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                <p>Use the form below to calculate how much you will be reimbursed.</p>
                                <Input id="input-connectright" label="Amount spent"
                                    connectRight={<Button>Calculate</Button>}
                                />
                            </div>
                        </Spacing>
                    </div>
                    <h4 className="doc-h4"><code>bottomSize</code> small</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing bottomSize="small">
                            <div className="doc-c-bg-white">
                                <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                <p>Use the form below to calculate how much you will be reimbursed.</p>
                                <Input id="input-connectright" label="Amount spent"
                                    connectRight={<Button>Calculate</Button>}
                                />
                            </div>
                        </Spacing>
                    </div>
                    <h4 className="doc-h4"><code>leftSize</code> base</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing leftSize="base">
                            <div className="doc-c-bg-white">
                                <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                <p>Use the form below to calculate how much you will be reimbursed.</p>
                                <Input id="input-connectright" label="Amount spent"
                                    connectRight={<Button>Calculate</Button>}
                                />
                            </div>
                        </Spacing>
                    </div>
                    <h4 className="doc-h4"><code>insideHorizontalSize</code> medium, <code>topSize</code> small</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing insideHorizontalSize="medium" topSize="small">
                            <div className="doc-c-bg-white">
                                <h2 className="cmds-heading-sub-title">Reimbursement</h2>
                                <p>Use the form below to calculate how much you will be reimbursed.</p>
                                <Input id="input-connectright" label="Amount spent"
                                    connectRight={<Button>Calculate</Button>}
                                />
                            </div>
                        </Spacing>
                    </div>
                </Spacing>
            </Tab>
            <Tab id="inside-horizontal-spacing" title="Inside horizontal">
                <div className="doc-description">
                    <h3 className="doc-h3">Inside horizontal spacing usage</h3>
                    <p>Applies inside spacing horizontally only. Use <code>insideHorizontalSize</code> and the desired <code>size</code> value. The examples below show it being applied to the sides of the form.</p>
                    <Spacing outsideSize="large">
                        <Codeblock language="html">
                            {`<Spacing insideHorizontalSize={size}>
    <h2 className="cmds-heading-sub-title">Reimbursement</h2>
    <p>Use the form below to calculate how much you will be reimbursed.</p>
    <Input id="input-connectright" label="Amount spent"
    connectRight={<Button>Calculate</Button>}
    />
</Spacing>`}
                        </Codeblock>
                    </Spacing>
                </div>
                <h3 className="doc-h3">Examples</h3>
                <Spacing childrenSize="base">
                    <h4 className="doc-h4">Tiny</h4>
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
                    <h4 className="doc-h4">Small</h4>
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
                    <h4 className="doc-h4">Base</h4>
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
                    <h4 className="doc-h4">Medium</h4>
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
                    <h4 className="doc-h4">Large</h4>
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
                    <h4 className="doc-h4">Extra large</h4>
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
                    <h4 className="doc-h4">Extra extra large</h4>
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
                </Spacing>
            </Tab>
            <Tab id="inside-vertical-spacing" title="Inside vertical">
                <div className="doc-description">
                    <h3 className="doc-h3">Inside vertical spacing usage</h3>
                    <p>Applies inside spacing vertically only. Use <code>insideVerticalSize</code> and the desired <code>size</code> value. The examples below show it being applied above and below the Input.</p>
                    <Spacing outsideSize="large">
                        <Codeblock language="html">
                            {`<Spacing insideVerticalSize={size}>
    <Input
    id="input-placeholder"
    label="Last name"
    placeholder="Smith"
    />
</Spacing>`}
                        </Codeblock>
                    </Spacing>
                </div>
                <h3 className="doc-h3">Examples</h3>
                <Spacing childrenSize="base">
                    <h4 className="doc-h4">Tiny</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing insideVerticalSize="tiny">
                            <Input
                                id="input-placeholder"
                                label="Last name"
                                placeholder="Smith"
                            />
                        </Spacing>
                    </div>
                    <h4 className="doc-h4">Small</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing insideVerticalSize="small">
                            <Input
                                id="input-placeholder"
                                label="Last name"
                                placeholder="Smith"
                            />
                        </Spacing>
                    </div>
                    <h4 className="doc-h4">Base</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing insideVerticalSize="base">
                            <Input
                                id="input-placeholder"
                                label="Last name"
                                placeholder="Smith"
                            />
                        </Spacing>
                    </div>
                    <h4 className="doc-h4">Medium</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing insideVerticalSize="medium">
                            <Input
                                id="input-placeholder"
                                label="Last name"
                                placeholder="Smith"
                            />
                        </Spacing>
                    </div>
                    <h4 className="doc-h4">Large</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing insideVerticalSize="large">
                            <Input
                                id="input-placeholder"
                                label="Last name"
                                placeholder="Smith"
                            />
                        </Spacing>
                    </div>
                    <h4 className="doc-h4">Extra large</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing insideVerticalSize="x-large">
                            <Input
                                id="input-placeholder"
                                label="Last name"
                                placeholder="Smith"
                            />
                        </Spacing>
                    </div>
                    <h4 className="doc-h4">Extra extra large</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing insideVerticalSize="xx-large">
                            <Input
                                id="input-placeholder"
                                label="Last name"
                                placeholder="Smith"
                            />
                        </Spacing>
                    </div>
                </Spacing>
            </Tab>
            <Tab id="outside-spacing" title="Outside">
                <div className="doc-description">
                    <h3 className="doc-h3">Outside spacing usage</h3>
                    <p>Use <code>outsideSize</code> and the desired <code>size</code> value. Outside spacing applies to the bottom of the
                    content, and is often used to adjust spacing below a single component and the first component of the next section of content.</p>
                    <Spacing outsideSize="large">
                        <Codeblock language="html">
                            {`<Spacing outsideSize={size}>
    <Banner appearance="success"
    heading="Your card has been saved"
    />
</Spacing>
<h2 className="cmds-heading-sub-title">Update card details</h2>
<p>Update your card details below...</p>`}
                        </Codeblock>
                    </Spacing>
                </div>
                <div className="doc-description">
                    <h3 className="doc-h3">Examples</h3>
                    <p>The examples below show spacing being applied under a Banner, before a page title.</p>
                </div>
                <Spacing childrenSize="base">
                    <h4 className="doc-h4">Tiny</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing outsideSize="tiny">
                            <Banner appearance="success"
                                heading="Your card has been saved"
                            />
                        </Spacing>
                        <h2 className="cmds-heading-sub-title">Update card details</h2>
                        <p>Update your card details below...</p>
                    </div>
                    <h4 className="doc-h4">Small</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing outsideSize="small">
                            <Banner appearance="success"
                                heading="Your card has been saved"
                            />
                        </Spacing>
                        <h2 className="cmds-heading-sub-title">Update card details</h2>
                        <p>Update your card details below...</p>
                    </div>
                    <h4 className="doc-h4">Base</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing outsideSize="base">
                            <Banner appearance="success"
                                heading="Your card has been saved"
                            />
                        </Spacing>
                        <h2 className="cmds-heading-sub-title">Update card details</h2>
                        <p>Update your card details below...</p>
                    </div>
                    <h4 className="doc-h4">Medium</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing outsideSize="medium">
                            <Banner appearance="success"
                                heading="Your card has been saved"
                            />
                        </Spacing>
                        <h2 className="cmds-heading-sub-title">Update card details</h2>
                        <p>Update your card details below...</p>
                    </div>
                    <h4 className="doc-h4">Large</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing outsideSize="large">
                            <Banner appearance="success"
                                heading="Your card has been saved"
                            />
                        </Spacing>
                        <h2 className="cmds-heading-sub-title">Update card details</h2>
                        <p>Update your card details below...</p>
                    </div>
                    <h4 className="doc-h4">Extra large</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing outsideSize="x-large">
                            <Banner appearance="success"
                                heading="Your card has been saved"
                            />
                        </Spacing>
                        <h2 className="cmds-heading-sub-title">Update card details</h2>
                        <p>Update your card details below...</p>
                    </div>
                    <h4 className="doc-h4">Extra extra large</h4>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <Spacing outsideSize="xx-large">
                            <Banner appearance="success"
                                heading="Your card has been saved"
                            />
                        </Spacing>
                        <h2 className="cmds-heading-sub-title">Update card details</h2>
                        <p>Update your card details below...</p>
                    </div>
                </Spacing>
            </Tab>
            <Tab id="children-spacing" title="Children">
                <div className="doc-description">
                    <h3 className="doc-h3">Children spacing usage</h3>
                    <p>Use <code>childrenSize</code> and the desired <code>size</code> value. Applies outside spacing to child elements.</p>
                    <Spacing outsideSize="large">
                        <Codeblock language="html">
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
                        </Codeblock>
                    </Spacing>
                    <h3 className="doc-h3">Examples</h3>
                    <Spacing childrenSize="base">
                        <h4 className="doc-h4">Tiny</h4>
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
                        <h4 className="doc-h4">Small</h4>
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
                        <h4 className="doc-h4">Base</h4>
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
                        <h4 className="doc-h4">Medium</h4>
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
                        <h4 className="doc-h4">Large</h4>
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
                        <h4 className="doc-h4">Extra large</h4>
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
                        <h4 className="doc-h4">Extra extra large</h4>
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
                    </Spacing>
                </div>
            </Tab>
        </Tabs>
    </Spacing>
);

export {SpacingExamples};
