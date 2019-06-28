import React from 'react';
import {Menu} from '@cmds/menu';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const MenuExamples = () => (
    <React.Fragment>
        <Spacing type="inside-vertical" size="large">
        <Spacing type="children" size="large">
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
        </Spacing>
        </Spacing>
    </React.Fragment>
);

export {MenuExamples};
