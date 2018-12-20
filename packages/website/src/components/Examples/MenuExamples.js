import React from 'react';
import {Menu} from '@cmds/menu';
import {CodeBlockExample} from '~components/CodeBlock';

const MenuExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Menu ariaLabel="Sidebar Navigation">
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
            id="menu-default"
            title="Default"
        >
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
        </CodeBlockExample>
    </React.Fragment>
);

export {MenuExamples};
