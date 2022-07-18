import React from 'react';
import {Button} from '@cmds/button';
import {DrinksMenu} from '../src/DrinksMenu';
import {DrinksMenuPanel} from '../src/DrinksMenuPanel';
import {Spacing} from '@cmds/spacing';
import {Tooltip} from '@cmds/tooltip';
import {CogIcon, InfoIcon} from '@cmds/icon';
import {staticExamples} from './StaticExamples';

const controls = [
    {
        name: 'Button',
        id: 'button',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Custom',
                id: 'custom',
            },
        ],
    },
    {
        name: 'Number of panels',
        id: 'panels',
        type: 'union',
        values: [
            {
                name: '1',
                id: 'one',
                default: true,
            },
            {
                name: '2',
                id: 'two',
            },
            {
                name: '3',
                id: 'three',
            },
        ],
    },
];


const controlSetup = {
    controls,
    defaultState: {
        button: 'default',
        panels: 'one',
        hasInfotip: false,
    },
}

const InteractiveExample = ({controlState: exampleState}) => {
    const showButton = {
        'default': <Button id="assistant" appearance="secondary">🛎 Open Assistant example</Button>,
        'custom':
            <button style={{border: '1px solid #ddd', padding: '1rem'}} type="button">
                Wat
            </button>,
    }

    const showActions = () => {
        if (exampleState.panels === 'two') {
            return [{controlsPanelKey: 'settings', PanelIcon: <CogIcon size="20" />, infotipText: 'Settings'}]
        }
        if (exampleState.panels === 'three') {
            return [
                {controlsPanelKey: 'info', PanelIcon: <InfoIcon size="20" />, ariaLabel: 'Information', infotipText: 'Have fun'},
                {controlsPanelKey: 'settings', PanelIcon: <CogIcon size="20" />, ariaLabel: 'Assistant settings', infotipText: 'Settings'},
            ]
        }
    }

    return (
        <React.Fragment>
            <DrinksMenu
                id="drinks-menu-example"
                onDrinksMenuChange={(openState) => {
                    console.log('Drinks menu example opened');
                }}
                buttonSlot={showButton[exampleState.button]}
            >
                <DrinksMenuPanel
                    type="primary"
                    heading="Assistant"
                    actions={showActions()}
                >
                    <Spacing bottom="small">
                        <h3 className="cmds-typography-subtitle">1 issue</h3>
                    </Spacing>
                    <div className="c-suggestion-item c-suggestion-item--issue">
                        <div className="c-suggestion-item__inner">
                            <div className="c-suggestion-item__indicator"></div>
                            <div className="c-suggestion-item__content">
                                <div className="c-suggestion-item__label cmds-typography-mini">Design</div>
                                <h3 className="c-suggestion-item__title">The countdown timer has expired</h3>
                            </div>
                        </div>
                    </div>
                </DrinksMenuPanel>
                {(exampleState.panels === 'two' || exampleState.panels === 'three') && (
                    <DrinksMenuPanel panelKey="settings" type="secondary" heading="Assistant settings">
                        <p>Choose what aspects you want help reviewing in all your campaigns.</p>
                    </DrinksMenuPanel>
                )}
                {exampleState.panels === 'three' && (
                    <DrinksMenuPanel panelKey="info" type="secondary" heading="Information">
                        <p>💺 hello</p>
                    </DrinksMenuPanel>
                )}
            </DrinksMenu>
        </React.Fragment>
    );
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    ...staticExamples,
];

export {examples};
