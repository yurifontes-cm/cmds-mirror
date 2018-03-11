import React from 'react';
import {Button} from '../../button/src';
import {ArrowRightIcon, CloseCircleIcon} from '../../icon/src';
import {CodeBlock} from '../../website/src/components/CodeBlock';

const ButtonFlavours = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="btn-default" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="btn-default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Button>Hello Button</Button>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button>Hello Button</Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="btn-primary" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Primary button</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="btn-primary">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Button appearance="primary">Primary button</Button>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button appearance="primary">Primary button</Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="btn-secondary" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Secondary button</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="btn-secondary">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Button appearance="secondary">This is another button</Button>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button appearance="secondary">This is another button</Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="btn-danger" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Danger button</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="btn-danger">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Button appearance="danger">Adequate warning</Button>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Button appearance="danger">Adequate warning</Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="btn-disabled" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Disabled button</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="btn-disabled">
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
                    isDisabled={true}
                >
                    Disabled button
                </Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="btn-link" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Button with link</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="btn-link">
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
                    href="http://campaignmonitor.com"
                >
                    Campaign Monitor
                </Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="btn-link-target" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Button with link target</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="btn-link-target">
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
                    target="_blank"
                >
                    Campaign Monitor
                </Button>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="btn-icon" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Button with icon after text</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="btn-icon">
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
                <input type="checkbox" className="c-codeblock-action" id="btn-icon-only" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Button with icon only</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="btn-icon-only">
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
                <Button appearance="none" ariaLabel="Close" isIconOnly="true">
                    <CloseCircleIcon size="64" />
                </Button>
            </div>
        </div>
    </React.Fragment>
);

export {ButtonFlavours};
