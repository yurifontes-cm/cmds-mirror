import {mount, render} from 'enzyme';
import React, {Component} from 'react';
import {CmHeader} from './CmHeader';
import {memberNavigationLinks} from './CmHeader.paths';

describe('CMHeader', () => {
    const CmHeaderWithData = (data) => {
        return class extends Component {
            render() {
                return <CmHeader {...data} />;
            }
        };
    };

    describe('Qa hooks', () => {
        it('should have the basic qa hooks available on render', () => {
                const data = {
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
            };
    
                const wrapper = render(<div><CmHeader {...data} /></div>);

                expect(wrapper.find('.qa-site-header').length).toEqual(1);
                expect(wrapper.find('.qa-site-header-direct').length).toEqual(1);

                expect(wrapper.find('.qa-nav-main-link-Campaigns').length).toEqual(1);

                expect(wrapper.find('.qa-nav-main-link-Automation').length).toEqual(1);
                expect(wrapper.find('.qa-nav-main-link-Transactional').length).toEqual(1);

                expect(wrapper.find('.qa-nav-main-link-Lists').length).toEqual(1);

                expect(wrapper.find('.qa-nav-main-link-Insights').length).toEqual(1);

                expect(wrapper.find('.qa-nav-main-link-App').length).toEqual(1);
                expect(wrapper.find('.qa-drop-down-menu-list-link-help').length).toEqual(1);
                expect(wrapper.find('.qa-member-menu-trigger').length).toEqual(1);
                expect(wrapper.find('.qa-avatar').length).toEqual(1);
    
        });
    });

    describe('Account type', () => {
        it('should show the Direct header, if the accountType is direct', () => {
            const MyComponent = CmHeaderWithData({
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

            const testComponent = mount(<MyComponent />);

            expect(testComponent.find('.qa-agency-panel').length).toEqual(0);
            expect(testComponent.find('.qa-site-header-direct').length).toEqual(1);
        });

        it('should show the Agency header, if the accountType is agency', () => {
            const MyComponent = CmHeaderWithData({
                accountType: 'Agency',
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

            const testComponent = mount(<MyComponent />);

            expect(testComponent.find('.qa-agency-panel').length).toEqual(1);
            expect(testComponent.find('.qa-site-header-direct').length).toEqual(0);
        });

        it('should have the avatar in the site navigation panel, if the account type is direct', () => {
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

            const directTest = mount(<DirectHeaderTest />);

            expect(directTest.find('.qa-site-header-direct .qa-avatar').length).toEqual(1);
        });

        it('should have the avatar in the agency panel, if the account type is agency', () => {
            const AgencyHeaderTest = CmHeaderWithData({
                accountType: 'Agency',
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

            const agencyTest = mount(<AgencyHeaderTest />);

            expect(agencyTest.find('.qa-site-header-direct .qa-avatar').length).toEqual(0);
            expect(agencyTest.find('.qa-agency-panel .qa-avatar').length).toEqual(1);
        });

        it('should have the additional navigation in the site navigation panel, if the account type is agency', () => {
            const AgencyHeaderTest = CmHeaderWithData({
                accountType: 'Agency',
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

            const agencyTest = mount(<AgencyHeaderTest />);

            expect(agencyTest.find('.qa-agency-secondary-links').length).toEqual(1);
        });

        it('should show the admin navigation, if the account type is agency, and is on one of the active navigations for admin', () => {
            const AgencyHeaderTest = CmHeaderWithData({
                active: 'billing',
                accountType: 'Agency',
                backgroundColor: 'ffffff',
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: false,
                clientName: 'chrisw',
                clientId: '7A9C2FC7378FE3A5',
                email: 'chrisw@campaignmonitor.com',
                logoUrl: '',
                name: 'Chris',
                permissions: {
                    admin: true,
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

            const agencyTest = mount(<AgencyHeaderTest />);

            expect(agencyTest.find('.qa-agency-admin-navigation').length).toEqual(1);
        });
    });

    describe('Feature flags and permissions', () => {
        it('should have a site navigation that matches the permissions passed to the header', () => {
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
                    automation: false,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    subscribers: true,
                    transactional: true,
                },
                siteName: 'Campaign Monitor',
            });

            const directTest = mount(<DirectHeaderTest />);

            expect(directTest.find('.qa-nav-main-link-Automation').length).toEqual(0);
        });

        it('should have the status indicator if the permission for setup guide is enabled, and the active page is not overview', () => {
            const DirectHeaderAutomationActiveSetupGuide = CmHeaderWithData({
                active: 'automation',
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
                    automation: false,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    setupguide: true,
                    subscribers: true,
                    transactional: true,
                },
                siteName: 'Campaign Monitor',
            });

            const DirectHeaderOverviewActiveSetupGuide = CmHeaderWithData({
                active: 'overview',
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
                    automation: false,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    setupguide: true,
                    subscribers: true,
                    transactional: true,
                },
                siteName: 'Campaign Monitor',
            });

            const directTest = mount(<DirectHeaderAutomationActiveSetupGuide />);

            const directTestOverview = mount(<DirectHeaderOverviewActiveSetupGuide />);

            expect(directTest.find('.qa-indicator').length).toEqual(1);

            expect(directTestOverview.find('.qa-indicator').length).toEqual(0);
        });
    });

    describe('Active page', () => {
        it('should highlight the default navigation item if active is not passed to the component - changing qa hooks can break monolith tests', () => {
            const DirectNoActive = CmHeaderWithData({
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
                    automation: false,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    setupguide: true,
                    subscribers: true,
                    transactional: true,
                },
                siteName: 'Campaign Monitor',
            });

            const testWrapper = mount(<DirectNoActive />);

            expect(testWrapper.find('.qa-nav-main-link-Overview.is-active').length).toEqual(1);
        });

        it('if any of the site navigation items are active, they should be highlighted', () => {
            const DirectCampaignsActive = CmHeaderWithData({
                active: 'campaigns',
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
                    setupguide: true,
                    subscribers: true,
                    transactional: true,
                },
                siteName: 'Campaign Monitor',
            });

            const testWrapper = mount(<DirectCampaignsActive />);

            expect(testWrapper.find('.qa-nav-main-link-Campaigns.is-active').length).toEqual(1);
        });

        it('should highlight any active link in the member navigation - changing these can break monolith tests', () => {
            const AgencyHeaderTest = CmHeaderWithData({
                active: 'billing',
                accountType: 'Agency',
                backgroundColor: 'ffffff',
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: false,
                clientName: 'chrisw',
                clientId: '7A9C2FC7378FE3A5',
                email: 'chrisw@campaignmonitor.com',
                logoUrl: '',
                name: 'Chris',
                permissions: {
                    admin: true,
                    automation: true,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    subscribers: true,
                    transactional: true,
                    templates: true,
                },
                siteName: 'Campaign Monitor',
            });

            const agencyTest = mount(<AgencyHeaderTest />);

            agencyTest.find('.qa-member-menu-trigger').simulate('click');

            expect(agencyTest.find('.qa-drop-down-menu-list-link-Billing.is-active').length).toEqual(1);
        });
    });

    describe('Menus', () => {
        const memberAgencyLinks = memberNavigationLinks.filter((item) => item.accountType !== 'Direct');
        const memberDirectLinks = memberNavigationLinks.filter((item) => item.accountType !== 'Agency');

        it('the member menu should have the correct link configuration for direct header', () => {
            const DirectHeaderTest = CmHeaderWithData({
                active: 'billing',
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
                    admin: true,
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

            const directTest = mount(<DirectHeaderTest />);

            directTest.find('.qa-member-menu-trigger').simulate('click');

            expect(directTest.find('.qa-menu-target li').length).toEqual(7);
        });

        it('the member menu should have the correct link configuration for the agency header', () => {
            const AgencyHeaderTest = CmHeaderWithData({
                active: 'billing',
                accountType: 'Agency',
                backgroundColor: 'ffffff',
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: false,
                clientName: 'chrisw',
                clientId: '7A9C2FC7378FE3A5',
                email: 'chrisw@campaignmonitor.com',
                logoUrl: '',
                name: 'Chris',
                permissions: {
                    admin: true,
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

            const agencyTest = mount(<AgencyHeaderTest />);

            agencyTest.find('.qa-member-menu-trigger').simulate('click');

            expect(agencyTest.find('.qa-menu-target li').length).toEqual(6);
        });
    });

    describe('Clients', () => {
        it('should not have an arrow or be clickable, if there are no clients', () => {
            const AgencyNoClients = CmHeaderWithData({
                accountType: 'Agency',
                backgroundColor: '4967de',
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: true,
                clientName: 'Why not zoidberg',
                clientId: '900647BE60FD78D9',
                email: 'hello@chriswrightdesign.com',
                logoUrl: '',
                name: 'Chris Wright',
                permissions: {
                    automation: true,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    subscribers: true,
                    transactional: true,
                },
                siteName: 'Chris Wright design',
                clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}],
            });

            const agencyTest = mount(<AgencyNoClients />);

            expect(agencyTest.find('.qa-client-drop-down svg').length).toEqual(0);
        });

        it('should show a dropdown and have an arrow if there are more than 1 client and less than 10', () => {
            const AgencyOneClients = CmHeaderWithData({
                accountType: 'Agency',
                backgroundColor: '4967de',
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: true,
                clientName: 'Why not zoidberg',
                clientId: '900647BE60FD78D9',
                email: 'hello@chriswrightdesign.com',
                logoUrl: '',
                name: 'Chris Wright',
                permissions: {
                    automation: true,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    subscribers: true,
                    transactional: true,
                },
                siteName: 'Chris Wright design',
                clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}, {id: '12312441', name: 'dodgy brothers'}],
            });

            const agencyTest = mount(<AgencyOneClients />);

            expect(agencyTest.find('.qa-client-drop-down svg').length).toEqual(1);
        });

        it('should show a filterable search, if there are more than 10 clients', () => {
            const AgencyTenClients = CmHeaderWithData({
                accountType: 'Agency',
                backgroundColor: '4967de',
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: true,
                clientName: 'Why not zoidberg',
                clientId: '900647BE60FD78D9',
                email: 'hello@chriswrightdesign.com',
                logoUrl: '',
                name: 'Chris Wright',
                permissions: {
                    automation: true,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    subscribers: true,
                    transactional: true,
                },
                siteName: 'Chris Wright design',
                clients: [
                    {id: '1', name: 'aa'},
                    {id: '2', name: 'awa'},
                    {id: '3', name: 'testymctest'},
                    {id: '4', name: 'wat'},
                    {id: '5', name: 'Why not zoidberg'},
                    {id: '6', name: 'aa'},
                    {id: '7', name: 'awa'},
                    {id: '8', name: 'testymctest'},
                    {id: '9', name: 'wat'},
                    {id: '10', name: 'Why not zoidberg'},
                    {id: '11', name: 'aa'},
                    {id: '12', name: 'awa'},
                    {id: '13', name: 'testymctest'},
                    {id: '14', name: 'wat'},
                    {id: '15', name: 'Why not zoidberg'},
                    {id: '16', name: 'aa'},
                    {id: '17', name: 'awa'},
                    {id: '18', name: 'testymctest'},
                    {id: '19', name: 'wat'},
                    {id: '20', name: 'Why not zoidberg'},
                ],
            });

            const agencyTest = mount(<AgencyTenClients />);

            agencyTest.find('.qa-client-drop-down').simulate('click');
            expect(agencyTest.find('.qa-search-filter').length).toEqual(1);
            expect(agencyTest.find('.qa-filter-results').length).toEqual(1);
        });

        // it('should show a smaller subset of clients, if there is anything written in the filter', () => {
        //     const AgencyTenClients = CmHeaderWithData({
        //         accountType: 'Agency',
        //         backgroundColor: '4967de',
        //         billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
        //         billingPlanSelected: true,
        //         clientName: 'Why not zoidberg',
        //         clientId: '900647BE60FD78D9',
        //         email: 'hello@chriswrightdesign.com',
        //         logoUrl: '',
        //         name: 'Chris Wright',
        //         permissions: {
        //             automation: true,
        //             campaigns: true,
        //             insights: true,
        //             integrations: true,
        //             overview: true,
        //             subscribers: true,
        //             transactional: true
        //         },
        //         siteName: 'Chris Wright design',
        //         clients: [
        //             {id: '1', name: 'aa'},
        //             {id: '2', name: 'awa'},
        //             {id: '3', name: 'testymctest'},
        //             {id: '4', name: 'wat'},
        //             {id: '5', name: 'Why not zoidberg'},
        //             {id: '6', name: 'aa'},
        //             {id: '7', name: 'awa'},
        //             {id: '8', name: 'testymctest'},
        //             {id: '9', name: 'wat'},
        //             {id: '10', name: 'Why not zoidberg'},
        //             {id: '11', name: 'aa'},
        //             {id: '12', name: 'awa'},
        //             {id: '13', name: 'testymctest'},
        //             {id: '14', name: 'wat'},
        //             {id: '15', name: 'Why not zoidberg'},
        //             {id: '16', name: 'aa'},
        //             {id: '17', name: 'awa'},
        //             {id: '18', name: 'testymctest'},
        //             {id: '19', name: 'wat'},
        //             {id: '20', name: 'Why not zoidberg'}
        //         ]
        //     });

        //     const agencyTest = mount(<AgencyTenClients />);

        //     agencyTest.find('.qa-client-drop-down').simulate('click');
        //     expect(agencyTest.find('.qa-search-filter').length).toEqual(1);
        //     expect(agencyTest.find('.qa-filter-results li').length).toEqual(20);
        //     agencyTest.find('.qa-search-filter').simulate('change', {
        //         target: {value: 'zoidberg'}
        //     });
        //     expect(agencyTest.find('.qa-filter-results li').length).toEqual(4);
        // });

        //     it('should highlight the currently selected client in the client dropdown', () => {
        //         const AgencyTenClients = CmHeaderWithData({
        //             accountType: 'Agency',
        //             backgroundColor: '4967de',
        //             billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
        //             billingPlanSelected: true,
        //             clientName: 'Why not zoidberg',
        //             clientId: '900647BE60FD78D9',
        //             email: 'hello@chriswrightdesign.com',
        //             logoUrl: '',
        //             name: 'Chris Wright',
        //             permissions: {
        //                 automation: true,
        //                 campaigns: true,
        //                 insights: true,
        //                 integrations: true,
        //                 overview: true,
        //                 subscribers: true,
        //                 transactional: true
        //             },
        //             siteName: 'Chris Wright design',
        //             clients: [
        //                 {id: '1', name: 'aa'},
        //                 {id: '2', name: 'awa'},
        //                 {id: '3', name: 'testymctest'},
        //                 {id: '4', name: 'wat'},
        //                 {id: '5', name: 'Why not zoidberg'},
        //                 {id: '6', name: 'aa'},
        //                 {id: '7', name: 'awa'},
        //                 {id: '8', name: 'testymctest'},
        //                 {id: '9', name: 'wat'},
        //                 {id: '10', name: 'Why not zoidberg'},
        //                 {id: '11', name: 'aa'},
        //                 {id: '12', name: 'awa'},
        //                 {id: '13', name: 'testymctest'},
        //                 {id: '14', name: 'wat'},
        //                 {id: '15', name: 'Why not zoidberg'},
        //                 {id: '16', name: 'aa'},
        //                 {id: '17', name: 'awa'},
        //                 {id: '18', name: 'testymctest'},
        //                 {id: '19', name: 'wat'},
        //                 {id: '900647BE60FD78D9', name: 'Why not zoidberg'}
        //             ]
        //         });

        //         const agencyTest = mount(<AgencyTenClients />);

        //         agencyTest.find('.qa-client-drop-down').simulate('click');
        //         expect(agencyTest.find('.qa-search-filter').length).toEqual(1);
        //         expect(agencyTest.find('.qa-filter-results li').length).toEqual(20);
        //         agencyTest.find(' qa-search-filter').simulate('change', {
        //             target: {value: 'zoidberg'}
        //         });
        //         expect(agencyTest.find('.qa-filter-results li').length).toEqual(4);
        //         expect(agencyTest.find('.qa-filter-results li a.is-active').text()).toEqual('Why not zoidberg');
        //     });
    });

    describe('Logo and customization', () => {
        it('should show the client name if there is no logo provided in Agency mode', () => {
            const AgencyOneClients = CmHeaderWithData({
                accountType: 'Agency',
                backgroundColor: '4967de',
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: true,
                clientName: 'Why not zoidberg',
                clientId: '900647BE60FD78D9',
                email: 'hello@chriswrightdesign.com',
                logoUrl: '',
                name: 'Chris Wright',
                permissions: {
                    automation: true,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    subscribers: true,
                    transactional: true,
                },
                siteName: 'Chris Wright design',
                clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}, {id: '12312441', name: 'dodgy brothers'}],
            });

            const agencyTest = mount(<AgencyOneClients />);

            expect(agencyTest.find('.qa-site-header-site-name').text()).toEqual('Chris Wright design');
        });

        it('should show a logo if there is a logo provided and we are in Agency mode', () => {
            const AgencyOneClients = CmHeaderWithData({
                accountType: 'Agency',
                backgroundColor: '4967de',
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: true,
                clientName: 'Why not zoidberg',
                clientId: '900647BE60FD78D9',
                email: 'hello@chriswrightdesign.com',
                logoUrl: 'abc.png',
                name: 'Chris Wright',
                permissions: {
                    automation: true,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    subscribers: true,
                    transactional: true,
                },
                siteName: 'Chris Wright design',
                clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}, {id: '12312441', name: 'dodgy brothers'}],
            });

            const agencyTest = mount(<AgencyOneClients />);

            expect(agencyTest.find('.qa-agency-logo').length).toEqual(1);
        });

        it('should have alt text matching the sitename on the logo', () => {
            const AgencyOneClients = CmHeaderWithData({
                accountType: 'Agency',
                backgroundColor: '4967de',
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: true,
                clientName: 'Why not zoidberg',
                clientId: '900647BE60FD78D9',
                email: 'hello@chriswrightdesign.com',
                logoUrl: 'abc.png',
                name: 'Chris Wright',
                permissions: {
                    automation: true,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    subscribers: true,
                    transactional: true,
                },
                siteName: 'Chris Wright design',
                clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}, {id: '12312441', name: 'dodgy brothers'}],
            });

            const agencyTest = mount(<AgencyOneClients />);

            expect(agencyTest.find('.qa-agency-logo').props().alt).toEqual('Chris Wright design logo');
        });

        it('should set the agency panel to the background colour provided', () => {
            const AgencyColor = CmHeaderWithData({
                accountType: 'Agency',
                backgroundColor: 'FF00FF',
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: true,
                clientName: 'Why not zoidberg',
                clientId: '900647BE60FD78D9',
                email: 'hello@chriswrightdesign.com',
                logoUrl: 'abc.png',
                name: 'Chris Wright',
                permissions: {
                    automation: true,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    subscribers: true,
                    transactional: true,
                },
                siteName: 'Chris Wright design',
                clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}, {id: '12312441', name: 'dodgy brothers'}],
            });

            const agencyTest = mount(<AgencyColor />);

            const panel = agencyTest.find('.qa-agency-panel');

            expect(panel.props().style.backgroundColor).toEqual('#FF00FF');
        });

        it('should react to the background colour being light and provide high contrast', () => {
            const AgencyLightColor = CmHeaderWithData({
                accountType: 'Agency',
                backgroundColor: 'FFFFFF',
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: true,
                clientName: 'Why not zoidberg',
                clientId: '900647BE60FD78D9',
                email: 'hello@chriswrightdesign.com',
                logoUrl: 'abc.png',
                name: 'Chris Wright',
                permissions: {
                    automation: true,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    subscribers: true,
                    transactional: true,
                },
                siteName: 'Chris Wright design',
                clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}, {id: '12312441', name: 'dodgy brothers'}],
            });

            const agencyTest = mount(<AgencyLightColor />);

            expect(agencyTest.find('.t-light-header').length).toEqual(1);
        });

        it('should react to the background colour being dark and provide high contrast', () => {
            const AgencyLightColor = CmHeaderWithData({
                accountType: 'Agency',
                backgroundColor: '000000',
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: true,
                clientName: 'Why not zoidberg',
                clientId: '900647BE60FD78D9',
                email: 'hello@chriswrightdesign.com',
                logoUrl: 'abc.png',
                name: 'Chris Wright',
                permissions: {
                    automation: true,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    subscribers: true,
                    transactional: true,
                },
                siteName: 'Chris Wright design',
                clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}, {id: '12312441', name: 'dodgy brothers'}],
            });

            const agencyTest = mount(<AgencyLightColor />);

            expect(agencyTest.find('.t-light-header').length).toEqual(0);
        });
    });

    describe('ChromeOptions', () => {
        it('should display no Ageny panel if chromeOptions is set to Tabs', () => {
            const AgencyChromeOptionsTabs = CmHeaderWithData({
                accountType: 'Agency',
                backgroundColor: '4967de',
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: true,
                clientName: 'Why not zoidberg',
                clientId: '900647BE60FD78D9',
                email: 'hello@chriswrightdesign.com',
                logoUrl: 'abc.png',
                name: 'Chris Wright',
                permissions: {
                    automation: true,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    subscribers: true,
                    transactional: true,
                    chromeOptions: 'Tabs',
                },
                siteName: 'Chris Wright design',
                clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}, {id: '12312441', name: 'dodgy brothers'}],
            });

            const chromeOptionsTest = mount(<AgencyChromeOptionsTabs />);

            expect(chromeOptionsTest.find('.qa-agency-panel').length).toEqual(0);
            expect(chromeOptionsTest.find('.qa-site-navigation-panel').length).toEqual(1);
        });

        it('should completely hide the navigation if chromeOptions is set to None', () => {
            const AgencyChromeOptionsNone = CmHeaderWithData({
                accountType: 'Agency',
                backgroundColor: '4967de',
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: true,
                clientName: 'Why not zoidberg',
                clientId: '900647BE60FD78D9',
                email: 'hello@chriswrightdesign.com',
                logoUrl: 'abc.png',
                name: 'Chris Wright',
                permissions: {
                    automation: true,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    subscribers: true,
                    transactional: true,
                    chromeOptions: 'None',
                },
                siteName: 'Chris Wright design',
                clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}, {id: '12312441', name: 'dodgy brothers'}],
            });

            const chromeOptionsTest = mount(<AgencyChromeOptionsNone />);

            expect(chromeOptionsTest.find('.qa-agency-panel').length).toEqual(0);
            expect(chromeOptionsTest.find('.qa-site-navigation-panel').length).toEqual(0);
        });

        it('should show everything if chromeOptions is set to All', () => {
            const AgencyChromeOptionsAll = CmHeaderWithData({
                accountType: 'Agency',
                backgroundColor: '4967de',
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: true,
                clientName: 'Why not zoidberg',
                clientId: '900647BE60FD78D9',
                email: 'hello@chriswrightdesign.com',
                logoUrl: 'abc.png',
                name: 'Chris Wright',
                permissions: {
                    automation: true,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    subscribers: true,
                    transactional: true,
                    chromeOptions: 'All',
                },
                siteName: 'Chris Wright design',
                clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}, {id: '12312441', name: 'dodgy brothers'}],
            });

            const chromeOptionsTest = mount(<AgencyChromeOptionsAll />);

            expect(chromeOptionsTest.find('.qa-agency-panel').length).toEqual(1);
            expect(chromeOptionsTest.find('.qa-site-navigation-panel').length).toEqual(1);
        });

        it('should have chromeOptions set to All by default', () => {
            const AgencyChromeOptionsDefault = CmHeaderWithData({
                accountType: 'Agency',
                backgroundColor: '4967de',
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: true,
                clientName: 'Why not zoidberg',
                clientId: '900647BE60FD78D9',
                email: 'hello@chriswrightdesign.com',
                logoUrl: 'abc.png',
                name: 'Chris Wright',
                permissions: {
                    automation: true,
                    campaigns: true,
                    insights: true,
                    integrations: true,
                    overview: true,
                    subscribers: true,
                    transactional: true,
                },
                siteName: 'Chris Wright design',
                clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}, {id: '12312441', name: 'dodgy brothers'}],
            });

            const chromeOptionsTest = mount(<AgencyChromeOptionsDefault />);

            expect(chromeOptionsTest.find('.qa-agency-panel').length).toEqual(1);
            expect(chromeOptionsTest.find('.qa-site-navigation-panel').length).toEqual(1);
        });
    });

    describe('Billing', () => {
        const BillingComponent = CmHeaderWithData({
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

        const testComponent = mount(<BillingComponent />);

        it('should render the upgrade pill, if the billing plan is not selected and the account type is direct', () => {
            expect(testComponent.find('.cmds-header__pill').length).toEqual(1);
        });

        it('should link the the billingsource id if the upgrade pill is visible', () => {
            const pill = testComponent.find('.cmds-header__pill');

            expect(pill.props().href).toEqual(
                '/account/billing/plan?s=87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A'
            );
        });
    });

    describe('Avatar', () => {
        const AvatarTest = CmHeaderWithData({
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

        const testComponent = mount(<AvatarTest />);

        const avatar = testComponent.find('.qa-avatar');

        const avatarProps = avatar.props();

        it('should contain a gravatar url', () => {
            expect(avatarProps.src).toContain('gravatar.com');
        });

        it('should contain a base64 encoded version of email address in the image source', () => {
            expect(avatarProps.src).toContain('avatar/c44f47e1f9bcc969d1b873aca4211c46');
        });

        it('should contain descriptive alt text for the image', () => {
            expect(avatarProps.alt).toEqual('Avatar of Chris');
        });
    });
});
