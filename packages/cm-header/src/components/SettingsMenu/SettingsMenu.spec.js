import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import userEvent from '@testing-library/user-event';
import {ActivePageContextProvider} from '../../ActivePageContext';
import {ActiveLayerContextProvider} from '../../ActiveLayerContext';
import {SettingsMenu} from './SettingsMenu';

const AGENCY_LINKS = [
    {
        link: `/admin/settings/123/clientdetails`,
        name: 'Client details',
        id: 'client-details',
        permissions: ['admin'],
        chromeOptions: ['all'],
        qaHook: 'client-details',
    },
    {
        link: `/admin/settings/123/people`,
        name: 'People',
        id: 'people',
        permissions: ['admin'],
        chromeOptions: ['all'],
        qaHook: 'people',
    },
    {
        link: `/admin/settings/123/emailsetup`,
        name: `Email setup`,
        id: 'emailsetup',
        permissions: ['admin'],
        chromeOptions: ['all'],
        qaHook: 'emailsetup',
        divider: true,
    },
    {
        link: `/admin/settings/123/smssetup`,
        name: 'SMS setup',
        id: 'smssetup',
        permissions: ['admin', 'smssettingspage'],
        chromeOptions: ['all'],
        qaHook: 'smssetup',
    },
    {
        link: `/admin/settings/123/analytics`,
        name: `Analytics`,
        id: 'analytics',
        permissions: ['admin'],
        chromeOptions: ['all'],
        qaHook: 'analytics',
    },
    {
        link: `/admin/settings/123/apiandintegrations`,
        name: `API & integrations`,
        id: 'api-integrations',
        permissions: ['admin'],
        chromeOptions: ['all'],
        qaHook: 'api-integrations',
        divider: true,
    },
    {
        link: '/templates/',
        name: 'Templates',
        id: 'templates',
        permissions: ['templates'],
        chromeOptions: ['all'],
        qaHook: 'templates',
    },
]

describe('SettingsMenu', () => {
    it('should render the component correctly', () => {
        const {container} = render(
            <ActiveLayerContextProvider>
                <ActivePageContextProvider activePage="campaigns">
                    <SettingsMenu links={AGENCY_LINKS} />
                </ActivePageContextProvider>
            </ActiveLayerContextProvider>
        );

        expect(container.querySelector('.qa-settings-menu')).toBeInTheDocument();
    });

    it('should render the menu correctly', () => {
        const {container} = render(
            <ActiveLayerContextProvider>
                <ActivePageContextProvider activePage="campaigns">
                    <SettingsMenu links={AGENCY_LINKS} />
                </ActivePageContextProvider>
            </ActiveLayerContextProvider>
        );

        const triggerButton = container.querySelector('.qa-settings-menu-button button');

        fireEvent.click(triggerButton);

        expect(container.querySelector('.qa-menu-button-popup')).toBeInTheDocument();
    });

    it('should render the menu links', () => {
        const {container, debug} = render(
            <ActiveLayerContextProvider>
                <ActivePageContextProvider activePage="campaigns">
                    <SettingsMenu links={AGENCY_LINKS} />
                </ActivePageContextProvider>
            </ActiveLayerContextProvider>
        );

        const triggerButton = container.querySelector('.qa-settings-menu-button button');

        fireEvent.click(triggerButton);

        const menu = container.querySelector('.qa-menu-button-popup');

        const menuItems = menu.querySelectorAll('.qa-drop-down-menu-item');

        expect(menuItems.length).toEqual(AGENCY_LINKS.length);

    });

    it('should render an active menu links', () => {

        const activeId = 'templates';

        const {container} = render(
            <ActiveLayerContextProvider>
                <ActivePageContextProvider activePage={activeId}>
                    <SettingsMenu links={AGENCY_LINKS} />
                </ActivePageContextProvider>
            </ActiveLayerContextProvider>
        );

        const triggerButton = container.querySelector('.qa-settings-menu-button button');

        fireEvent.click(triggerButton);

        const menu = container.querySelector('.qa-menu-button-popup');

        const activeLink = menu.querySelector('.qa-drop-down-menu-list-link-templates.is-active');


        expect(activeLink).toBeInTheDocument();


    });

    it('should render an active settings menu when active page is client-settings', () => {

        const activeId = 'client-settings';

        const {container} = render(
            <ActiveLayerContextProvider>
                <ActivePageContextProvider activePage={activeId}>
                    <SettingsMenu links={AGENCY_LINKS} />
                </ActivePageContextProvider>
            </ActiveLayerContextProvider>
        );

        const activeSettingsMenu = container.querySelector('.qa-settings-menu-button button.is-active');

        expect(activeSettingsMenu).toBeInTheDocument();
    });
});