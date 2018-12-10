import React, {Fragment} from 'react';
import {Button} from '@cmds/button';
import {ArrowRightIcon, CloseCircleIcon} from '@cmds/icon';
import {CodeBlock} from '../CodeBlock';

const ButtonExamples = () => (
    <Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-default"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>{'<Button>Hello Button</Button>'}</CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button>Hello Button</Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-primary"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Primary button</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-primary">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>{'<Button appearance="primary">Primary button</Button>'}</CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button appearance="primary">Primary button</Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-secondary"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Secondary button</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-secondary">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>{'<Button appearance="secondary">This is another button</Button>'}</CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button appearance="secondary">This is another button</Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-danger"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Danger button</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-danger">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>{'<Button appearance="danger">Adequate warning</Button>'}</CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button appearance="danger">Adequate warning</Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-disabled"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Disabled button</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-disabled">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Button href="http://campaignmonitor.com"
    isDisabled={true}
>
    Disabled button
</Button>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button href="http://campaignmonitor.com"
                    isDisabled={true}>
                    Disabled button
                </Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-link"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Button with link</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-link">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Button appearance="primary"
    href="http://campaignmonitor.com"
>
    Campaign Monitor
</Button>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button appearance="primary"
                    href="http://campaignmonitor.com">
                    Campaign Monitor
                </Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-link-target"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Button with link target</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-link-target">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Button appearance="primary"
    href="http://campaignmonitor.com"
    target="_blank"
>
    Campaign Monitor
</Button>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button appearance="primary"
                    href="http://campaignmonitor.com"
                    target="_blank">
                    Campaign Monitor
                </Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-icon"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Button with icon after text</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-icon">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Button appearance="primary">
    Hello Button
    <ArrowRightIcon />
</Button>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button appearance="primary">
                    Hello Button
                    <ArrowRightIcon />
                </Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-loading"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Button with loading state</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-loading">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Button isLoading={true}>
    Save card
</Button>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button isLoading={true}>
                    Save card
                </Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-disabled-loading"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Disabled button with loading state</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-disabled-loading">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Button
    isDisabled={true}
    isLoading={true}
>
    Save card
</Button>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button
                    isDisabled={true}
                    isLoading={true}
                >
                    Save card
                </Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-icon-only"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Button with icon only</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-icon-only">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Button appearance="none" isIconOnly="true">
    <CloseCircleIcon size="64" />
</Button>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button appearance="none"
                    ariaLabel="Close"
                    isIconOnly="true">
                    <CloseCircleIcon size="64" />
                </Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-linkbutton"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Link button</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-linkbutton">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>{'<Button appearance="link">Hello Button</Button>'}</CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button appearance="link">Hello Button</Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-linkbutton-secondary"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Link button secondary</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-linkbutton-secondary">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>{'<Button appearance="link-secondary">Hello Button</Button>'}</CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button appearance="link-secondary">Hello Button</Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-primary-size-full"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Primary button full size</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-primary-size-full">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>{'<Button appearance="primary" size="full">Primary button full size</Button>'}</CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button appearance="primary"
                    size="full">
                    Primary button full size
                </Button>
            </div>
        </div>
    </Fragment>
);

export {ButtonExamples};
