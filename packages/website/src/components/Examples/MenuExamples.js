import React from 'react';
import {Menu} from '@cmds/menu';
import {CodeBlock} from '~components/CodeBlock';

const MenuExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="default"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Menu ariaLabel="Sidebar Navigation">
    <div>
        <h2 className="cmds-heading-sub-title">First part</h2>
        <ul>
            <li>
                <a href="#">Navigation item 1</a>
            </li>
            <li>
                <a href="#">Navigation item 2</a>
            </li>
            <li>
                <a href="#">Navigation item 3</a>
            </li>
        </ul>
    </div>

    <div>
        <h2 className="cmds-heading-sub-title">Second part</h2>
        <ul>
            <li>
                <a href="#">Navigation item 1</a>
            </li>
            <li>
                <a href="#">Navigation item 2</a>
            </li>
            <li>
                <a href="#">Navigation item 3</a>
            </li>
            <li>
                <a href="#">Navigation item 4</a>
            </li>
        </ul>
    </div>
</Menu>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Menu ariaLabel="Sidebar Navigation">
                    <div>
                        <h2 className="cmds-heading-sub-title">First part</h2>
                        <ul>
                            <li>
                                <a href="#">Navigation item 1</a>
                            </li>
                            <li>
                                <a href="#">Navigation item 2</a>
                            </li>
                            <li>
                                <a href="#">Navigation item 3</a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="cmds-heading-sub-title">Second part</h2>
                        <ul>
                            <li>
                                <a href="#">Navigation item 1</a>
                            </li>
                            <li>
                                <a href="#">Navigation item 2</a>
                            </li>
                            <li>
                                <a href="#">Navigation item 3</a>
                            </li>
                            <li>
                                <a href="#">Navigation item 4</a>
                            </li>
                        </ul>
                    </div>
                </Menu>
            </div>
        </div>
    </React.Fragment>
);

export {MenuExamples};
