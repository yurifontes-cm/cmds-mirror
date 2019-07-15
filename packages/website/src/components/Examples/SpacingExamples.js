import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Button} from '@cmds/button';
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
                        {`<Spacing type="inside">
    inside spacing
</Spacing>`}
                    </CodeBlock>
                </Spacing>
            </div>
            <div className="doc-c-example">
                <div className="doc-o-container">
                    <h3 className="doc-h3">Examples</h3>
                </div>
                <div className="doc-o-container doc-o-container--wider cmds-spacing--children-base">
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="tiny">
                            <div className="doc-c-bg-white">tiny</div>
                        </Spacing>
                    </div>
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="small">
                            <div className="doc-c-bg-white">small</div>
                        </Spacing>
                    </div>
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="base">
                            <div className="doc-c-bg-white">base</div>
                        </Spacing>
                    </div>
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="medium">
                            <div className="doc-c-bg-white">medium</div>
                        </Spacing>
                    </div>
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="large">
                            <div className="doc-c-bg-white">large</div>
                        </Spacing>
                    </div>
                    <div className="x-large doc-c-bg-grey-box">
                        <Spacing size="x-large">
                            <div className="doc-c-bg-white">x-large</div>
                        </Spacing>
                    </div>
                    <div className="x-large doc-c-bg-grey-box">
                        <Spacing size="xx-large">
                            <div className="doc-c-bg-white">xx-large</div>
                        </Spacing>
                    </div>
                </div>
            </div>
            <div className="doc-o-container c-section--description">
                <h2 className="doc-h2">Inside horizontal spacing</h2>
                <h3 className="doc-h3">Usage</h3>
                <p>Applies inside spacing horizontally only. Use <code>type="inside-horizontal"</code> and the desired <code>size</code> value.</p>
                <Spacing size="large"
    type="outside">
                    <CodeBlock>
                        {`<Spacing type="inside-horizontal">
    inside horizontal spacing
</Spacing>`}
                    </CodeBlock>
                </Spacing>
            </div>
            <div className="doc-c-example">
                <div className="doc-o-container">
                    <h3 className="doc-h3">Examples</h3>
                </div>
                <div className="doc-o-container doc-o-container--wider cmds-spacing--children-base">
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="tiny"
    type="inside-horizontal">
                            <div className="doc-c-bg-white">tiny</div>
                        </Spacing>
                    </div>
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="small"
    type="inside-horizontal">
                            <div className="doc-c-bg-white">small</div>
                        </Spacing>
                    </div>
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="base"
    type="inside-horizontal">
                            <div className="doc-c-bg-white">base</div>
                        </Spacing>
                    </div>
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="medium"
    type="inside-horizontal">
                            <div className="doc-c-bg-white">medium</div>
                        </Spacing>
                    </div>
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="large"
    type="inside-horizontal">
                            <div className="doc-c-bg-white">large</div>
                        </Spacing>
                    </div>
                    <div className="x-large doc-c-bg-grey-box">
                        <Spacing size="x-large"
    type="inside-horizontal">
                            <div className="doc-c-bg-white">x-large</div>
                        </Spacing>
                    </div>
                    <div className="x-large doc-c-bg-grey-box">
                        <Spacing size="xx-large"
    type="inside-horizontal">
                            <div className="doc-c-bg-white">xx-large</div>
                        </Spacing>
                    </div>
                </div>
            </div>
            <div className="doc-o-container c-section--description">
                <h2 className="doc-h2">Inside vertical spacing</h2>
                <h3 className="doc-h3">Usage</h3>
                <p>Applies inside spacing vertically only. Use <code>type="inside-vertical"</code> and the desired <code>size</code> value.</p>
                <Spacing size="large"
    type="outside">
                    <CodeBlock>
                        {`<Spacing type="inside-vertical">
    inside vertical spacing
</Spacing>`}
                    </CodeBlock>
                </Spacing>
            </div>
            <div className="doc-c-example">
                <div className="doc-o-container">
                    <h3 className="doc-h3">Examples</h3>
                </div>
                <div className="doc-o-container doc-o-container--wider cmds-spacing--children-base">
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="tiny"
    type="inside-vertical">
                            <div className="doc-c-bg-white">tiny</div>
                        </Spacing>
                    </div>
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="small"
    type="inside-vertical">
                            <div className="doc-c-bg-white">small</div>
                        </Spacing>
                    </div>
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="base"
    type="inside-vertical">
                            <div className="doc-c-bg-white">base</div>
                        </Spacing>
                    </div>
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="medium"
    type="inside-vertical">
                            <div className="doc-c-bg-white">medium</div>
                        </Spacing>
                    </div>
                    <div className="doc-c-bg-grey-box">
                        <Spacing size="large"
    type="inside-vertical">
                            <div className="doc-c-bg-white">large</div>
                        </Spacing>
                    </div>
                    <div className="x-large doc-c-bg-grey-box">
                        <Spacing size="x-large"
    type="inside-vertical">
                            <div className="doc-c-bg-white">x-large</div>
                        </Spacing>
                    </div>
                    <div className="x-large doc-c-bg-grey-box">
                        <Spacing size="xx-large"
    type="inside-vertical">
                            <div className="doc-c-bg-white">xx-large</div>
                        </Spacing>
                    </div>
                </div>
            </div>
            <div className="doc-o-container c-section--description">
                <h2 className="doc-h2">Outside spacing</h2>
                <h3 className="doc-h3">Usage</h3>
                <p>Use <code>type="outside"</code> and the desired <code>size</code> value. Outside spacing applies to the bottom of the
                content.</p>
                <Spacing size="large"
    type="outside">
                    <CodeBlock>
                        {`<Spacing type="outside">
    outside spacing
</Spacing>`}
                    </CodeBlock>
                </Spacing>
            </div>
            <div className="doc-c-example">
                <div className="doc-o-container c-section--description">
                    <h3 className="doc-h3">Examples</h3>
                </div>
                <div className="doc-o-container doc-o-container--wider">
                    <Spacing size="tiny"
    type="outside">
                        <div className="doc-c-bg-grey-box">
                            tiny
                        </div>
                    </Spacing>
                    <Spacing size="tiny"
    type="outside">
                        <div className="doc-c-bg-grey-box">
                            tiny
                        </div>
                    </Spacing>
                    <Spacing size="small"
    type="outside">
                        <div className="doc-c-bg-grey-box">
                            small
                        </div>
                    </Spacing>
                    <Spacing size="small"
    type="outside">
                        <div className="doc-c-bg-grey-box">
                            small
                        </div>
                    </Spacing>
                    <Spacing size="base"
    type="outside">
                        <div className="doc-c-bg-grey-box">
                            base
                        </div>
                    </Spacing>
                    <Spacing size="base"
    type="outside">
                        <div className="doc-c-bg-grey-box">
                            base
                        </div>
                    </Spacing>
                    <Spacing size="medium"
    type="outside">
                        <div className="doc-c-bg-grey-box">
                            medium
                        </div>
                    </Spacing>
                    <Spacing size="medium"
    type="outside">
                        <div className="doc-c-bg-grey-box">
                            medium
                        </div>
                    </Spacing>
                    <Spacing size="large"
    type="outside">
                        <div className="doc-c-bg-grey-box">
                            large
                        </div>
                    </Spacing>
                    <Spacing size="large"
    type="outside">
                        <div className="doc-c-bg-grey-box">
                            large
                        </div>
                    </Spacing>
                    <Spacing size="x-large"
    type="outside">
                        <div className="doc-c-bg-grey-box">
                            x-large
                        </div>
                    </Spacing>
                    <Spacing size="x-large"
    type="outside">
                        <div className="doc-c-bg-grey-box">
                            x-large
                        </div>
                    </Spacing>
                    <Spacing size="xx-large"
    type="outside">
                        <div className="doc-c-bg-grey-box">
                            xx-large
                        </div>
                    </Spacing>
                    <Spacing size="xx-large"
    type="outside">
                        <div className="doc-c-bg-grey-box">
                            xx-large
                        </div>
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
                        {`<Spacing type="children">
    <div>children spacing</div>
    <div>children spacing</div>
    <div>children spacing</div>
</Spacing>`}
                    </CodeBlock>
                </Spacing>
            </div>
            <div className="doc-c-example">
                <div className="doc-o-container">
                    <h3 className="doc-h3">Examples</h3>
                </div>
                <div className="doc-o-container doc-o-container--wider">
                    <h3 className="doc-h3">Tiny</h3>
                    <Spacing size="tiny"
    type="children">
                        <div className="doc-c-bg-grey-box">
                            children tiny spacing
                        </div>
                        <div className="doc-c-bg-grey-box">
                            children tiny spacing
                        </div>
                        <div className="doc-c-bg-grey-box">
                            children tiny spacing
                        </div>
                    </Spacing>

                    <h3 className="doc-h3">Small</h3>
                    <Spacing size="small"
    type="children">
                        <div className="doc-c-bg-grey-box">
                            children small spacing
                        </div>
                        <div className="doc-c-bg-grey-box">
                            children small spacing
                        </div>
                        <div className="doc-c-bg-grey-box">
                            children small spacing
                        </div>
                    </Spacing>

                    <h3 className="doc-h3">Base</h3>
                    <Spacing size="base"
    type="children">
                        <div className="doc-c-bg-grey-box">
                            children base spacing
                        </div>
                        <div className="doc-c-bg-grey-box">
                            children base spacing
                        </div>
                        <div className="doc-c-bg-grey-box">
                            children base spacing
                        </div>
                    </Spacing>

                    <h3 className="doc-h3">medium</h3>
                    <Spacing size="medium"
    type="children">
                        <div className="doc-c-bg-grey-box">
                            children medium spacing
                        </div>
                        <div className="doc-c-bg-grey-box">
                            children medium spacing
                        </div>
                        <div className="doc-c-bg-grey-box">
                            children medium spacing
                        </div>
                    </Spacing>

                    <h3 className="doc-h3">Large</h3>
                    <Spacing size="large"
    type="children">
                        <div className="doc-c-bg-grey-box">
                            children large spacing
                        </div>
                        <div className="doc-c-bg-grey-box">
                            children large spacing
                        </div>
                        <div className="doc-c-bg-grey-box">
                            children large spacing
                        </div>
                    </Spacing>

                    <h3 className="doc-h3">Extra large</h3>
                    <Spacing size="x-large"
    type="children">
                        <div className="doc-c-bg-grey-box">
                            children x-large spacing
                        </div>
                        <div className="doc-c-bg-grey-box">
                            children x-large spacing
                        </div>
                        <div className="doc-c-bg-grey-box">
                            children x-large spacing
                        </div>
                    </Spacing>

                    <h3 className="doc-h3">Extra extra large</h3>
                    <Spacing size="xx-large"
    type="children">
                        <div className="doc-c-bg-grey-box">
                            children xx-large spacing
                        </div>
                        <div className="doc-c-bg-grey-box">
                            children xx-large spacing
                        </div>
                        <div className="doc-c-bg-grey-box">
                            children xx-large spacing
                        </div>
                    </Spacing>
                </div>
            </div>
            <div className="c-section c-section--instructions cmds-spacing--auto-large">
                <h2 className="cmds-heading-headline--large">Instructions for usage</h2>
                <div className="c-tag">
                    <label className="c-tag-label">Install: </label>
                    <code>npm install @cmds/spacing</code></div>
                <div className="c-tag">
                    <label className="c-tag-label">Source: </label>
                    <a className="c-tag-link" href="https://git.campmon.com/CMDS/cmds/tree/master/packages/drop-menu">Github</a></div>
                <div className="c-imports">
                    <div className="c-tag">
                        <label className="c-tag-label">React: </label>
                    </div>
                    <div className="cmds-spacing--auto">
                        <CodeBlock>
    {`import React from 'react';
import {Spacing} from '@cmds/spacing';`}
                        </CodeBlock>
                        <div className="c-tag"><label className="c-tag-label">SASS: </label></div>
                        <div className="cmds-spacing--auto">
                            <CodeBlock>
    {`@import '@cmds/spacing/dist/component.css';`}
                            </CodeBlock>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export {SpacingExamples};
