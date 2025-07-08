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
    })

    const CmHeaderWithData = (data) => {
        return class extends Component {
            render() {
                return <ActiveLayerContextProvider><CmHeader {...data} /></ActiveLayerContextProvider>;
            }
        };
    };

    describe('Client Switcher', () => {
         it('should show the client switcher if the person is an admin, and has one client', () => {
           // agency, admin, no clients
            const data = {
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
            };


            const {container} = render(<div><CmHeader {...data} /></div>);

            // qa-nav-main-link-clients
            expect(container.querySelector('.qa-nav-main-link-clients')).toBeTruthy();

         });

         it('should show the client switcher if the person is an admin and has multiple clients', () => {
             const data = {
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
            };

            const dataWithClients = {
                ...data,
                clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}, {id: '12312441', name: 'dodgy brothers'}],
            }

            const {container} = render(<div><CmHeader {...dataWithClients} /></div>);

                   // qa-nav-main-link-clients
            expect(container.querySelector('.qa-nav-main-link-clients')).toBeTruthy();
         })

         it('should not show the client switcher if a person has one client and is not an admin', () => {
            const data = {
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
                        admin: false,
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

            const {container} = render(<div><CmHeader {...data} /></div>);

            expect(container.querySelector('.qa-nav-main-link-clients')).toBeFalsy();
         });

        it('should show the client switcher if the person has multiple clients', () => {
            const data = {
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
                        admin: false,
                        automation: true,
                        campaigns: true,
                        insights: true,
                        integrations: true,
                        overview: true,
                        subscribers: true,
                        transactional: true,
                    },
                    siteName: 'Campaign Monitor',
                    clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}, {id: '12312441', name: 'dodgy brothers'}],
            };

            const {container} = render(<div><CmHeader {...data} /></div>);

            expect(container.querySelector('.qa-nav-main-link-clients')).toBeTruthy();
        });
    });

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
                        commerce: true,
                    },
                    siteName: 'Campaign Monitor',
            };

                const {container} = render(<div><CmHeader {...data} /></div>);

                expect(container.querySelector('.qa-site-header')).toBeTruthy();
                expect(container.querySelector('.qa-site-header-direct')).toBeTruthy();

                expect(container.querySelector('.qa-nav-main-link-Campaigns')).toBeTruthy();

                expect(container.querySelector('.qa-nav-main-link-Automation')).toBeTruthy();
                expect(container.querySelector('.qa-nav-main-link-Transactional')).toBeTruthy();
                expect(container.querySelector('.qa-nav-main-link-Commerce')).toBeTruthy();
                expect(container.querySelector('.qa-nav-main-link-lists-and-subscriber')).toBeTruthy();

                expect(container.querySelector('.qa-nav-main-link-Insights')).toBeTruthy();

                expect(container.querySelector('.qa-nav-main-link-Integrations')).toBeTruthy();
                expect(container.querySelector('.qa-member-menu-trigger')).toBeTruthy();
                expect(container.querySelector('.qa-avatar')).toBeTruthy();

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

            const {container} = render(<MyComponent />);

            expect(container.querySelector('.qa-agency-panel')).toBeFalsy();
            expect(container.querySelector('.qa-site-header-direct')).toBeTruthy();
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

            const {container} = render(<MyComponent />);

            expect(container.querySelector('.qa-agency-panel')).toBeTruthy();
            expect(container.querySelector('.qa-site-header-direct')).toBeFalsy();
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

            const {container} = render(<DirectHeaderTest />);

            expect(container.querySelector('.qa-site-header-direct .qa-avatar')).toBeTruthy();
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

            const {container} = render(<AgencyHeaderTest />);

            expect(container.querySelector('.qa-site-header-direct .qa-avatar')).toBeFalsy();
            expect(container.querySelector('.qa-agency-panel .qa-avatar')).toBeTruthy();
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

            const {container} = render(<AgencyHeaderTest />);

            expect(container.querySelector('.qa-agency-secondary-links')).toBeTruthy();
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

            const {container} = render(<AgencyHeaderTest />);

            expect(container.querySelector('.qa-agency-admin-navigation')).toBeTruthy();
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

            const {container} = render(<DirectHeaderTest />);

            expect(container.querySelector('.qa-nav-main-link-Automation')).toBeFalsy();
        });

        it('should toggle visibility of Agency Overview tab and menu option based on agencyoverview permission', () => {
            const AgencyHeaderWithoutOverview = CmHeaderWithData({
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
                    agencyoverview: false,
                },
                siteName: 'Campaign Monitor',
            });

            const {container, rerender} = render(<AgencyHeaderWithoutOverview />);

            expect(container.querySelector('.qa-nav-main-link-agency-overview')).toBeFalsy();
            expect(container.querySelector('.qa-nav-main-link-clients')).toBeTruthy();
            expect(container.querySelector('.qa-nav-main-link-clients')).toHaveAttribute('href', '/admin/clients/');

            fireEvent.click(container.querySelector('.qa-member-menu-trigger'));
            expect(container.querySelector('.qa-drop-down-menu-list-link-agency-overview')).toBeFalsy();
            expect(container.querySelector('.qa-drop-down-menu-list-link-clients')).toBeTruthy();
            expect(container.querySelector('.qa-drop-down-menu-list-link-clients')).toHaveAttribute(
                'href',
                '/admin/clients/'
            );

            const AgencyHeaderWithOverview = CmHeaderWithData({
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
                    agencyoverview: true, // Turn this permission on
                },
                siteName: 'Campaign Monitor',
            });

            rerender(<AgencyHeaderWithOverview />);
            expect(container.querySelector('.qa-nav-main-link-agency-overview')).toBeTruthy();
            expect(container.querySelector('.qa-nav-main-link-agency-overview').textContent).toContain('Overview');
            expect(container.querySelector('.qa-nav-main-link-agency-overview')).toHaveAttribute(
                'href',
                '/admin/overview/'
            );
            expect(container.querySelector('.qa-nav-main-link-clients')).toHaveAttribute(
                'href',
                '/admin/manage-clients/'
            );

            fireEvent.click(container.querySelector('.qa-member-menu-trigger'));
            expect(container.querySelector('.qa-drop-down-menu-list-link-agency-overview')).toBeTruthy();
            expect(container.querySelector('.qa-drop-down-menu-list-link-agency-overview')).toHaveAttribute(
                'href',
                '/admin/overview/'
            );
            expect(container.querySelector('.qa-drop-down-menu-list-link-clients')).toHaveAttribute(
                'href',
                '/admin/manage-clients/'
            );
        });

        it('should have the status indicator if the permission for setup guide is enabled, and the active page is not overview', () => {

            fetchMock.mock('/gettingstarted/api/v1/7A9C2FC7378FE3A5/status', {
                body: {
                    status: 'InProgress',
                }

            });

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

            const {container} = render(<DirectHeaderAutomationActiveSetupGuide />);

            const {container: containerOverview} = render(<DirectHeaderOverviewActiveSetupGuide />);

            expect(container.querySelector('.qa-indicator')).toBeTruthy();

            expect(containerOverview.querySelector('.qa-indicator')).toBeFalsy();



        });

        describe('Commerce tab', () => {
            it('should open in new tab if isCommerceInNewTab is true', () => {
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
                        commerce: true,
                        isCommerceInNewTab: true,
                    },
                    siteName: 'Campaign Monitor',
                });
    
                const {container} = render(<DirectHeaderTest />);
                const commerceTab = container.querySelector('.qa-nav-main-link-Commerce');
    
                expect(commerceTab).toBeTruthy();
                expect(commerceTab.target).toBe('_blank');
            });

            it('should open in same page if isCommerceInNewTab is false', () => {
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
                        commerce: true,
                    },
                    siteName: 'Campaign Monitor',
                });
    
                const {container} = render(<DirectHeaderTest />);
                const commerceTab = container.querySelector('.qa-nav-main-link-Commerce');
    
                expect(commerceTab).toBeTruthy();
                expect(commerceTab.target).toBeFalsy();
            })
        })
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

            const {container} = render(<DirectNoActive />);

            expect(container.querySelector('.qa-nav-main-link-Overview.is-active')).toBeTruthy();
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

            const {container} = render(<DirectCampaignsActive />);

            expect(container.querySelector('.qa-nav-main-link-Campaigns.is-active')).toBeTruthy();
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

            const {container} = render(<AgencyHeaderTest />);

            fireEvent.click(container.querySelector('.qa-member-menu-trigger'));

            expect(container.querySelector('.qa-drop-down-menu-list-link-Billing.is-active')).toBeTruthy();
        });
    });

    describe('Menus', () => {
        const memberAgencyLinks = memberNavigationLinks('1234').filter((item) => item.accountType !== 'Direct');
        const memberDirectLinks = memberNavigationLinks('1234').filter((item) => item.accountType !== 'Agency');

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
                    search: false,
                },
                siteName: 'Campaign Monitor',
            });

            const {container} = render(<DirectHeaderTest />);

            fireEvent.click(container.querySelector('.qa-member-menu-trigger'))

            expect(container.querySelectorAll('.qa-menu-target li').length).toEqual(7);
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
                    search: false,
                },
                siteName: 'Campaign Monitor',
            });

            const {container} = render(<AgencyHeaderTest />);

            fireEvent.click(container.querySelector('.qa-member-menu-trigger'));

            expect(container.querySelectorAll('.qa-menu-target li').length).toEqual(6);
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

            const {container} = render(<AgencyNoClients />);

            expect(container.querySelector('.qa-client-drop-down svg')).toBeFalsy();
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

            const {container} = render(<AgencyOneClients />);

            expect(container.querySelector('.qa-client-drop-down svg')).toBeTruthy();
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

            const {container} = render(<AgencyTenClients />);

            fireEvent.click(container.querySelector('.qa-client-drop-down'));
            expect(container.querySelector('.qa-search-filter')).toBeTruthy();
            expect(container.querySelector('.qa-filter-results')).toBeTruthy();
        });

        it('should show a smaller subset of clients, if there is anything written in the filter', () => {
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

            const {container} = render(<AgencyTenClients />);

            fireEvent.click(container.querySelector('.qa-client-drop-down'));

            expect(container.querySelector('.qa-search-filter')).toBeTruthy();
            expect(container.querySelectorAll('.qa-filter-results li').length).toEqual(20);

            fireEvent.change(container.querySelector('.qa-search-filter'), {target: {value: 'zoidberg'}})

            expect(container.querySelectorAll('.qa-filter-results li').length).toEqual(4);
        });

        it('should highlight the currently selected client in the client dropdown', () => {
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
                        {id: '900647BE60FD78D9', name: 'Why not zoidberg'},
                    ],
                });

                const {container} = render(<AgencyTenClients />);

                fireEvent.click(container.querySelector('.qa-client-drop-down'));
                expect(container.querySelector('.qa-search-filter')).toBeTruthy();
                expect(container.querySelectorAll('.qa-filter-results li').length).toEqual(20);
                fireEvent.change(container.querySelector('.qa-search-filter'), {target: {value: 'zoidberg'}})
                expect(container.querySelectorAll('.qa-filter-results li').length).toEqual(4);
                expect(container.querySelector('.qa-filter-results li a.is-active').textContent).toEqual('Why not zoidberg');
            });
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

            const {container} = render(<AgencyOneClients />);

            expect(container.querySelector('.qa-site-header-site-name').textContent).toContain('Chris Wright design');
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

            const {container} = render(<AgencyOneClients />);

            expect(container.querySelector('.qa-agency-logo')).toBeTruthy();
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

            const {container} = render(<AgencyOneClients />);



            expect(screen.getByAltText('Chris Wright design logo')).toBeTruthy();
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

            const {container} = render(<AgencyColor />);

            const panel = container.querySelector('.qa-agency-panel');

            expect(panel).toHaveStyle(`background-color: #FF00FF`);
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

            const {container} = render(<AgencyLightColor />);

            expect(container.querySelector('.t-light-header')).toBeTruthy();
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

            const {container} = render(<AgencyLightColor />);

            expect(container.querySelector('.t-light-header')).toBeFalsy();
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

            const {container} = render(<AgencyChromeOptionsTabs />);

            expect(container.querySelector('.qa-agency-panel')).toBeFalsy();
            expect(container.querySelector('.qa-site-navigation-panel')).toBeTruthy();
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

            const {container} = render(<AgencyChromeOptionsNone />);

            expect(container.querySelector('.qa-agency-panel')).toBeFalsy();
            expect(container.querySelector('.qa-site-navigation-panel')).toBeFalsy();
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

            const {container} = render(<AgencyChromeOptionsAll />);

            expect(container.querySelector('.qa-agency-panel')).toBeTruthy();
            expect(container.querySelector('.qa-site-navigation-panel')).toBeTruthy();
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

            const {container} = render(<AgencyChromeOptionsDefault />);

            expect(container.querySelector('.qa-agency-panel')).toBeTruthy();
            expect(container.querySelector('.qa-site-navigation-panel')).toBeTruthy();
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



        it('should render the upgrade pill, if the billing plan is not selected and the account type is direct', () => {
            const {container} = render(<BillingComponent />);

            expect(container.querySelector('.cmds-header__pill')).toBeTruthy();
        });

        it('should link the the billingsource id if the upgrade pill is visible', () => {
            const {container} = render(<BillingComponent />);
            const pill = container.querySelector('.cmds-header__pill');

            expect(pill.getAttribute('href')).toEqual(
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


        it('should contain a gravatar url', () => {

            const {container} = render(<AvatarTest />);

            const avatar = container.querySelector('.qa-avatar');

            expect(avatar.getAttribute('src')).toContain('gravatar.com');
        });

        it('should contain a base64 encoded version of email address in the image source', () => {

            const {container} = render(<AvatarTest />);
            const avatar = container.querySelector('.qa-avatar');

            expect(avatar.getAttribute('src')).toContain('gravatar.com');
            expect(avatar.getAttribute('src')).toContain('avatar/c44f47e1f9bcc969d1b873aca4211c46');
        });

        it('should contain descriptive alt text for the image', () => {
            const {container} = render(<AvatarTest />);

            expect(screen.getByAltText(/Avatar of Chris/i)).toBeTruthy();
        });
    });
});
