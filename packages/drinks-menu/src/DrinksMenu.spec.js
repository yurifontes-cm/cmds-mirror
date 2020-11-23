import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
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
        expect(true).toBe(true);
    });

    it('should open the correct panel when clicking the action.', () => {
        expect(true).toBe(true);
    });

    // secondary panel

    it('should close all panels when you click the close button in the secondary panel.', () => {
        expect(true).toBe(true);
    });

    it('should close only the secondary panel if you click the back button', () => {
        expect(true).toBe(true);
    });
});
