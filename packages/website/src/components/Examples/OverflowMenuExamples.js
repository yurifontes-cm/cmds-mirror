import React from 'react';
import {OverflowMenu, Item} from '@cmds/overflow-menu';
import {Button} from '@cmds/button';
import {OverflowIcon} from '@cmds/icon';
import {CodeBlock} from '~components/CodeBlock';

const OverflowMenuExamples = () => (
    <React.Fragment>
        <p>Click on the overflow icons to show the OverflowMenu.</p>
        <div className="cmds-grid">
            <div className="cmds-grid-3">
                <OverflowMenu
                    id="menu-1"
                    onChange={selected => {
                        document.querySelector('#result-1').innerHTML = selected;
                    }}
                    position="bottom-left"
                    trigger={<Button appearance="none" isIconOnly={true}><OverflowIcon size="16" /></Button>}
                >
                    <Item>Duplicate</Item>
                    <Item>Delete</Item>
                </OverflowMenu>
                <p className="doc-small-text">bottom-left position</p>
            </div>
            <div className="cmds-grid-3">
                <OverflowMenu
                    id="menu-2"
                    onChange={selected => {
                        document.querySelector('#result-2').innerHTML = selected;
                    }}
                    position="bottom-right"
                    trigger={<Button appearance="none" isIconOnly={true}><OverflowIcon size="16" /></Button>}
                >
                    <Item>Coffee</Item>
                    <Item>Donuts</Item>
                    <Item>Pizza</Item>
                    <Item>Cupcakes</Item>
                    <Item>Bear tartare</Item>
                    <Item>Stringy loins</Item>
                </OverflowMenu>
                <p className="doc-small-text">bottom-right position</p>
            </div>
        </div>
        <CodeBlock>
{`<OverflowMenu
    id="menu-1"
    onChange={selected => {
        document.querySelector('#result-1').innerHTML = selected;
    }}
    position="bottom-left"
    trigger={<Button appearance="none" isIconOnly={true}><OverflowIcon size="16" /></Button>}
>
    <Item>Duplicate</Item>
    <Item>Delete</Item>
</OverflowMenu>

<OverflowMenu
    id="menu-2"
    onChange={selected => {
        document.querySelector('#result-2').innerHTML = selected;
    }}
    position="bottom-right"
    trigger={<Button appearance="none" isIconOnly={true}><OverflowIcon size="16" /></Button>}
>
    <Item>Coffee</Item>
    <Item>Donuts</Item>
    <Item>Pizza</Item>
    <Item>Cupcakes</Item>
    <Item>Bear tartare</Item>
    <Item>Stringy loins</Item>
</OverflowMenu>
`}
        </CodeBlock>
    </React.Fragment>
);

export {OverflowMenuExamples};
