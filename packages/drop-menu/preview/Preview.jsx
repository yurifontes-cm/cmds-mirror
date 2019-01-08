import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import { DropMenu, Item } from '../src/index.js';
import '@cm-utils/polyfills';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const examples = [
    {
        name: 'Default',
        component: () => (
            <DropMenu isActive={true}
onChange={selected => action(selected)}>
                <Item>Duplicate</Item>
                <Item isDisabled={true}>Move</Item>
                <Item>Click me</Item>
                <Item>Delete</Item>
            </DropMenu>
        )
    },
    {
        name: 'With trigger',
        component: () => (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <DropMenu
                    id="menu-1"
                    onChange={selected => action(selected)}
                    position="bottom-left"
                    trigger={<button>... Bottom Left</button>}>
                    <Item>Duplicate</Item>
                    <Item>Delete</Item>
                </DropMenu>
                <DropMenu
                    id="menu-2"
                    onChange={selected => action(selected)}
                    position="bottom-right"
                    trigger={<button>... Bottom Right</button>}>
                    <Item>Duplicate</Item>
                    <Item>Delete</Item>
                </DropMenu>
                <DropMenu id="menu-3"
onChange={selected => action(selected)}
position="top-right"
trigger={<button>... Top Right</button>}>
                    <Item>Duplicate</Item>
                    <Item>Delete</Item>
                </DropMenu>
                <DropMenu
                    id="menu-4"
                    onChange={selected => action(selected)}
                    position="top-right"
                    trigger={<button>... Top Right 2</button>}>
                    <Item>Delete</Item>
                </DropMenu>
            </div>
        )
    }
];

export { Preview };
