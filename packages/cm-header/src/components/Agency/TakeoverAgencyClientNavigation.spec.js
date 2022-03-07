import React from 'react';
import '@testing-library/jest-dom/extend-expect';

import {render} from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import {TakeoverAgencyClientNavigation} from './TakeoverAgencyClientNavigation';
import {HeaderUserDataProvider} from '../../HeaderUserDataContext';
import {ActiveLayerContextProvider} from '../../ActiveLayerContext';

const ONE_CLIENT = [
    {
        id: '1',
        name: 'bob',
    },
];

const TWO_CLIENTS = [
    {
        id: '1',
        name: 'bob',
    },
    {
        id: '2',
        name: 'jimmy',
    },
];

const ELEVEN_CLIENTS = [
    {
        id: '1',
        name: 'bob',
    },
    {
        id: '2',
        name: 'jimmy',
    },
    {
        id: '3',
        name: 'chris',
    },
    {
        id: '4',
        name: 'georgie',
    },
    {
        id: '5',
        name: 'ryan',
    },
    {
        id: '6',
        name: 'sam',
    },
    {
        id: '7',
        name: 'CMDS',
    },
    {
        id: '8',
        name: 'Hello World',
    },
    {
        id: '9',
        name: 'Foo',
    },
    {
        id: '10',
        name: 'Bar',
    },
    {
        id: '11',
        name: 'Eleven',
    },
];

describe('TakeoverAgencyClientNavigation', () => {
    it('should render the takeover', () => {
        const {container} = render(
            <HeaderUserDataProvider
                headerUserData={{
                    accountType: 'Agency',
                    clientId: '123',
                    name: 'Chris',
                    permissions: {
                        overview: true,
                        campaigns: true,
                        automation: true,
                        transactional: true,
                        admin: true,
                        subscribers: true,
                        insights: true,
                        integrations: true,
                    },
                    clients: TWO_CLIENTS,
                }}>
                <ActiveLayerContextProvider>
                    <TakeoverAgencyClientNavigation />
                </ActiveLayerContextProvider>
            </HeaderUserDataProvider>
        );

        expect(container).toMatchSnapshot();
    });

    it('should should have search above 10 clients', () => {
        const {container} = render(
            <HeaderUserDataProvider
                headerUserData={{
                    accountType: 'Agency',
                    clientId: '123',
                    name: 'Chris',
                    permissions: {
                        overview: true,
                        campaigns: true,
                        automation: true,
                        transactional: true,
                        admin: true,
                        subscribers: true,
                        insights: true,
                        integrations: true,
                    },
                    clients: ELEVEN_CLIENTS,
                }}>
                <ActiveLayerContextProvider>
                    <TakeoverAgencyClientNavigation />
                </ActiveLayerContextProvider>
            </HeaderUserDataProvider>
        );

        const triggerButton = container.querySelector('.qa-takeover-agency-client-navigation-trigger');
        userEvent.click(triggerButton);

        expect(container.querySelector('.qa-search-input-client-filter-search')).toBeTruthy();
    });

    it('should should not have search under 11 clients', () => {
        const {container} = render(
            <HeaderUserDataProvider
                headerUserData={{
                    accountType: 'Agency',
                    clientId: '123',
                    name: 'Chris',
                    permissions: {
                        overview: true,
                        campaigns: true,
                        automation: true,
                        transactional: true,
                        admin: true,
                        subscribers: true,
                        insights: true,
                        integrations: true,
                    },
                    clients: TWO_CLIENTS,
                }}>
                <ActiveLayerContextProvider>
                    <TakeoverAgencyClientNavigation />
                </ActiveLayerContextProvider>
            </HeaderUserDataProvider>
        );

        const triggerButton = container.querySelector('.qa-takeover-agency-client-navigation-trigger');
        userEvent.click(triggerButton);

        expect(container.querySelector('.qa-search-input-client-filter-search')).toBeFalsy();
    });

    it('should should not have button for 1 client', () => {
        const {container} = render(
            <HeaderUserDataProvider
                headerUserData={{
                    accountType: 'Agency',
                    clientId: '1',
                    name: 'bob',
                    permissions: {
                        overview: true,
                        campaigns: true,
                        automation: true,
                        transactional: true,
                        admin: true,
                        subscribers: true,
                        insights: true,
                        integrations: true,
                    },
                    clients: ONE_CLIENT,
                }}>
                <ActiveLayerContextProvider>
                    <TakeoverAgencyClientNavigation />
                </ActiveLayerContextProvider>
            </HeaderUserDataProvider>
        );

        expect(container.querySelector('.qa-takeover-agency-client-navigation-trigger')).toBeFalsy();
        expect(container.querySelector('.cmds-takeover-agency-client-navigation__client-name')).toBeTruthy();
    });
});
