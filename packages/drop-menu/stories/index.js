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
        <DropMenu isOpen={true}>
            <Item>Duplicate</Item>
            <Item isDisabled={true}>Move</Item>
            <Item isHidden={true}>Hide me</Item>
            <Item>Delete</Item>
        </DropMenu>
    ))
    .add('with toggle', () => (
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <DropMenu id="menu-1"
                onChanged={selected => action(selected)}
                position="bottom-left"
                toggle={<button>... Bottom Left</button>}>
                <Item>Duplicate</Item>
                <Item>Delete</Item>
            </DropMenu>
            <DropMenu
                id="menu-2"
                onChanged={selected => action(selected)}
                position="bottom-right"
                toggle={<button>... Bottom Right</button>}
            >
                <Item>Duplicate</Item>
                <Item>Delete</Item>
            </DropMenu>
            <DropMenu id="menu-3"
                onChanged={selected => action(selected)}
                position="top-right"
                toggle={<button>... Top Right</button>}>
                <Item>Duplicate</Item>
                <Item>Delete</Item>
            </DropMenu>
        </div>
    ));
