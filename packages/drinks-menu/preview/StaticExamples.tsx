import React from 'react';
import {Button} from '@cmds/button';
import {DrinksMenu} from '../src/DrinksMenu';
import {DrinksMenuPanel} from '../src/DrinksMenuPanel';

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
};

const DrinksMenuExample = () => (
    <DrinksMenu
        id="example"
        onDrinksMenuChange={(openState) => {
            console.log({openState});
        }}
        buttonSlot={
            <Button id="heini" appearance="secondary">
                crowdin’ my icebox
            </Button>
        }>
        <div className="c-drinks-menu-preview-suggestions">
            <DrinksMenuPanel
                closeButtonTooltipText="Close"
                type="primary"
                heading="Assistant"
                actions={[{controlsPanelKey: 'settings', PanelIcon: <CogIcon />}]}>
                <div style={{fontSize: '2rem'}}>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🧃</div>
                        <div>juice</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🧉</div>
                        <div>maté</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🥃</div>
                        <div>scotch</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🥛</div>
                        <div>milk</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🥤</div>
                        <div>soda</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍾</div>
                        <div>champagne</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍵</div>
                        <div>matcha latte</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍶</div>
                        <div>sake</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍷</div>
                        <div>pinot noir</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍸</div>
                        <div>vodka martini</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍹</div>
                        <div>tropical mocktail</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍺</div>
                        <div>500 calories of yeast</div>
                    </div>

                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>☕️</div>
                        <div>coffee</div>
                        <div hidden>
                            <button className="js-no-focus" type="button">
                                dont focus me
                            </button>
                        </div>
                    </div>

                    <div>
                        <button className="js-focus" type="button">
                            please focus me
                        </button>
                    </div>
                </div>
            </DrinksMenuPanel>
        </div>
        <div className="c-drinks-menu-preview-settings">
            <DrinksMenuPanel panelKey="settings" type="secondary" heading="Assistant settings">
                <p>Choose what aspects you want help reviewing in all your campaigns.</p>
                <p>Hello!</p>
                <div style={{display: 'flex'}}>
                    <div style={{marginRight: '4px', width: '50px'}}>☕️</div>
                    <div>coffee</div>
                    <div hidden>
                        <button className="js-no-focus" type="button">
                            dont focus me
                        </button>
                    </div>
                </div>
                <div>
                    <a href="#wat">anchor anchor</a>
                </div>
                <div>
                    <button className="js-focus" type="button">
                        please focus me
                    </button>
                </div>
            </DrinksMenuPanel>
        </div>
    </DrinksMenu>
);

const DrinksMenuExampleCustomButton = () => (
    <DrinksMenu
        id="custom-button"
        onDrinksMenuChange={(openState) => {
            console.log({openState});
        }}
        buttonSlot={
            <button style={{border: '1px solid #ddd', padding: '1rem'}} type="button">
                Wat
            </button>
        }>
        <div className="c-drinks-menu-preview-suggestions">
            <DrinksMenuPanel
                type="primary"
                heading="Assistant"
                actions={[{controlsPanelKey: 'settings', PanelIcon: <CogIcon />}]}>
                <div style={{fontSize: '2rem'}}>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🧃</div>
                        <div>
                            juice <button type="button">Click</button>
                        </div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🧉</div>
                        <div>maté</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🥃</div>
                        <div>scotch</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🥛</div>
                        <div>milk</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🥤</div>
                        <div>soda</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍾</div>
                        <div>champagne</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍵</div>
                        <div>matcha latte</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍶</div>
                        <div>sake</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍷</div>
                        <div>pinot noir</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍸</div>
                        <div>vodka martini</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍹</div>
                        <div>tropical mocktail</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍺</div>
                        <div>500 calories of yeast</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>☕️</div>
                        <div>coffee </div>
                    </div>
                </div>
                <p>
                    Hello! <a href="#">HTML4</a>
                </p>
            </DrinksMenuPanel>
        </div>
        <div className="c-drinks-menu-preview-settings">
            <DrinksMenuPanel panelKey="settings" type="secondary" heading="Assistant settings">
                <p>Choose what aspects you want help reviewing in all your campaigns.</p>

                <button type="button">sup</button>
                <p>
                    Hello! <a href="#">HTML4</a>
                </p>
            </DrinksMenuPanel>
        </div>
    </DrinksMenu>
);

const DrinksMenuOnLoad = () => (
    <DrinksMenu
        isOpenOnLoad={true}
        id="custom-button"
        onDrinksMenuChange={(openState) => {
            console.log({openState});
        }}
        buttonSlot={
            <button style={{border: '1px solid #ddd', padding: '1rem'}} type="button">
                Wat
            </button>
        }>
        <div className="c-drinks-menu-preview-suggestions">
            <DrinksMenuPanel
                type="primary"
                heading="Assistant"
                actions={[{controlsPanelKey: 'settings', PanelIcon: <CogIcon />}]}>
                <div style={{fontSize: '2rem'}}>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🧃</div>
                        <div>
                            juice <button type="button">Click</button>
                        </div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🧉</div>
                        <div>maté</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🥃</div>
                        <div>scotch</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🥛</div>
                        <div>milk</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🥤</div>
                        <div>soda</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍾</div>
                        <div>champagne</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍵</div>
                        <div>matcha latte</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍶</div>
                        <div>sake</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍷</div>
                        <div>pinot noir</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍸</div>
                        <div>vodka martini</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍹</div>
                        <div>tropical mocktail</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>🍺</div>
                        <div>500 calories of yeast</div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginRight: '4px', width: '50px'}}>☕️</div>
                        <div>coffee </div>
                    </div>
                </div>
                <p>
                    Hello! <a href="#">HTML4</a>
                </p>
            </DrinksMenuPanel>
        </div>
        <div className="c-drinks-menu-preview-settings">
            <DrinksMenuPanel panelKey="settings" type="secondary" heading="Assistant settings">
                <p>Choose what aspects you want help reviewing in all your campaigns.</p>

                <button type="button">sup</button>
                <p>
                    Hello! <a href="#">HTML4</a>
                </p>
            </DrinksMenuPanel>
        </div>
    </DrinksMenu>
);

export const staticExamples = [
    {
        name: 'Drinks menu',
        category: 'Default',
        component: DrinksMenuExample,
    },
    {
        name: 'Custom button',
        category: 'Trigger',
        component: DrinksMenuExampleCustomButton,
    },
    {
        name: 'Open on load',
        category: 'Trigger',
        component: DrinksMenuOnLoad,
    },
];
