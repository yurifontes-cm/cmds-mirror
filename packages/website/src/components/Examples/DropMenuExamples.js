import React from 'react';
import {DropMenu, Item} from '@cmds/drop-menu';
import {CodeBlock} from '~components/CodeBlock';

const ExampleExcerpt = `<div>
        <DropMenu
            id="menu-1"
            onChange={selected => {
                document.querySelector('#result-1').innerHTML = selected;
            }}
            position="bottom-left"
            trigger={<button>...</button>}
        >
            <Item>Duplicate</Item>
            <Item>Delete</Item>
        </DropMenu>
        <div
            id="result-1"
            style={{width: 150, borderRadius: 3, border: '1px solid #ddd', textAlign: 'center', padding: 4, margin: '25px 0'}}
        >
            Click above
        </div>
        <DropMenu
            id="menu-2"
            onChange={selected => {
                document.querySelector('#result-2').innerHTML = selected;
            }}
            position="bottom-right"
            trigger={<button>...</button>}
        >
            <Item>Coffee</Item>
            <Item>Donuts</Item>
            <Item>Pizza</Item>
            <Item>Cupcakes</Item>
            <Item>Bear tartare</Item>
            <Item>Stringy loins</Item>
        </DropMenu>
        <div
            id="result-2"
            style={{width: 150, borderRadius: 3, border: '1px solid #ddd', textAlign: 'center', padding: 4, margin: '25px 0'}}
        >
            Click above
        </div>
    </div>
);`;

const DropMenuExamples = () => (
    <div>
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
                    <CodeBlock>{ExampleExcerpt}</CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <DropMenu
                        id="menu-1"
                        onChange={selected => {
                            document.querySelector('#result-1').innerHTML = selected;
                        }}
                        position="bottom-left"
                        trigger={<button>...</button>}
                    >
                        <Item>Duplicate</Item>
                        <Item>Delete</Item>
                    </DropMenu>
                    <div
                        id="result-1"
                        style={{
                            width: 150,
                            borderRadius: 3,
                            border: '1px solid #ddd',
                            textAlign: 'center',
                            padding: 4,
                            margin: '25px 0',
                        }}
                    >
                        Click above
                    </div>
                    <DropMenu
                        id="menu-2"
                        onChange={selected => {
                            document.querySelector('#result-2').innerHTML = selected;
                        }}
                        position="bottom-right"
                        trigger={<button>...</button>}
                    >
                        <Item>Coffee</Item>
                        <Item>Donuts</Item>
                        <Item>Pizza</Item>
                        <Item>Cupcakes</Item>
                        <Item>Bear tartare</Item>
                        <Item>Stringy loins</Item>
                    </DropMenu>
                    <div
                        id="result-2"
                        style={{
                            width: 150,
                            borderRadius: 3,
                            border: '1px solid #ddd',
                            textAlign: 'center',
                            padding: 4,
                            margin: '25px 0',
                        }}
                    >
                        Click above
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export {DropMenuExamples};
