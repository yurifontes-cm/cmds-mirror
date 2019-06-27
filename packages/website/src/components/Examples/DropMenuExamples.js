import React from 'react';
import {DropMenu, Item} from '@cmds/drop-menu';
import {Button} from '@cmds/button';
import {CaretIcon} from '@cmds/icon';
import {CodeBlock} from '~components/CodeBlock';

const DropMenuExamples = () => (
    <React.Fragment>
        <p>Click on the carets to show the DropMenu.</p>
        <div className="cmds-grid">
            <div className="cmds-grid-3">
                <DropMenu
                    id="menu-1"
                    onChange={selected => {
                        document.querySelector('#result-1').innerHTML = selected;
                    }}
                    position="bottom-left"
                    trigger={<Button appearance="none" isIconOnly={true}><CaretIcon size="32" /></Button>}
                >
                    <Item>Duplicate</Item>
                    <Item>Delete</Item>
                </DropMenu>
                <p className="doc-small-text">bottom-left position</p>
            </div>
            <div className="cmds-grid-3">
                <DropMenu
                    id="menu-2"
                    onChange={selected => {
                        document.querySelector('#result-2').innerHTML = selected;
                    }}
                    position="bottom-right"
                    trigger={<Button appearance="none" isIconOnly={true}><CaretIcon size="32" /></Button>}
                >
                    <Item>Coffee</Item>
                    <Item>Donuts</Item>
                    <Item>Pizza</Item>
                    <Item>Cupcakes</Item>
                    <Item>Bear tartare</Item>
                    <Item>Stringy loins</Item>
                </DropMenu>
                <p className="doc-small-text">bottom-right position</p>
            </div>
        </div>
        <CodeBlock>
{`<DropMenu
    id="menu-1"
    onChange={selected => {
        document.querySelector('#result-1').innerHTML = selected;
    }}
    position="bottom-left"
    trigger={<Button appearance="none" isIconOnly={true}><CaretIcon size="32" /></Button>}
>
    <Item>Duplicate</Item>
    <Item>Delete</Item>
</DropMenu>

<DropMenu
    id="menu-2"
    onChange={selected => {
        document.querySelector('#result-2').innerHTML = selected;
    }}
    position="bottom-right"
    trigger={<Button appearance="none" isIconOnly={true}><CaretIcon size="32" /></Button>}
>
    <Item>Coffee</Item>
    <Item>Donuts</Item>
    <Item>Pizza</Item>
    <Item>Cupcakes</Item>
    <Item>Bear tartare</Item>
    <Item>Stringy loins</Item>
</DropMenu>
`}
        </CodeBlock>
    </React.Fragment>
);

export {DropMenuExamples};
