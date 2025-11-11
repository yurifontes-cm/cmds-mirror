import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {DrinksMenu, DrinksMenuPanel, SimpleDrinksMenu} from '@cmds/drinks-menu';
import {Button} from '@cmds/button';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ModalPortal} from '../../../components/ModalPortal';
import {CogIcon} from '@cmds/icon';
import {Spacing} from '@cmds/spacing';
import './DrinksMenuPreview.scss';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Component',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'DrinksMenu',
                id: 'drinksmenu',
            },
            {
                name: 'SimpleDrinksMenu',
                id: 'simpledrinksmenu',
            },
        ],
    },
    {
        name: 'Number of panels',
        id: 'panels',
        type: 'union',
        viewCategories: ['drinksmenu'],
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
    {
        name: 'Size',
        id: 'size',
        type: 'union',
        viewCategories: ['simpledrinksmenu'],
        values: [
            {
                name: 'Small',
                id: 'small',
            },
            {
                name: 'Medium',
                id: 'medium',
            },
            {
                name: 'Large',
                id: 'large',
            },
            {
                name: 'Half',
                id: 'half',
            },
        ],
    },
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        viewCategories: ['simpledrinksmenu'],
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Persistent',
                id: 'persistent',
            },
        ],
    },
];

const DrinksMenuExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        panels: 'one',
        viewCategory: 'drinksmenu',
        size: 'medium',
        type: 'default',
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

    const [isOpen, setIsOpen] = useState(false);

    const drinksMenuCodeOutput = `
    import React, {useState} from 'react';
    import {DrinksMenuPanel, DrinksMenu} from '@cmds/drinks-menu';
    import {Spacing} from '@cmds/spacing';
    import {Button} from '@cmds/button';
    import {CogIcon} from '@cmds/icon';
    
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
                    actions={[{controlsPanelKey: 'settings', PanelIcon: <CogIcon size="20" />, infotipText: 'Settings'}]}`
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
    `;

    const simpleDrinksMenuCodeOutput = `
    import React, {useState} from 'react';
    import {SimpleDrinksMenu} from '@cmds/drinks-menu';

    const Example = () => {

        const [isOpen, setIsOpen] = useState(false);
        return (
            <React.Fragment>

                <button type="button" onClick={() => setIsOpen(true)}>Example trigger</button>

                <SimpleDrinksMenu 
                    size="${exampleState.size}"
                    type="${exampleState.type}"
                    onClose={() => setIsOpen(false)} 
                    id="ai-writer" 
                    heading="AI Writer" 
                    isOpen={isOpen}>
                    Hi, this is an example
                </SimpleDrinksMenu>
    
            </React.Fragment>
        );
    };
    
    export {Example};`;


    const viewCategoryCodeOutput = {
        drinksmenu: drinksMenuCodeOutput,
        simpledrinksmenu: simpleDrinksMenuCodeOutput,
    }

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <React.Fragment>
                                {exampleState.viewCategory === 'drinksmenu'
                                ? <DrinksMenu
                                        id="drinks-menu-example"
                                        onDrinksMenuChange={(openState) => {
                                        console.log('Drinks menu example opened');
                                    }}
                                        buttonSlot={
                                        <Button id="assistant" appearance="secondary">
                                            🛎 Open Assistant example
                                        </Button>
                                    }>
                                    <ModalPortal>
                                    <DrinksMenuPanel
                                        type="primary"
                                        heading="Assistant"
                                        actions={
                                            exampleState.panels === 'two' && [
                                                {controlsPanelKey: 'settings', PanelIcon: <CogIcon stroke="currentColor" size="20" />, infotipText: 'Settings'},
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
                                    </ModalPortal>
                                </DrinksMenu>
                                    : <div className="l-simple-drinks-menu-layout">
                                    <p>The Simple drinks menu is managed by state rather than context and does not require a button to be passed in to trigger.</p>
                                        <button className="c-drinks-menu-trigger-button" type="button" onClick={() => setIsOpen(true)}>Trigger one</button>
                                        <button className="c-drinks-menu-trigger-button" type="button" onClick={() => setIsOpen(true)}>Trigger two</button>
                                        <ModalPortal><SimpleDrinksMenu size={exampleState.size} type={exampleState.type} onClose={() => setIsOpen(false)} id="assistant" heading="AI Writer" isOpen={isOpen}>
                                        Hi, this is an example
                                        </SimpleDrinksMenu></ModalPortal>
                                </div>}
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
                overrideOutput={viewCategoryCodeOutput[exampleState.viewCategory]}
            />
        </div>
    );
};

export {DrinksMenuExamples};
