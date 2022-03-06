import React, {Component} from 'react';
import {render, screen, fireEvent, prettyDOM} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {DrinksMenu, DrinksMenuPanel} from './index';

/**
 * 1. Clicking the trigger, opens the main panel.
 * 2. Clicking the close closes all panels.
 * 3. Should render the actions into the panel.
 * 4. Clicking an icon opens the correct panel.
 * 5. Clicking the close in a secondary closes the panel.
 * 6. Clicking the back button it goes back to the primary panel.
 * 7. onDrinksMenuChange should emit the correct response when changing the state of the panel
 */

describe('DrinksMenu', () => {

    it('should render', () => {
        const {container} = render(<DrinksMenu buttonSlot={<button>Hi</button>} id="drinks-menu">
            <DrinksMenuPanel
                type="primary"
                heading="Assistant"
            >
                <div>woo</div>
            </DrinksMenuPanel>
        </DrinksMenu>);

        expect(container).toBeTruthy();
    });

    it('should open on load when the property isOpenOnLoad is passed', () => {
        const menuCallback = jest.fn();

        // this drinks menu change call back is not working as it should. It is firing once with false.
        const {container} = render(<DrinksMenu isOpenOnLoad={true} onDrinksMenuChange={menuCallback} buttonSlot={<button>Hi</button>} id="test1">
            <DrinksMenuPanel
                type="primary"
                heading="Assistant"
            >
                <div>woo</div>
            </DrinksMenuPanel>
        </DrinksMenu>);

        expect(menuCallback).toHaveBeenCalled();

        expect(container.querySelector('.qa-drinks-menu-test1.is-open')).toBeTruthy();

    });

    it('should open the panel if you click the trigger.', () => {

        const menuCallback = jest.fn();

        // this drinks menu change call back is not working as it should. It is firing once with false.
        const {container} = render(<DrinksMenu onDrinksMenuChange={menuCallback} buttonSlot={<button>Hi</button>} id="test">
            <DrinksMenuPanel
                type="primary"
                heading="Assistant"
            >
                <div>woo</div>
            </DrinksMenuPanel>
        </DrinksMenu>);

        const panelContainer = container.querySelector('.qa-drinks-menu-test');

        const panelButton = panelContainer.querySelector('button');

        userEvent.click(panelButton);

        // should this be called with true or false?!?
        expect(menuCallback).toHaveBeenCalled();

        expect(container.querySelector('.qa-drinks-menu-test.is-open')).toBeTruthy();

    });

    it('should close the panel if you click the close button.', () => {
        const menuCallback = jest.fn();

        const {container} = render(<DrinksMenu onDrinksMenuChange={menuCallback} buttonSlot={<button>Hi</button>} id="test">
            <DrinksMenuPanel
                type="primary"
                heading="Assistant"
            >
                <div>woo</div>
            </DrinksMenuPanel>
        </DrinksMenu>);

        const panelContainer = container.querySelector('.qa-drinks-menu-test');

        const panelButton = panelContainer.querySelector('button');

        userEvent.click(panelButton);

        // should this be called with true or false?!?
        expect(menuCallback).toHaveBeenCalled();

        expect(container.querySelector('.qa-drinks-menu-test.is-open')).toBeTruthy();

        const openPanel = container.querySelector('.qa-drinks-menu-test-panel-primary');

        const closeButton = openPanel.querySelector('.qa-drinks-menu-close-button');

        userEvent.click(closeButton);

        expect(container.querySelector('.qa-drinks-menu-test.is-open')).toBeFalsy();
    });

    it('should render the actions into the panel.', () => {
        const menuCallback = jest.fn();

        const {container} = render(<DrinksMenu onDrinksMenuChange={menuCallback} buttonSlot={<button>Hi</button>} id="test">
            <DrinksMenuPanel
                actions={[
                    {
                        PanelIcon: <span className="qa-panel-icon">yep</span>,
                        controlsPanelKey: 'settings',
                    },
                ]}
                type="primary"
                heading="Assistant"
            >
                <div>woo</div>
            </DrinksMenuPanel>
        </DrinksMenu>);

        expect(container.querySelector('.qa-panel-icon')).toBeTruthy();
    });

    it('should render the actions with infotips into the panel.', () => {
        const menuCallback = jest.fn();

        const {container} = render(
            <DrinksMenu onDrinksMenuChange={menuCallback} buttonSlot={<button>Hi</button>} id="test">
                <DrinksMenuPanel
                    actions={[
                        {
                            PanelIcon: <span className="qa-panel-icon">yep</span>,
                            controlsPanelKey: 'settings',
                            infotipText: 'Settings',
                        },
                        {
                            PanelIcon: <span className="qa-panel-icon">nope</span>,
                            controlsPanelKey: 'information',
                            infotipText: 'Information',
                        },
                    ]}
                    type="primary"
                    heading="Assistant"
                >
                    <div>woo</div>
                </DrinksMenuPanel>
            </DrinksMenu>
            );

        expect(container.querySelector('.qa-panel-icon')).toBeTruthy();
        expect(container.querySelectorAll('.qa-panel-icon').length).toEqual(2);
        expect(container.querySelector('.qa-tooltip-drinks-menu-panel-icon-0-tip')).toBeTruthy();
        expect(container.querySelector('.qa-tooltip-drinks-menu-panel-icon-0-tip')).toHaveTextContent('Settings');
        expect(container.querySelector('.qa-tooltip-drinks-menu-panel-icon-1-tip')).toBeTruthy();
        expect(container.querySelector('.qa-tooltip-drinks-menu-panel-icon-1-tip')).toHaveTextContent('Information');
    });

        // secondary panel

    it('should open the correct panel when clicking the action.', () => {
       const menuCallback = jest.fn();

        const {container} = render(<DrinksMenu onDrinksMenuChange={menuCallback} buttonSlot={<button>Hi</button>} id="test">
            <DrinksMenuPanel
                actions={[
                    {
                        PanelIcon: <span className="qa-panel-icon">yep</span>,
                        controlsPanelKey: 'settings',
                    },
                ]}
                type="primary"
                heading="Assistant"
            >
                <div>woo</div>
            </DrinksMenuPanel>

            <DrinksMenuPanel
                type="secondary"
                panelKey="settings"
                heading="Settings"
            >
                <div>woo</div>
            </DrinksMenuPanel>

        </DrinksMenu>);

        const settingsButton = container.querySelector('.qa-panel-icon');

        userEvent.click(settingsButton);

        const activeSecondaryPanel = container.querySelector('.qa-drinks-menu-panel-secondary.is-active');

        expect(activeSecondaryPanel).toBeTruthy();
    });



    it('should close all panels when you click the close button in the secondary panel.', () => {
        const menuCallback = jest.fn();

        const {container} = render(<DrinksMenu onDrinksMenuChange={menuCallback} buttonSlot={<button>Hi</button>} id="test">
            <DrinksMenuPanel
                actions={[
                    {
                        PanelIcon: <span className="qa-panel-icon">yep</span>,
                        controlsPanelKey: 'settings',
                    },
                ]}
                type="primary"
                heading="Assistant"
            >
                <div>woo</div>
            </DrinksMenuPanel>

            <DrinksMenuPanel
                type="secondary"
                panelKey="settings"
                heading="Settings"
            >
                <div>woo</div>
            </DrinksMenuPanel>

        </DrinksMenu>);

        const settingsButton = container.querySelector('.qa-panel-icon');

        userEvent.click(settingsButton);

        const activeSecondaryPanel = container.querySelector('.qa-drinks-menu-panel-secondary.is-active');

        const secondaryClose = activeSecondaryPanel.querySelector('.qa-drinks-menu-close-button');

        userEvent.click(secondaryClose);

        expect(container.querySelector('.qa-drinks-menu-panel-secondary.is-active')).toBeNull();

        // should probably check if the main one is active also.




    });

    it('should close only the secondary panel if you click the back button', () => {
         const menuCallback = jest.fn();

        const {container} = render(<DrinksMenu onDrinksMenuChange={menuCallback} buttonSlot={<button>Hi</button>} id="test">
            <DrinksMenuPanel
                actions={[
                    {
                        PanelIcon: <span className="qa-panel-icon">yep</span>,
                        controlsPanelKey: 'settings',
                    },
                ]}
                type="primary"
                heading="Assistant"
            >
                <div>woo</div>
            </DrinksMenuPanel>

            <DrinksMenuPanel
                type="secondary"
                panelKey="settings"
                heading="Settings"
            >
                <div>woo</div>
            </DrinksMenuPanel>

        </DrinksMenu>);

        const settingsButton = container.querySelector('.qa-panel-icon');

        userEvent.click(settingsButton);

        const activeSecondaryPanel = container.querySelector('.qa-drinks-menu-panel-secondary.is-active');

        expect(activeSecondaryPanel).toBeTruthy();

        const secondaryBack = activeSecondaryPanel.querySelector('.qa-drinks-menu-back-button');

        userEvent.click(secondaryBack);

        expect(container.querySelector('.qa-drinks-menu-panel-secondary.is-active')).toBeNull();
    });
});
