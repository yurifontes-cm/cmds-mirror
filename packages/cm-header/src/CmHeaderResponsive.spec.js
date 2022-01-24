import React, {Component} from 'react';
import {CmHeader} from './CmHeader';
import {memberNavigationLinks} from './CmHeader.paths';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {ActiveLayerContextProvider} from './ActiveLayerContext';
import 'whatwg-fetch';
import fetchMock from 'fetch-mock';

describe('CMHeader', () => {
    beforeAll(() => {
        global.fetch = fetch;
    });

    afterAll(() => {
        fetchMock.restore();
    });

    beforeEach(() => {
        window.CSS = false;
    });

    const CmHeaderWithData = (data) => {
        return class extends Component {
            render() {
                return (
                    <ActiveLayerContextProvider>
                        <CmHeader {...data} />
                    </ActiveLayerContextProvider>
                );
            }
        };
    };

    // This test works to test the display property of the mobile navigation on a smaller screen.
    // The resize works, and the width of the window can be tested.
    // However, the test returns true for a larger screen as well.
    // This method works for something that is updated in JS – such as a class being added, or an inline
    // style being added via the JavaScript, but does not work for media queries. Leaving this here for
    // reference, as it can be useful to copy from with other components.

    Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: jest.fn().mockImplementation((query) => ({
            matches: false,
            media: query,
            onchange: null,
            addEventListener: jest.fn(),
            removeEventListener: jest.fn(),
            dispatchEvent: jest.fn(),
        })),
    });

    const resizeWindow = (x, y) => {
        window.innerWidth = x;
        window.innerHeight = y;
        window.dispatchEvent(new Event('resize'));
    };

    it('should show the mobile/device navigation if the viewport width is below 1024px', () => {
        const DirectHeaderTest = CmHeaderWithData({
            accountType: 'Direct',
            backgroundColor: 'ffffff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: false,
            clientName: 'chrisw',
            clientId: '7A9C2FC7378FE3A5',
            email: 'chrisw@campaignmonitor.com',
            logoUrl: '',
            name: 'Chris',
            permissions: {
                automation: true,
                campaigns: true,
                insights: true,
                integrations: true,
                overview: true,
                subscribers: true,
                transactional: true,
            },
            siteName: 'Campaign Monitor',
        });

        const {container} = render(<DirectHeaderTest />);

        window.matchMedia = jest.fn().mockImplementation((query) => {
            return {
                matches: query === '(min-width: 1024px)' ? false : true,
                media: '',
                onchange: null,
                addListener: jest.fn(),
                removeListener: jest.fn(),
            };
        });

        resizeWindow(1024, 768);

        const deviceNavigation = container.querySelector('.cmds-site-navigation__small-screen-wrapper');

        expect(window.innerWidth).toBe(1024);
        expect(deviceNavigation).toHaveStyle(`display: block`);
    });
});
