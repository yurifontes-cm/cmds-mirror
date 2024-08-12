import React, {useState} from 'react';
import classNames from 'classnames';
import {Button} from '@cmds/button';
import {DrinksMenu} from '../src/DrinksMenu';
import {DrinksMenuPanel} from '../src/DrinksMenuPanel';
import {Spacing} from '@cmds/spacing';
import {Input} from '@cmds/input';
import {CogIcon, InfoIcon} from '@cmds/icon';
import {staticExamples} from './StaticExamples';
import {SimpleDrinksMenu} from '../src/SimpleDrinksMenu';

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
        name: 'Size',
        id: 'size',
        type: 'union',
        values: [
            {
                name: 'Small',
                id: 'small-size',
            },
            {
                name: 'Medium',
                id: 'medium-size',
            },
            {
                name: 'Large',
                id: 'large-size',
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
    {
        name: 'Full panel content',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'AI writer',
                id: 'content',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Dark',
                id: 'darkTheme',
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
        size: 'medium-size',
        content: false,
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

    const sizeMap = {
        'large-size': 'large',
        'medium-size': 'medium',
        'small-size': 'small',
    }

    return (
        <div className={classNames({
            'c-preview-dark-mode': exampleState.darkTheme
        })}>
            <DrinksMenu
                size={sizeMap[exampleState.size]}
                id="drinks-menu-example"
                onDrinksMenuChange={(openState) => {
                    console.log('Drinks menu example opened');
                }}
                buttonSlot={showButton[exampleState.button]}
            >
                <DrinksMenuPanel
                    type="primary"
                    heading={exampleState.content ? <React.Fragment><span style={{display: 'flex', alignItems: 'center'}}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" style={{height: '24px', width: '24px'}}>
                        <path fill="#2A2941" d="m14.976 7.565 2.09 2.153L5.157 21.283a1 1 0 0 1-1.414-.021l-.696-.717a1 1 0 0 1 .02-1.415L14.976 7.566Z"/><path stroke="#2A2941" stroke-width=".8" d="M17.693 5.484a.6.6 0 0 1 .849.012l.696.717a.6.6 0 0 1-.012.849l-2.152 2.09-1.533-1.578 2.152-2.09Z"/>
                        <path fill="#2A2941" d="M13.016 4.469a1.455 1.455 0 0 0-1.027.014l-.447.172a.188.188 0 0 1-.253-.188.297.297 0 0 1 .02-.074l.154-.397a1.47 1.47 0 0 0 .017-1.052 49.923 49.923 0 0 1-.167-.408c-.024-.057-.038-.084-.037-.13a.177.177 0 0 1 .202-.172.39.39 0 0 1 .08.027l.323.134c.061.025.124.05.186.068a1.452 1.452 0 0 0 .995-.052l.377-.145c.065-.025.125-.029.184.01.063.04.1.116.084.191a.495.495 0 0 1-.02.062l-.145.376a2.49 2.49 0 0 0-.067.196 1.463 1.463 0 0 0 .05.907c.078.205.128.333.149.385a.183.183 0 0 1-.015.178.18.18 0 0 1-.197.07c-.003-.001-.028-.01-.075-.03-.123-.048-.246-.098-.37-.142ZM16.668 19.43a1.748 1.748 0 0 0-1.234.017c-.18.068-.358.137-.537.207a.226.226 0 0 1-.304-.227c.002-.02.01-.05.025-.089l.183-.477a1.766 1.766 0 0 0 .02-1.265 4.233 4.233 0 0 0-.069-.172 59.242 59.242 0 0 1-.131-.318c-.028-.068-.045-.1-.044-.156a.213.213 0 0 1 .243-.205.47.47 0 0 1 .095.031l.39.162a1.745 1.745 0 0 0 1.418.02c.15-.06.302-.118.453-.176.078-.03.15-.034.221.012.076.049.12.14.102.23a.589.589 0 0 1-.026.075l-.173.451c-.034.088-.061.167-.081.236a1.757 1.757 0 0 0 .06 1.09c.094.246.154.4.18.463a.22.22 0 0 1-.019.214.217.217 0 0 1-.236.083 3.78 3.78 0 0 1-.09-.035c-.149-.058-.296-.118-.446-.172ZM5.934 3.667A2.715 2.715 0 0 0 7.32 5.105l.358.164a.753.753 0 0 1 .19.107.327.327 0 0 1-.095.536c-.14.064-.281.128-.423.191A2.736 2.736 0 0 0 5.908 7.56c-.044.102-.088.204-.13.307a.316.316 0 0 1-.51.11.352.352 0 0 1-.074-.112c-.088-.194-.178-.413-.271-.58A2.702 2.702 0 0 0 3.679 6.13l-.355-.16c-.144-.064-.223-.086-.284-.2a.33.33 0 0 1 .056-.39.378.378 0 0 1 .116-.075c.284-.127.613-.265.886-.457.419-.294.742-.716.94-1.188.055-.134.105-.249.158-.373a.311.311 0 0 1 .548-.053c.014.02.03.053.048.096.046.112.093.22.142.337ZM21.617 11.593c.117.278.325.496.601.624l.156.07a.325.325 0 0 1 .082.047.142.142 0 0 1-.04.233l-.184.083c-.29.13-.5.34-.626.631l-.057.134a.137.137 0 0 1-.22.048.151.151 0 0 1-.033-.049c-.038-.084-.077-.18-.118-.252a1.173 1.173 0 0 0-.54-.5l-.154-.07c-.062-.028-.097-.037-.123-.087a.143.143 0 0 1 .024-.17.166.166 0 0 1 .05-.032c.124-.055.267-.114.385-.198a1.19 1.19 0 0 0 .408-.515c.024-.059.046-.108.069-.162a.135.135 0 0 1 .237-.024.214.214 0 0 1 .021.042c.02.05.04.096.062.147Z"/></svg>
                        <span style={{paddingLeft: '4px'}}>AI Writer </span><span style={{borderRadius: '2px', padding: '4px', fontSize: '12px', fontWeight: '700', marginLeft: '6px', boxShadow: 'inset 0 0 0 1px #000'}}>NEW</span></span></React.Fragment> : 'Assistant'}
                    actions={showActions()}
                >
                    <React.Fragment>
                    {exampleState.content ? <React.Fragment>
                        <div>
                            <div className="content" style={{width: '435px', fontSize: '16px', color: 'rgba(42, 41, 65, 1)', paddingTop: '230px', paddingLeft: '80px'}}>
                                <h2 style={{fontSize: '24px', fontWeight: '500', fontFamily: 'Helvetica Neue', paddingBottom: '24px'}}>How can AI Writer help?</h2>
                                <ul>
                                    <li style={{paddingBottom: '16px'}}>
                                        Write copy from scratch with help of your prompts
                                    </li>
                                    <li style={{paddingBottom: '16px'}}>
                                       Rewrite existing copy based on your requirements
                                    </li>
                                    <li>
                                       Conduct grammar and spelling check on existing copy
                                    </li>
                                </ul>
                            </div>
                            <div className="footer" style={{position: 'absolute', bottom: '0px', left: '0px', padding: '24px', background: '#fff'}}>
                                <Input placeholder="Enter a prompt here" label="Prompt" hideLabel={true} type="text" onChange={() => {}} id="prompt" />
                                <p style={{paddingTop: '24px', fontSize: '14px'}}>
                                    Our AI Writer may display inaccurate or offensive information that doesn’t represent Campaign Monitor’s views. Learn more
                                </p>
                            </div>

                        </div>
                    </React.Fragment>
                    : <React.Fragment>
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
                    </div></React.Fragment>
                    }
                    </React.Fragment>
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
        </div>
    );
}

const simpleControls = [
    {
        name: 'Size',
        id: 'size',
        type: 'union',
        values: [
            {
                name: 'Small',
                id: 'small-size',
            },
            {
                name: 'Medium',
                id: 'medium-size',
            },
            {
                name: 'Large',
                id: 'large-size',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Dark',
                id: 'darkTheme',
            },
        ],
    },
];

const simpleControlSetup = {
    controls: simpleControls,
    defaultState: {
        button: 'default',
        panels: 'one',
        hasInfotip: false,
        size: 'medium-size',
        content: false,
    },
}

const InteractiveSimpleExample = ({controlState: exampleState}) => {

    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={classNames({
            'c-preview-dark-mode': exampleState.darkTheme
        })}>
            <button type="button" onClick={() => setIsOpen(true)}>Trigger one</button>
            <button type="button" onClick={() => setIsOpen(true)}>Trigger two</button>
            <SimpleDrinksMenu size="large" onClose={() => setIsOpen(false)} id="assistant" heading="Assistant" isOpen={isOpen}>
                Hi
            </SimpleDrinksMenu>
        </div>
    )
}

const MultipleInteractiveSimpleExample = () => {
    const [isOneOpen, setIsOneOpen] = useState(false);
    const [isTwoOpen, setIsTwoOpen] = useState(false);

    return (
        <div>
            <button type="button" onClick={() => setIsOneOpen(true)}>Trigger drinks menu one</button>
            <button type="button" onClick={() => setIsTwoOpen(true)}>Trigger drinks menu two</button>
            <SimpleDrinksMenu size="large" onClose={() => setIsOneOpen(false)} id="one" heading="First" isOpen={isOneOpen}>
                Hi from number 1
            </SimpleDrinksMenu>
            <SimpleDrinksMenu size="large" onClose={() => setIsTwoOpen(false)} id="two" heading="Second" isOpen={isTwoOpen}>
                Hi from number 2
            </SimpleDrinksMenu>
        </div>
    )
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    {
        name: 'Simple DrinksMenu',
        category: 'Interactive',
        component: InteractiveSimpleExample,
        controlSetup: simpleControlSetup,
    },
    {
        name: 'Multiple Simple DrinksMenu',
        category: 'Interactive',
        component: MultipleInteractiveSimpleExample,
        controlSetup: simpleControlSetup,
    },
    ...staticExamples,
];

export {examples};
