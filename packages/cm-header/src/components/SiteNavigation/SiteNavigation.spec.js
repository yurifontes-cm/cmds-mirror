import React from 'react';
import {HeaderUserDataProvider} from '../../HeaderUserDataContext';
import {SiteNavigation, getNavigationLinks, getAgencyClientSubNavigationLinks, getAgencyRefreshSiteSmallSubNavigationLinks, getAgencyRefreshedSubNavigationLinks} from './SiteNavigation';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';

describe('Navigation', () => {
    it('should render direct correctly', () => {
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
                    },
                }}>
                <SiteNavigation />
            </HeaderUserDataProvider>
        );

        expect(container).toMatchSnapshot();
    });

    it('should render agency correctly', () => {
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
                }}>
                <SiteNavigation />
            </HeaderUserDataProvider>
        );

        expect(container).toMatchSnapshot();
    });

    it('should render permissions correctly', () => {
        const {container} = render(
            <HeaderUserDataProvider
                headerUserData={{
                    accountType: 'Direct',
                    clientId: '123',
                    name: 'Chris',
                    permissions: {
                        overview: false,
                        campaigns: true,
                        admin: false,
                        automation: true,
                        transactional: false,
                        subscribers: true,
                        insights: true,
                        integrations: true,
                    },
                }}>
                <SiteNavigation />
            </HeaderUserDataProvider>
        );

        expect(container).toMatchSnapshot();
    });

    it('should get links for admin agency', () => {
        const accountType = 'Agency';
        const clientId = '123';
        const permissions = {
            overview: true,
            campaigns: true,
            automation: true,
            transactional: true,
            admin: true,
            subscribers: true,
            insights: true,
            integrations: true,
            templates: true,
            commerce: true,
        };

        const expected = [
            `/campaigns/${clientId}`,
            `/audience/${clientId}`,
            `/cmcommerce/login/${clientId}`,
            `/overview/${clientId}`,
            `/triggered/campaigns/${clientId}`,
            '/integrations/',
            `/insights/${clientId}/`,
            `/automation/${clientId}`,
        ];
        const results = getNavigationLinks(clientId, permissions, accountType);

        expect(results.length).toBe(8);
        expect(expected.every((expectedLink) => results.some((result) => result.link === expectedLink))).toBeTruthy();
    });

    it('should get secondary links for admin', () => {
        const clientId = '123';
        const permissions = {
            overview: true,
            campaigns: true,
            automation: true,
            transactional: true,
            admin: true,
            subscribers: true,
            insights: true,
            integrations: true,
            templates: true,
            commerce: true,
        };

        const expected = [`/templates/`, `/admin/client/settings/${clientId}`];
        const results = getAgencyClientSubNavigationLinks(clientId, permissions, false);

        expect(results.length).toBe(2);
        expect(expected.every((expectedLink) => results.some((result) => result.link === expectedLink))).toBeTruthy();
    });

    it('should get secondary links for agency admin displayed correctly', () => {
        const clientId = '123';
        const permissions = {
            overview: true,
            campaigns: true,
            automation: true,
            transactional: true,
            admin: true,
            subscribers: true,
            insights: true,
            integrations: true,
            templates: true,
            commerce: true,
        };

        const expected = [`/admin/settings/${clientId}/clientdetails`];
        const results = getAgencyRefreshSiteSmallSubNavigationLinks(clientId, permissions, false);

        expect(results.length).toBe(1);
        expect(expected.every((expectedLink) => results.some((result) => result.link === expectedLink))).toBeTruthy();
    });

    it('should get secondary links for person with templates', () => {
        const clientId = '123';

        const permissions = {
            admin: false,
            templates: true,
        };

        const expected = [`/templates/`];
        const results = getAgencyClientSubNavigationLinks(clientId, permissions, false);

        expect(results.length).toBe(1);
        expect(expected.every((expectedLink) => results.some((result) => result.link === expectedLink))).toBeTruthy();
    });

    it('should not get secondary links for person with tabsMode true', () => {
        const clientId = '123';

        const permissions = {
            admin: false,
            templates: true,
        };

        const results = getAgencyClientSubNavigationLinks(clientId, permissions, true);

        expect(results.length).toBe(0);
    });

    it('should get secondary links for person client no tempaltes', () => {
        const clientId = '123';

        const permissions = {
            overview: true,
            campaigns: true,
            automation: true,
            transactional: true,
            admin: false,
            subscribers: true,
            insights: true,
            integrations: true,
            templates: false,
            commerce: true,
        };

        const results = getAgencyClientSubNavigationLinks(clientId, permissions, false);

        expect(results.length).toBe(0);
    });

    it('should get links for admin direct', () => {
        const accountType = 'Direct';
        const clientId = '123';
        const permissions = {
            overview: true,
            campaigns: true,
            automation: true,
            transactional: true,
            admin: true,
            subscribers: true,
            insights: true,
            integrations: true,
            templates: true,
            commerce: true,
        };

        const expected = [
            `/campaigns/${clientId}`,
            `/audience/${clientId}`,
            `/cmcommerce/login/${clientId}`,
            `/overview/${clientId}`,
            `/triggered/campaigns/${clientId}`,
            '/integrations/',
            `/insights/${clientId}/`,
            `/automation/${clientId}`,
        ];

        const results = getNavigationLinks(clientId, permissions, accountType);

        expect(results.length).toBe(8);
        expect(expected.every((expectedLink) => results.some((result) => result.link === expectedLink))).toBeTruthy();
    });

    it('should get links for person direct with only campaigns', () => {
        const accountType = 'Direct';
        const clientId = '123';
        const permissions = {
            overview: false,
            campaigns: true,
            automation: false,
            transactional: false,
            admin: false,
            subscribers: false,
            insights: false,
            integrations: false,
            templates: false,
            commerce: false,
        };

        const expected = [`/campaigns/${clientId}`];

        const results = getNavigationLinks(clientId, permissions, accountType);

        expect(results.length).toBe(1);
        expect(expected.every((expectedLink) => results.some((result) => result.link === expectedLink))).toBeTruthy();
    });

    it('should get refreshed links for agency admin (without sms permissions) displayed correctly', () => {
        const clientId = '123';
        const permissions = {
            admin: true,
            smssettingspage: false,
        };

        const expectedLink = `/admin/settings/${clientId}/smssetup`;
        const results = getAgencyRefreshedSubNavigationLinks(clientId, permissions, false);

        expect(results.length).toBe(6);
        expect(results.find(result => result.link === expectedLink)).toBeFalsy();
    });

    it('should get refreshed links for agency admin (with sms permissions) displayed correctly', () => {
        const clientId = '123';
        const permissions = {
            admin: true,
            smssettingspage: true,
        };

        const expectedLink = `/admin/settings/${clientId}/smssetup`;
        const results = getAgencyRefreshedSubNavigationLinks(clientId, permissions, false);

        expect(results.length).toBe(7);
        expect(results.find(result => result.link === expectedLink)).toBeTruthy();
    });
});
