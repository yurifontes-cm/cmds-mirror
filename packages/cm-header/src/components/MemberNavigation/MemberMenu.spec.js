import React from 'react';
import {HeaderUserDataProvider} from '../../HeaderUserDataContext';
import {MemberMenu} from './MemberMenu';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';

const MEMBER_MENU_AGENCY_CLIENT = [
    {
        link: '/settings/',
        id: 'account',
        name: 'Account settings',
        permissions: [],
        exclusions: ['admin'],
        qaHook: 'manage-account',
    },
    {
        exclusions: [],
        id: 'help',
        link: '/help-doc/campus-home',
        name: 'Help',
        permissions: [],
        qaHook: 'help',
    },
    {
        exclusions: [],
        id: 'logout',
        link: '/logout.aspx',
        name: 'Log out',
        permissions: [],
        qaHook: 'logout',
    },
];
const MEMBER_MENU_LINKS_DIRECT = [
    {
        link: '/settings/',
        id: 'account',
        name: 'Account settings',
        permissions: [],
        exclusions: ['admin'],
        qaHook: 'manage-account',
    },
    {
        accountType: 'Direct',
        exclusions: [],
        id: 'integrations',
        link: '/integrations/',
        name: 'Integrations',
        permissions: ['integrations'],
        qaHook: 'integrationstore',
    },
    {
        exclusions: [],
        id: 'help',
        link: '/help-doc/campus-home',
        name: 'Help',
        permissions: [],
        qaHook: 'help',
    },
    {
        exclusions: [],
        id: 'logout',
        link: '/logout.aspx',
        name: 'Log out',
        permissions: [],
        qaHook: 'logout',
    },
];

describe('SecondaryMenu', () => {
    it('should render correctly for direct', () => {
        const {container} = render(
            <HeaderUserDataProvider
                headerUserData={{
                    accountType: 'Direct',
                    clientId: '123',
                    name: 'Chris',
                    permissions: {
                        overview: true,
                        campaigns: true,
                        automation: true,
                        transactional: true,
                        admin: false,
                        subscribers: true,
                        insights: true,
                        integrations: true,
                        search: false,
                    },
                }}>
                <MemberMenu links={MEMBER_MENU_LINKS_DIRECT} />
            </HeaderUserDataProvider>
        );

        expect(container).toMatchSnapshot();
    });

    it('should render correctly for agency', () => {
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
                        admin: false,
                        subscribers: true,
                        insights: true,
                        integrations: true,
                        search: false,
                    },
                }}>
                <MemberMenu links={MEMBER_MENU_AGENCY_CLIENT} />
            </HeaderUserDataProvider>
        );

        expect(container).toMatchSnapshot();
    });
});
