import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {DrinksMenu, DrinksMenuPanel} from '@cmds/drinks-menu';
import {Button} from '@cmds/button';
import {CogIcon} from './CogIcon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {Spacing} from '@cmds/spacing';
import './DrinksMenuPreview.scss';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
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
        ],
    },
];

const DrinksMenuExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        panels: 'one',
    });

    useEffect(() => {
        const queryProps = getPropsFromQueryString();
        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];
            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: [],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <React.Fragment>
                                <DrinksMenu
                                    id="drinks-menu-example"
                                    onDrinksMenuChange={(openState) => {
                                        console.log('Drinks menu example opened');
                                    }}
                                    buttonSlot={
                                        <Button id="assistant" appearance="secondary">
                                            🛎 Open Assistant example
                                        </Button>
                                    }>
                                    <DrinksMenuPanel
                                        type="primary"
                                        heading="Assistant"
                                        actions={
                                            exampleState.panels === 'two' && [
                                                {controlsPanelKey: 'settings', PanelIcon: <CogIcon />},
                                            ]
                                        }>
                                        <Spacing bottom="small">
                                            <h3 className="cmds-typography-subtitle">1 issue</h3>
                                        </Spacing>
                                        <div className="c-suggestion-item c-suggestion-item--issue">
                                            <div className="c-suggestion-item__inner">
                                                <div className="c-suggestion-item__indicator"></div>
                                                <div className="c-suggestion-item__content">
                                                    <div className="c-suggestion-item__label cmds-typography-mini">
                                                        Design
                                                    </div>
                                                    <h3 className="c-suggestion-item__title">
                                                        The countdown timer has expired
                                                    </h3>
                                                </div>
                                            </div>
                                        </div>
                                    </DrinksMenuPanel>
                                    {exampleState.panels === 'two' && (
                                        <DrinksMenuPanel
                                            panelKey="settings"
                                            type="secondary"
                                            heading="Assistant settings">
                                            <p>Choose what aspects you want help reviewing in all your campaigns.</p>
                                        </DrinksMenuPanel>
                                    )}
                                </DrinksMenu>
                            </React.Fragment>
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                name="DrinksMenu"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={[]}
                mappedOptions={{}}
                overrideOutput={`
import React, {useState} from 'react';
import {DrinksMenuPanel, DrinksMenu} from '@cmds/drinks-menu';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';

const Example = () => {
    return (
        <DrinksMenu
            id="drinks-menu-example"
            onDrinksMenuChange={(openState) => {
                console.log('Drinks menu example opened');
            }}
            buttonSlot={
                <Button id="assistant" appearance="secondary">🛎 Open Assistant example</Button>
            }
        >
            <DrinksMenuPanel
                type="primary"
                heading="Assistant" ${
                    exampleState.panels === 'two'
                        ? `
                actions={[{controlsPanelKey: 'settings', PanelIcon:
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <defs />
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
                </svg>}]}`
                        : ''
                }
            >
                <Spacing bottom="small">
                    <h3 className="cmds-typography-subtitle">1 issue</h3>
                </Spacing>
                <div className="c-suggestion-item">
                    <div className="c-suggestion-item__inner">
                        <h3 className="c-suggestion-item__title">The countdown timer has expired.</h3>
                    </div>
                </div>
            </DrinksMenuPanel>${
                exampleState.panels === 'two'
                    ? `
            <DrinksMenuPanel
                panelKey="settings"
                type="secondary"
                heading="Assistant settings"
            >
                <p>Choose what aspects you want help reviewing in all your campaigns.</p>
            </DrinksMenuPanel>`
                    : ''
            }
        </DrinksMenu>
    );
}

export {Example};
`}
            />
        </div>
    );
};

export {DrinksMenuExamples};
