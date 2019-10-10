import React, {Component} from 'react';
import {OverflowMenu, Item} from '@cmds/overflow-menu';
import {Button} from '@cmds/button';
import {CaretIcon} from '@cmds/icon';

const OverflowMenuPreview = () => (
    <React.Fragment>
        <div style={{height: '18rem'}}>
            <OverflowMenu
                id="menu"
                isActive={true}
                onChange={selected => {
                    document.querySelector('#result-2').innerHTML = selected;
                }}
                position="bottom-left"
                trigger={<Button appearance="none" isIconOnly={true}><CaretIcon size="32" /></Button>}
            >
                <Item>Coffee</Item>
                <Item>Donuts</Item>
                <Item>Pizza</Item>
                <Item>Cupcakes</Item>
                <Item>Bear tartare</Item>
                <Item>Stringy loins</Item>
            </OverflowMenu>
        </div>
    </React.Fragment>
);

export {OverflowMenuPreview};
