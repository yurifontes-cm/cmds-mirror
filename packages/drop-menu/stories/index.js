import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {DropMenu, Item} from '../src/index.js';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('DropMenu', module)
    .add('default', () => (
        <DropMenu isActive={true}
            onChange={selected => action(selected)}>
            <Item>Duplicate</Item>
            <Item isDisabled={true}>Move</Item>
            <Item>Click me</Item>
            <Item>Delete</Item>
        </DropMenu>
    ))
    .add('with trigger', () => (
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <DropMenu id="menu-1"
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
                trigger={<button>... Bottom Right</button>}
            >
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
            <DropMenu id="menu-4"
                onChange={selected => action(selected)}
                position="top-right"
                trigger={<button>... Top Right 2</button>}>
                <Item>Delete</Item>
            </DropMenu>
        </div>
    ));
