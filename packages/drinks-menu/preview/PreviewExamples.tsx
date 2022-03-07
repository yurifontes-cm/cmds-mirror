import React from 'react';
import {Button} from '@cmds/button';
import {DrinksMenu} from '../src/DrinksMenu';
import {DrinksMenuPanel} from '../src/DrinksMenuPanel';
import {Spacing} from '@cmds/spacing';
import {Tooltip} from '@cmds/tooltip';
import {InfoIcon} from '@cmds/icon';
import {staticExamples} from './StaticExamples';

const CogIcon = () => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
    );
}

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
            return [{controlsPanelKey: 'settings', PanelIcon: <CogIcon />, infotipText: 'Settings'}]
        }
        if (exampleState.panels === 'three') {
            return [
                {controlsPanelKey: 'info', PanelIcon: <InfoIcon size="base" />, ariaLabel: 'Information', infotipText: 'Have fun'},
                {controlsPanelKey: 'settings', PanelIcon: <CogIcon />, ariaLabel: 'Assistant settings', infotipText: 'Settings'},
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
