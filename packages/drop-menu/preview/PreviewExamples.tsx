import React, {Component} from 'react';
import {DropMenu, Item} from '../src';



const examples = [
    {
        name: 'Default',
        component: () => (
            <DropMenu id="yup" isActive={true} onChange={selected => console.log(selected)}>
                <Item>Duplicate</Item>
                <Item>Move</Item>
                <Item>Click me</Item>
                <Item>Delete</Item>
            </DropMenu>
        )
    },
    {
        name: 'With trigger',
        component: () => (
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                <DropMenu
                    id="menu-1"
                    onChange={selected => console.log(selected)}
                    position="bottom-left"
                    trigger={<button>... Bottom Left</button>}
                >
                    <Item>Duplicate</Item>
                    <Item>Delete</Item>
                </DropMenu>
                <DropMenu
                    id="menu-2"
                    onChange={selected => console.log(selected)}
                    position="bottom-right"
                    trigger={<button>... Bottom Right</button>}
                >
                    <Item>Duplicate</Item>
                    <Item>Delete</Item>
                </DropMenu>
                <DropMenu
                    id="menu-3"
                    onChange={selected => console.log(selected)}
                    position="top-right"
                    trigger={<button>... Top Right</button>}
                >
                    <Item>Duplicate</Item>
                    <Item>Delete</Item>
                </DropMenu>
                <DropMenu
                    id="menu-4"
                    onChange={selected => console.log(selected)}
                    position="top-right"
                    trigger={<button>... Top Right 2</button>}
                >
                    <Item>Delete</Item>
                </DropMenu>
            </div>
        )
    }
];

export {examples};
