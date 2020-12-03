import React, {Component} from 'react';
import './Preview.css';
// import '@cm-utils/react-preview-app/dist/component.css';
// import '@cmds/css-global/dist/cmds.css';
// import '@cmds/button/dist/component.css';
import {CmHeader} from '../src';
import '../src/CmHeader.scss';
import {HeaderDataProvider} from '../src';
import {CmHeaderProps} from '../src/CmHeader.types';

// you will need to create a userConfig.js file to get the example app to work
// import {clientId} from './userConfig';
export const clientId = '7A9C2FC7378FE3A5';

class ExampleApp extends Component {
    render() {
        return (
            <HeaderDataProvider
                onNavigationRequestError={() => {
                    console.log('error');
                }}
                clientId={clientId}>
                {({isLoadingNavigation, headerData, clientData, hasErrors}) => (
                    <div>
                        {!isLoadingNavigation && (
                            <div>
                                <CmHeader
                                    active="campaigns"
                                    clients={clientData}
                                    hasErrors={hasErrors}
                                    {...headerData!}
                                />
                                <div>
                                    <h1>The rest of my app</h1>
                                    <p>Weeeeee</p>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </HeaderDataProvider>
        );
    }
}

export const AgencyNoAdmin = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: null,
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: false,
            clientName: 'Bobby droptables',
            clientId: '645B2382AC753E7B',
            email: 'bob@tables.com',
            logoUrl: '',
            name: 'Tom Wilson',
            permissions: {
                admin: false,
                templates: true,
                automation: true,
                campaigns: true,
                insights: true,
                integrations: false,
                overview: true,
                setupGuide: false,
                subscribers: true,
                transactional: true,
                chromeOptions: null,
            },
            siteName: 'Emails',
        }}
    />
);


export const AgencyNoAdminTwoClient = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: null,
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: false,
            clientName: 'Bobby droptables',
            clientId: '645B2382AC753E7B',
            email: 'bob@tables.com',
            logoUrl: '',
            name: 'Bobby droptables',
            permissions: {
                admin: false,
                templates: true,
                automation: true,
                campaigns: true,
                insights: true,
                integrations: false,
                overview: true,
                setupGuide: false,
                subscribers: true,
                transactional: true,
                chromeOptions: null,
            },
            clients: [
                {id: '6BAAC868B1BB6F1C', name: 'aa'},
                {id: 'BA82556ED49ADE7D', name: 'awa'},
            ],
            siteName: 'Emails',
        }}
    />
);


export const AgencyAdminOneClient = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: null,
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: false,
            clientName: 'Bobby droptables',
            clientId: '645B2382AC753E7B',
            email: 'bob@tables.com',
            logoUrl: '',
            name: 'Bobby droptables',
            permissions: {
                admin: true,
                templates: true,
                automation: true,
                campaigns: true,
                insights: true,
                integrations: false,
                overview: true,
                setupGuide: false,
                subscribers: true,
                transactional: true,
                chromeOptions: null,
            },
            clients: [
                {id: '6BAAC868B1BB6F1C', name: 'aa'},
            ],
            siteName: 'Emails',
        }}
    />
);

export const CmHeaderDirectBillingNotSelected = () => (
    <CmHeader
        {...{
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
                setupguide: false,
                chromeOptions: 'All',
            },
            siteName: 'Campaign Monitor',
        }}
    />
);

const CmHeaderDirectBillingNotSelectedPurpleTheme = () => (
    <CmHeader
        {...{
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
        }}
    />
);

const CmHeaderDirectAutomationActive = () => (
    <CmHeader
        {...{
            active: 'automation',
            accountType: 'Direct',
            backgroundColor: 'ffffff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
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
        }}
    />
);

const CmHeaderDirectTeamActive = () => (
    <CmHeader
        {...{
            active: 'team',
            accountType: 'Direct',
            backgroundColor: 'ffffff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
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
        }}
    />
);


const CmHeaderDirectSubscribersActive = () => (
    <CmHeader
        {...{
            active: 'subscribers',
            accountType: 'Direct',
            backgroundColor: 'ffffff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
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
        }}
    />
);


const CmHeaderDirectTeamActivePurple = () => (
    <CmHeader
        {...{
            active: 'team',
            accountType: 'Direct',
            backgroundColor: 'ffffff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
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
        }}
    />
);

const CmHeaderDirectBillingSelected = () => (
    <CmHeader
        {...{
            accountType: 'Direct',
            backgroundColor: 'ffffff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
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
        }}
    />
);

const CmHeaderDirectInsightsSelected = () => (
    <CmHeader
        {...{
            active: 'insights',
            accountType: 'Direct',
            backgroundColor: 'ffffff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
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
                templates: true,
                admin: true,
            },
            siteName: 'Campaign Monitor',
        }}
    />
);

const CmHeaderDirectBillingSelectedPurple = () => (
    <CmHeader
        {...{
            accountType: 'Direct',
            backgroundColor: 'ffffff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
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
        }}
    />
);

const CmHeaderAgencyBillingNotSelected = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: '4967de',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: false,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '/static/logos/t/DC04DFE4/zoidberg_093648--resized.jpg',
            name: 'Chris Wright',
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
            siteName: 'Chris Wright design',
            clients: [
                {id: '6BAAC868B1BB6F1C', name: 'aa'},
                {id: 'BA82556ED49ADE7D', name: 'awa'},
                {id: 'EC641DD2562EC5BF', name: 'testymctest'},
                {id: 'D200B4C147B835E7', name: 'wat'},
                {id: '900647BE60FD78D9', name: 'Why not zoidberg'},
            ],
        }}
    />
);

// what happens if you have no clients but are an agency?
// TODO: explore this case on the monolith

const CmHeaderAgencyBillingSelected = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: '4967de',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '/static/logos/t/DC04DFE4/zoidberg_093648--resized.jpg',
            name: 'Chris Wright',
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
            siteName: 'Chris Wright design',
            clients: [
                {id: '6BAAC868B1BB6F1C', name: 'aa'},
                {id: 'BA82556ED49ADE7D', name: 'awa'},
                {id: 'EC641DD2562EC5BF', name: 'testymctest'},
                {id: 'D200B4C147B835E7', name: 'wat'},
                {id: '900647BE60FD78D9', name: 'Why not zoidberg'},
            ],
        }}
    />
);

const CmHeaderDirectPermissions = () => (
    <CmHeader
        {...{
            accountType: 'Direct',
            backgroundColor: 'ffffff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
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
                integrations: false,
                overview: true,
                subscribers: true,
                transactional: true,
            },
            siteName: 'Campaign Monitor',
        }}
    />
);

const CmHeaderDirectSetupGuide = () => (
    <CmHeader
        {...{
            active: 'campaigns',
            accountType: 'Direct',
            backgroundColor: 'ffffff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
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
                setupguide: true,
            },
            siteName: 'Campaign Monitor',
        }}
    />
);

const CmHeaderDirectSetupGuideOverviewActive = () => (
    <CmHeader
        {...{
            active: 'overview',
            accountType: 'Direct',
            backgroundColor: 'ffffff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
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
                setupguide: true,
            },
            siteName: 'Campaign Monitor',
        }}
    />
);

const CmHeaderDirectNoPermisisons = () => (
    <CmHeader
        {...{
            accountType: 'Direct',
            backgroundColor: 'ffffff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
            clientName: 'chrisw',
            clientId: '7A9C2FC7378FE3A5',
            email: 'chrisw@campaignmonitor.com',
            logoUrl: '',
            name: 'Chris',
            permissions: {
                admin: false,
                automation: false,
                campaigns: false,
                insights: false,
                integrations: false,
                overview: false,
                subscribers: false,
                transactional: false,
            },
            siteName: 'Campaign Monitor',
        }}
    />
);

const CmHeaderAgencyNoLogo = () => (
    <CmHeader
        {...{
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
                admin: true,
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
                {id: '6BAAC868B1BB6F1C', name: 'aa'},
                {id: 'BA82556ED49ADE7D', name: 'awa'},
                {id: 'EC641DD2562EC5BF', name: 'testymctest'},
                {id: 'D200B4C147B835E7', name: 'wat'},
                {id: '900647BE60FD78D9', name: 'Why not zoidberg'},
            ],
        }}
    />
);

const CmHeaderAgencyAdmin = () => (
    <CmHeader
        {...{
            active: 'account',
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
                admin: true,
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
                {id: '6BAAC868B1BB6F1C', name: 'aa'},
                {id: 'BA82556ED49ADE7D', name: 'awa'},
                {id: 'EC641DD2562EC5BF', name: 'testymctest'},
                {id: 'D200B4C147B835E7', name: 'wat'},
                {id: '900647BE60FD78D9', name: 'Why not zoidberg'},
            ],
        }}
    />
);

const CmHeaderAgencyAdminWhite = () => (
    <CmHeader
        {...{
            active: 'account',
            accountType: 'Agency',
            backgroundColor: 'fff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '',
            name: 'Chris Wright',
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
            siteName: 'Chris Wright design',
            clients: [
                {id: '6BAAC868B1BB6F1C', name: 'aa'},
                {id: 'BA82556ED49ADE7D', name: 'awa'},
                {id: 'EC641DD2562EC5BF', name: 'testymctest'},
                {id: 'D200B4C147B835E7', name: 'wat'},
                {id: '900647BE60FD78D9', name: 'Why not zoidberg'},
            ],
        }}
    />
);

const CmHeaderAgencyAdminGettingStarted = () => (
    <CmHeader
        {...{
            active: 'getstarted',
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
                admin: true,
                setupguide: true,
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
                {id: '6BAAC868B1BB6F1C', name: 'aa'},
                {id: 'EC641DD2562EC5BF', name: 'testymctest'},
                {id: '900647BE60FD78D9', name: 'Why not zoidberg'},
            ],
        }}
    />
);

const CmHeaderAgencyAdminBilling = () => (
    <CmHeader
        {...{
            active: 'billing',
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
                admin: true,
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
                {id: '6BAAC868B1BB6F1C', name: 'aa'},
                {id: 'EC641DD2562EC5BF', name: 'testymctest'},
                {id: '900647BE60FD78D9', name: 'Why not zoidberg'},
            ],
        }}
    />
);

const CmHeaderAgencyNoClients = () => (
    <CmHeader
        {...{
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
                admin: true,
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
        }}
    />
);

const CmHeaderManyClients = () => (
    <CmHeader
        {...{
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
                admin: true,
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
                {id: '9', name: 'wat'},
                {id: '10', name: 'Why not zoidberg'},
                {id: '11', name: 'aa'},
                {id: '12', name: 'awa'},
                {id: '14', name: 'wat'},
                {id: '15', name: 'Why not zoidberg'},
                {id: '16', name: 'aa'},
                {id: '17', name: 'awa'},
                {id: '19', name: 'wat'},
                {id: '20', name: 'Why not zoidberg'},
            ],
        }}
    />
);

const CmHeaderAgencyBackgroundColor = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: '19a9e5',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '',
            name: 'Chris Wright',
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
            siteName: 'Chris Wright design',
            clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}],
        }}
    />
);

const CmHeaderAgencyBackgroundColorLight = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: 'fff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '',
            name: 'Chris Wright',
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
            siteName: 'Chris Wright design',
            clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}],
        }}
    />
);

const CmHeaderAgencyBackgroundColorLightWithClients = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: 'fff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '',
            name: 'Chris Wright',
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
            siteName: 'Chris Wright design',
            clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}, {id: '900647BE60FD78D9', name: 'Bob'}],
        }}
    />
);

const CmHeaderAgencyBackgroundColorDark = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: '000',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '',
            name: 'Chris Wright',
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
            siteName: 'Chris Wright design',
            clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}],
        }}
    />
);

const CmHeaderAgencyChromeOptionsNone = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: '000',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '',
            name: 'Chris Wright',
            permissions: {
                admin: true,
                automation: true,
                campaigns: true,
                insights: true,
                integrations: true,
                overview: true,
                subscribers: true,
                transactional: true,
                chromeOptions: 'none',
            },
            siteName: 'Chris Wright design',
            clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}],
        }}
    />
);

const CmHeaderAgencyChromeOptionsTabs = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: '000',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '',
            name: 'Chris Wright',
            permissions: {
                admin: true,
                automation: true,
                campaigns: true,
                insights: true,
                integrations: true,
                overview: true,
                subscribers: true,
                transactional: true,
                chromeOptions: 'tabs',
            },
            siteName: 'Chris Wright design',
            clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}],
        }}
    />
);


const CmHeaderAgencyNoAdminChromeOptionsTabs = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: '000',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '',
            name: 'Chris Wright',
            permissions: {
                admin: false,
                automation: true,
                campaigns: true,
                insights: true,
                integrations: true,
                overview: true,
                subscribers: true,
                transactional: true,
                chromeOptions: 'tabs',
            },
            siteName: 'Chris Wright design',
            clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}],
        }}
    />
);

const CmHeaderAgencyChromeOptionsAll = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: '000',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '',
            name: 'Chris Wright',
            permissions: {
                admin: true,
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
            clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}],
        }}
    />
);

const CmHeaderAgencyNoNotifications = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: null,
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: false,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '',
            name: 'Chris Wright',
            permissions: {
                admin: true,
                automation: true,
                campaigns: true,
                insights: true,
                integrations: true,
                overview: true,
                subscribers: true,
                transactional: true,
                notificationCenter: true,
                chromeOptions: null,
            },
            siteName: 'Chris Wright design',
            clients: [
                {id: '6BAAC868B1BB6F1C', name: 'aa'},
                {id: 'BA82556ED49ADE7D', name: 'awa'},
                {id: 'EC641DD2562EC5BF', name: 'testymctest'},
                {id: 'D200B4C147B835E7', name: 'wat'},
                {id: '900647BE60FD78D9', name: 'Why not zoidberg'},
            ],
        }}
    />
);

const CmHeaderAgencyUnseenNotifications = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: null,
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '',
            name: 'Chris Wright',
            permissions: {
                admin: true,
                automation: true,
                campaigns: true,
                insights: true,
                integrations: true,
                overview: true,
                subscribers: true,
                transactional: true,
                notificationCenter: true,
            },
            siteName: 'Chris Wright design',
            clients: [
                {id: '6BAAC868B1BB6F1C', name: 'aa'},
                {id: 'BA82556ED49ADE7D', name: 'awa'},
                {id: 'EC641DD2562EC5BF', name: 'testymctest'},
                {id: 'D200B4C147B835E7', name: 'wat'},
                {id: '900647BE60FD78D9', name: 'Why not zoidberg'},
            ],
            notifications: [
                {
                    title: 'Protect your subscribers’ data',
                    message: 'Enable two-step verification to add a second layer of protection to your account.',
                    linkText: 'Set up now',
                    link: '',
                    read: false,
                    seen: false,
                    timestamp: '2 hours ago',
                },
            ],
        }}
    />
);

const CmHeaderAgencyReadNotifications = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: null,
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '',
            name: 'Chris Wright',
            permissions: {
                admin: true,
                automation: true,
                campaigns: true,
                insights: true,
                integrations: true,
                overview: true,
                subscribers: true,
                transactional: true,
                notificationCenter: true,
            },
            siteName: 'Chris Wright design',
            clients: [
                {id: '6BAAC868B1BB6F1C', name: 'aa'},
                {id: 'BA82556ED49ADE7D', name: 'awa'},
                {id: 'EC641DD2562EC5BF', name: 'testymctest'},
                {id: 'D200B4C147B835E7', name: 'wat'},
                {id: '900647BE60FD78D9', name: 'Why not zoidberg'},
            ],
            notifications: [
                {
                    title: 'Protect your subscribers’ data',
                    message: 'Enable two-step verification to add a second layer of protection to your account.',
                    linkText: 'Set up now',
                    link: '',
                    read: true,
                    seen: true,
                    timestamp: '2 hours ago',
                },
            ],
        }}
    />
);

const CmHeaderDirectNoNotifications = () => (
    <CmHeader
        {...{
            accountType: 'Direct',
            backgroundColor: 'ffffff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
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
                integrations: false,
                overview: true,
                subscribers: true,
                transactional: true,
                notificationCenter: true,
            },
            siteName: 'Campaign Monitor',
        }}
    />
);

const CmHeaderDirectUnseenNotifications = () => (
    <CmHeader
        {...{
            accountType: 'Direct',
            backgroundColor: 'ffffff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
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
                integrations: false,
                overview: true,
                subscribers: true,
                transactional: true,
                notificationCenter: true,
            },
            siteName: 'Campaign Monitor',
            notifications: [
                {
                    title: 'Protect your subscribers’ data',
                    message: 'Enable two-step verification to add a second layer of protection to your account.',
                    linkText: 'Set up now',
                    link: '',
                    read: false,
                    seen: false,
                    timestamp: '2 hours ago',
                },
            ],
        }}
    />
);

const CmHeaderDirectReadNotifications = () => (
    <CmHeader
        {...{
            accountType: 'Direct',
            backgroundColor: 'ffffff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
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
                integrations: false,
                overview: true,
                subscribers: true,
                transactional: true,
                notificationCenter: true,
            },
            siteName: 'Campaign Monitor',
            notifications: [
                {
                    title: 'Protect your subscribers’ data',
                    message: 'Enable two-step verification to add a second layer of protection to your account.',
                    linkText: 'Set up now',
                    link: '',
                    read: true,
                    seen: true,
                    timestamp: '2 hours ago',
                },
            ],
        }}
    />
);

const CmHeaderAgencyBackgroundColorLightWithNotificationCenter = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: 'fff',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '',
            name: 'Chris Wright',
            permissions: {
                admin: true,
                automation: true,
                campaigns: true,
                insights: true,
                integrations: true,
                overview: true,
                subscribers: true,
                transactional: true,
                notificationCenter: true,
            },
            siteName: 'Chris Wright design',
            clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}],
        }}
    />
);

const CmHeaderAgencyBackgroundColorDarkWithNotificationCenter = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            backgroundColor: '000',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '',
            name: 'Chris Wright',
            permissions: {
                admin: true,
                automation: true,
                campaigns: true,
                insights: true,
                integrations: true,
                overview: true,
                subscribers: true,
                transactional: true,
                notificationCenter: true,
            },
            siteName: 'Chris Wright design',
            clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}],
        }}
    />
);


const CmHeaderAgencyTemplatesActive = () => (
    <CmHeader
        {...{
            accountType: 'Agency',
            active: 'templates',
            backgroundColor: '000',
            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
            billingPlanSelected: true,
            clientName: 'Why not zoidberg',
            clientId: '900647BE60FD78D9',
            email: 'hello@chriswrightdesign.com',
            logoUrl: '',
            name: 'Chris Wright',
            permissions: {
                admin: true,
                automation: true,
                campaigns: true,
                insights: true,
                integrations: true,
                overview: true,
                subscribers: true,
                transactional: true,
                notificationCenter: true,
            },
            siteName: 'Chris Wright design',
            clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}],
        }}
    />
);


const clientSetups: {[key: string]: any} = {
    none: [],
    two: [
        {id: '900647BE60FD78D9', name: 'Why not zoidberg'},
        {id: 'a3asfasf', name: 'Prepare to die'},
    ],
    eleven: [
        {id: '6BAAC868B1BB6F1C', name: 'aa'},
        {id: 'BA82556ED49ADE7D', name: 'awa'},
        {id: '333A82556ED49ADE7D', name: 'Yep yep yep'},
        {id: 'EC641DD2562EC5BF', name: 'testymctest'},
        {id: 'D200B4C147B835E7', name: 'wat'},
        {id: '900647BE60FD78D9', name: 'Why not zoidberg'},
        {id: '3asfasf', name: 'You killed my father'},
        {id: 'a3asfasf', name: 'Prepare to die'},
        {id: 'aggg3asfasf', name: 'errr'},
        {id: 'aggg3asfasf', name: 'Great scott!'},
        {id: 'aggg3asfasggf', name: 'Yet another client'},
    ],
};

const renderNotification = (read: boolean, seen: boolean) => [
    {
        title: 'Protect your subscribers’ data',
        message: 'Enable two-step verification to add a second layer of protection to your account.',
        linkText: 'Set up now',
        notificationType: 1,
        link: '',
        read,
        seen,
        timestamp: '2 hours ago',
        timestampUtc: '2 hours ago blah',
    },
];

const notificationSettings: {[key: string]: any[]} = {
    none: [],
    unseen: renderNotification(false, false),
    seen: renderNotification(true, true),
};

const controls = [
    {
        name: 'Account type',
        id: 'accountType',
        type: 'select',
        values: [
            {
                name: 'Agency',
                id: 'Agency',
            },
            {
                name: 'Direct',
                id: 'Direct',
            },
            {
                name: 'Multi team',
                id: 'MultiTeam',
            },
        ],
    },
    {
        name: 'Clients',
        id: 'clients',
        type: 'select',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Two',
                id: 'two',
            },
            {
                name: 'Eleven',
                id: 'eleven',
            },
        ],
    },
    {
        name: 'Active page',
        type: 'select',
        id: 'active',
        values: [
            {
                name: 'Automation',
                id: 'automation',
            },
            {
                name: 'Get started',
                id: 'getstarted',
            },
            {
                name: 'Team',
                id: 'team',
            },
            {
                name: 'Billing',
                id: 'billing',
            },
            {
                name: 'Overview',
                id: 'overview',
            },
            {
                name: 'Campaigns',
                id: 'campaigns',
            },
            {
                name: 'Subscribers',
                id: 'subscribers',
            },
            {
                name: 'Transactional',
                id: 'transactional',
            },
            {
                name: 'Insights',
                id: 'insights',
            },
            {
                name: 'Integrations',
                id: 'integrations',
            },
        ],
    },
    {
        name: 'Agency colors',
        type: 'select',
        id: 'backgroundSetting',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Light',
                id: 'light',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    },
    {
        name: 'Chrome options',
        type: 'select',
        id: 'chromeOptions',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Tabs',
                id: 'tabs',
            },
            {
                name: 'All',
                id: 'all',
            },
        ],
    },
    {
        name: 'Notifications',
        type: 'select',
        id: 'notificationOption',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Unseen',
                id: 'unseen',
            },
            {
                name: 'Read',
                id: 'read',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        accountType: 'Direct',
        clients: 'none',
        active: 'automation',
        backgroundSetting: 'default',
        chromeOptions: 'all',
        notificationOption: 'none',
    }
}


const InteractiveExample = ({controlState: exampleState}) => {


    const backgroundSettings: {[key: string]: string} = {
        default: '4967de',
        light: 'ffffff',
        dark: '111111',
    };

    const backgroundColor = backgroundSettings[exampleState.backgroundSetting];

    const clients = clientSetups[exampleState.clients];

    const renderedClientString =
        exampleState.accountType !== 'Direct' && exampleState.clients !== 'none'
            ? `\n\tclients={${JSON.stringify(clients)}}`
            : '';

    const renderedBackgroundColor =
        exampleState.accountType !== 'Direct' ? `\n\tbackgroundColor="${backgroundColor}"` : '';

    const renderedPermissions = `\n\tpermissions={
        chromeOptions: "${exampleState.chromeOptions}",
    }`;

    const notification = notificationSettings[exampleState.notificationOption];

    const renderedNotifications = `\n\tnotifications={${JSON.stringify(notification)}}`;


    return (
        <div style={{maxWidth: '770px', overflowX: 'scroll'}}>
                                <div style={{width: '1600px', height: '30rem'}}>
                                    <CmHeader
                                        {...{
                                            permissions: {
                                                automation: true,
                                                campaigns: true,
                                                insights: true,
                                                integrations: true,
                                                overview: true,
                                                subscribers: true,
                                                transactional: true,
                                                notificationCenter: true,
                                                setupguide: false,
                                                admin: true,
                                                templates: true,
                                                chromeOptions: exampleState.chromeOptions,
                                            },
                                            actions: {
                                                actionOnNotification: () => {},
                                            },

                                            notifications: notification,
                                            accountId: '123',
                                            active: exampleState.active,
                                            clients,
                                            accountType: exampleState.accountType,
                                            backgroundColor,
                                            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                                            billingPlanSelected: true,
                                            clientName: 'chrisw',
                                            clientId: '7A9C2FC7378FE3A5',
                                            email: 'chrisw@campaignmonitor.com',
                                            logoUrl: '',
                                            name: 'Chris',

                                            siteName: 'Campaign Monitor',
                                        }}
                                    />
                                </div>
                            </div>
    )
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    {
        name: 'Agency templates active',
        component: CmHeaderAgencyTemplatesActive,
        category: 'Agency'
    },
    {
        name: 'Agency no admin one client',
        component: AgencyNoAdmin,
        category: 'Agency clients',
    },
    {
        name: 'Agency no admin 2 client',
        component: AgencyNoAdminTwoClient,
        category: 'Agency clients',
    },
     {
        name: 'Agency admin 1 client',
        component: AgencyAdminOneClient,
        category: 'Agency clients',
    },

    {
        name: 'Direct upgrade',
        component: CmHeaderDirectBillingNotSelected,
        category: 'Direct',
    },
    {
        name: 'Direct upgrade purple',
        component: CmHeaderDirectBillingNotSelectedPurpleTheme,
        category: 'Direct',
    },
    {
        name: 'Direct no upgrade',
        component: CmHeaderDirectBillingSelected,
        category: 'Direct',
    },
    {
        name: 'Direct insights active',
        component: CmHeaderDirectInsightsSelected,
        category: 'Direct',
    },
    {
        name: 'Direct no upgrade purple',
        component: CmHeaderDirectBillingSelectedPurple,
        category: 'Direct',
    },
    {
        name: 'Direct team active',
        component: CmHeaderDirectTeamActive,
        category: 'Direct',
    },
    {
        name: 'Direct subscribers active',
        component: CmHeaderDirectSubscribersActive,
        category: 'Direct',
    },
    {
        name: 'Direct team active purple',
        component: CmHeaderDirectTeamActivePurple,
        category: 'Direct',
    },
    {
        name: 'Direct automation active',
        component: CmHeaderDirectAutomationActive,
        category: 'Direct',
    },
    {
        name: 'Direct some permissions',
        component: CmHeaderDirectPermissions,
        category: 'Direct',
    },
    {
        name: 'Direct no permissions',
        component: CmHeaderDirectNoPermisisons,
        category: 'Direct',
    },
    {
        name: 'Direct setupguide',
        component: CmHeaderDirectSetupGuide,
        category: 'Direct',
    },
    {
        name: 'Direct setupguide overview active',
        component: CmHeaderDirectSetupGuideOverviewActive,
        category: 'Direct',
    },
    {
        name: 'Agency upgrade',
        component: CmHeaderAgencyBillingNotSelected,
        category: 'Agency',
    },
    {
        name: 'Agency no upgrade',
        component: CmHeaderAgencyBillingSelected,
        category: 'Agency',
    },
    {
        name: 'Agency admin active',
        component: CmHeaderAgencyAdmin,
        category: 'Agency Admin',
    },
    {
        name: 'Agency admin active white',
        component: CmHeaderAgencyAdminWhite,
        category: 'Agency Admin',
    },
    {
        name: 'Agency billing active',
        component: CmHeaderAgencyAdminBilling,
        category: 'Agency Admin',
    },
    {
        name: 'Get started active',
        component: CmHeaderAgencyAdminGettingStarted,
        category: 'Agency Admin',
    },
    {
        name: 'Agency no logo',
        component: CmHeaderAgencyNoLogo,
        category: 'Agency',
    },
    {
        name: 'Agency no clients',
        component: CmHeaderAgencyNoClients,
        category: 'Agency',
    },
    {
        name: 'Agency many clients',
        component: CmHeaderManyClients,
        category: 'Agency',
    },
    {
        name: 'Agency bg color',
        component: CmHeaderAgencyBackgroundColor,
        category: 'Agency Colors',
    },
    {
        name: 'Agency bg light',
        component: CmHeaderAgencyBackgroundColorLight,
        category: 'Agency Colors',
    },
    {
        name: 'Agency bg light with clients',
        component: CmHeaderAgencyBackgroundColorLightWithClients,
        category: 'Agency Colors',
    },
    {
        name: 'Agency bg dark',
        component: CmHeaderAgencyBackgroundColorDark,
        category: 'Agency Colors',
    },
    {
        name: 'Agency Chrome Options None',
        component: CmHeaderAgencyChromeOptionsNone,
        category: 'Chrome options',
    },
    {
        name: 'Admin Chrome Options Tabs',
        component: CmHeaderAgencyChromeOptionsTabs,
        category: 'Chrome options',
    },
    {
        name: 'Non-Admin Chrome Options Tabs',
        component: CmHeaderAgencyNoAdminChromeOptionsTabs,
        category: 'Chrome options',
    },
    {
        name: 'Agency Chrome Options All',
        component: CmHeaderAgencyChromeOptionsAll,
        category: 'Chrome options',
    },
    {
        name: 'Agency No Notifications',
        component: CmHeaderAgencyNoNotifications,
        category: 'Agency',
    },
    {
        name: 'Agency Unseen Notifications',
        component: CmHeaderAgencyUnseenNotifications,
        category: 'Agency',
    },
    {
        name: 'Agency Read Notifications',
        component: CmHeaderAgencyReadNotifications,
        category: 'Agency',
    },
    {
        name: 'Direct No Notifications',
        component: CmHeaderDirectNoNotifications,
        category: 'Direct',
    },
    {
        name: 'Direct Unseen Notifications',
        component: CmHeaderDirectUnseenNotifications,
        category: 'Direct',
    },
    {
        name: 'Direct Read Notifications',
        component: CmHeaderDirectReadNotifications,
        category: 'Direct',
    },
    {
        name: 'Agency bg light with notification center',
        component: CmHeaderAgencyBackgroundColorLightWithNotificationCenter,
        category: 'Agency Colors',
    },
    {
        name: 'Agency bg dark with notification center',
        component: CmHeaderAgencyBackgroundColorDarkWithNotificationCenter,
        category: 'Agency Colors',
    },
];

export {examples};
