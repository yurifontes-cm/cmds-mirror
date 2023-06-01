import React, {Component, useState} from 'react';
import {OverflowMenu, OverflowMenuItem} from '../src';
import {OverflowMenuNew} from '../src/OverflowMenuNew';
import {SearchIcon} from '@cmds/icon';
import {staticExamples} from './StaticExamples';
import classNames from 'classnames';

const Items = (exampleState) => {
    return (
        <React.Fragment>
            <OverflowMenuItem id="example-item-1" onClick={() => console.log('Duplicate')}>
                Duplicate
            </OverflowMenuItem>
            <OverflowMenuItem
                id="example-item-2"
                hasDivider={exampleState.hasDivider}
                onClick={() => console.log('Rename')}
                isDisabled={exampleState.hasDisabledAction}>
                Rename
            </OverflowMenuItem>
            <OverflowMenuItem
                id="example-item-3"
                isDestructiveAction={true}
                onClick={() => console.log('Delete!')}>
                Delete
            </OverflowMenuItem>
        </React.Fragment>
    )
}

const BigItems = (exampleState) => {
    return (
        <React.Fragment>
            <OverflowMenuItem id="example-item-1" onClick={() => console.log('Duplicate')}>
                Duplicate
            </OverflowMenuItem>
            <OverflowMenuItem
                id="example-item-2"
                hasDivider={exampleState.hasDivider}
                onClick={() => console.log('Rename')}
                isDisabled={exampleState.hasDisabledAction}>
                Rename
            </OverflowMenuItem>
            <OverflowMenuItem
                id="example-item-3"
                isDestructiveAction={true}
                onClick={() => console.log('Delete!')}>
                Delete
            </OverflowMenuItem>
            <OverflowMenuItem id="example-item-4" onClick={() => console.log('Duplicate')}>
                Duplicate
            </OverflowMenuItem>
            <OverflowMenuItem
                id="example-item-5"
                hasDivider={exampleState.hasDivider}
                onClick={() => console.log('Rename')}
                isDisabled={exampleState.hasDisabledAction}>
                Rename
            </OverflowMenuItem>
            <OverflowMenuItem
                id="example-item-6"
                isDestructiveAction={true}
                onClick={() => console.log('Delete!')}>
                Delete
            </OverflowMenuItem>
            <OverflowMenuItem id="example-item-7" onClick={() => console.log('Duplicate')}>
                Duplicate
            </OverflowMenuItem>
            <OverflowMenuItem
                id="example-item-8"
                hasDivider={exampleState.hasDivider}
                onClick={() => console.log('Rename')}
                isDisabled={exampleState.hasDisabledAction}>
                Rename
            </OverflowMenuItem>
            <OverflowMenuItem
                id="example-item-9"
                isDestructiveAction={true}
                onClick={() => console.log('Delete!')}>
                Delete
            </OverflowMenuItem>
            <OverflowMenuItem
                id="example-item-10"
                hasDivider={exampleState.hasDivider}
                onClick={() => console.log('Rename')}
                isDisabled={exampleState.hasDisabledAction}>
                Rename
            </OverflowMenuItem>
            <OverflowMenuItem
                id="example-item-11"
                hasDivider={exampleState.hasDivider}
                onClick={() => console.log('Rename')}
                isDisabled={exampleState.hasDisabledAction}>
                Rename
            </OverflowMenuItem>
        </React.Fragment>
    )
}


const InteractiveExample = ({controlState: exampleState}) => {
    const showMenu = (
        <OverflowMenuNew
            onOpen={() => {
                console.log('i opened')
            }}
            onClose={() => {
                console.log('i closed')
            }}
            id="example-overflow-menu"
            {...{
                isActive: exampleState.isActive,
                position: exampleState.position,
                minWidth: exampleState.minWidth !== 'default' ? exampleState.minWidth : undefined,
            }} buttonSlot={exampleState.hasCustomTrigger ? <button><span style={{display: 'flex', gap: '8px'}}>Search <SearchIcon size="16" /></span></button> : undefined}>
            {exampleState.isLinkNewWindow ? (
                <React.Fragment>
                    <OverflowMenuItem
                        id="example-item-1"
                        href="https://campaignmonitor.com/"
                        isLinkNewWindow={true}
                        isDisabled={exampleState.hasDisabledAction}>
                        Campaign Monitor
                    </OverflowMenuItem>
                    <OverflowMenuItem
                        id="example-item-2"
                        href="https://cmds.campmon.com/"
                        isLinkNewWindow={true}>
                        CMDS docs
                    </OverflowMenuItem>
                </React.Fragment>
            ) : (
                <React.Fragment>
                    {exampleState.hasBigList ? <BigItems exampleState={exampleState} /> : <Items exampleState={exampleState} />}
                </React.Fragment>
            )}
        </OverflowMenuNew>
    );

    return (
       <div
           className={classNames({
            [`viewport-vertical`]: exampleState[`viewport-vertical`],
            [`viewport-horizontal`]: exampleState[`viewport-horizontal`],
        })}>
        <div style={{backgroundColor: 'pink'}}>
            {exampleState.hasContainingElementWidth
                ? <div style={{width: '25px'}}>
                    {showMenu}
                </div> : showMenu}
        </div>
        </div>
    )
}

const controls = [
    {
        name: 'Menu position',
        id: 'position',
        type: 'select',
        values: [
            {
                name: 'Bottom center',
                id: 'bottom-center',
            },
            {
                name: 'Bottom left (default)',
                id: 'bottom-left',
            },
            {
                name: 'Bottom right',
                id: 'bottom-right',
            },
            {
                name: 'Middle left',
                id: 'right-middle',
            },
            {
                name: 'Middle right',
                id: 'left-middle',
            },
            {
                name: 'Top center',
                id: 'top-center',
            },
            {
                name: 'Top right',
                id: 'top-right',
            },
        ],
    },
    {
        name: 'Menu minimum width',
        id: 'minWidth',
        type: 'union',
        values: [
            {
                name: 'Default (255px)',
                id: 'default',
            },
            {
                name: '20rem',
                id: '20rem',
            },
            {
                name: '30vw',
                id: '30vw',
            },
            {
                name: 'Auto',
                id: 'auto',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Divider after a menu item',
                id: 'hasDivider',
                disableRule: (exampleState: any) => {
                    return exampleState.isLinkNewWindow === true;
                },
            },
            {
                name: 'With links opening new window',
                id: 'isLinkNewWindow',
                disableRule: (exampleState: any) => {
                    return exampleState.hasDivider === true;
                },
            },
            {
                name: 'Custom trigger',
                id: 'hasCustomTrigger',
            },
            {
                name: 'Disabled action',
                id: 'hasDisabledAction',
            },
            {
                name: 'Destructive action',
                id: 'hasDestructiveAction',
            },
            {
                name: 'Big list',
                id: 'hasBigList',
            },
        ],
    },
    {
        name: 'Preview only',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Keep menu open',
                id: 'isActive',
            },
            {
                name: 'Wrapper squash test',
                id: 'hasContainingElementWidth',
            },
            {
                name: 'Viewport vertical',
                id: 'viewport-vertical',
            },
            {
                name: 'Viewport horizontal',
                id: 'viewport-horizontal',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        position: 'bottom-left',
        isActive: false,
        hasCustomTrigger: false,
        minWidth: 'default',
        offsetHorizontal: 0,
        offsetVertical: 0,
        'viewport-vertical': false,
        'viewport-horizontal': false,
    },
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
   ...staticExamples,
];

export {examples};
