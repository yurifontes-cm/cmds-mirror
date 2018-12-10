import React, {Component} from 'react';
import {ReactPreviewApp} from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import '@cmds/css-global/dist/cmds.css';
import {CmHeader} from '../src';
import '../src/CmHeader.scss';
import {HeaderDataProvider} from '../src';

class ExampleApp extends Component {

    render() {
        return (
            <HeaderDataProvider>
                {({isLoadingNavigation, headerData, clientData}) => (
                    <div>
                        {!isLoadingNavigation && (
                            <div>
                                <CmHeader active="campaigns"
                                    clients={clientData}
                                    {...headerData} />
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

// eslint-disable-next-line react/no-multi-comp
class Base extends Component {
    constructor() {
        super();
        this.state = {
            isLoaded: false,
            clients: [],
        };
    }

    componentDidMount() {
        const {clientId} = this.props;

        this.fetchHeader(clientId);
    }

    fetchHeader = clientId => {
        console.log('fetching header', `/header/${clientId}`);
        fetch(`/header/${clientId}`)
            .then(res => res.json())
            .then(res => {
                const {data} = res;

                const {accountType} = data;

                this.setState(
                    () => {
                        return {
                            headerData: {
                                ...data,
                            },
                            isLoaded: true,
                        };
                    },
                    () => {
                        if (accountType === 'Agency') {
                            this.fetchClients();
                        }
                    }
                );
            });
    };

    fetchClients = () => {
        fetch('/header/clients')
            .then(res => res.json())
            .then(res => {
                const {data} = res;

                this.setState(() => {
                    return {
                        clients: data,
                    };
                });
            });
    };

    render() {
        const {isLoaded, headerData, clients} = this.state;

        console.log('header data', headerData);

        return (<div>{isLoaded && <CmHeader active="campaigns"
            clients={clients}
            {...headerData} />}</div>);
    }
}

const CmHeaderWithData = data => {
    return class extends Component {
        render() {
            return <CmHeader {...data} />;
        }
    };
};

const CmHeaderDirectBillingNotSelected = CmHeaderWithData({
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

const CmHeaderDirectBillingNotSelectedPurpleTheme = CmHeaderWithData({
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
    theme: 'purple',
});

const CmHeaderDirectAutomationActive = CmHeaderWithData({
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
});

const CmHeaderDirectTeamActive = CmHeaderWithData({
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
});

const CmHeaderDirectTeamActivePurple = CmHeaderWithData({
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
    theme: 'purple',
});

const CmHeaderDirectBillingSelected = CmHeaderWithData({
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
});

const CmHeaderDirectInsightsSelected = CmHeaderWithData({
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
    },
    siteName: 'Campaign Monitor',
});

const CmHeaderDirectBillingSelectedPurple = CmHeaderWithData({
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
    theme: 'purple',
});

const CmHeaderAgencyBillingNotSelected = CmHeaderWithData({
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
});

// what happens if you have no clients but are an agency?
// TODO: explore this case on the monolith

const CmHeaderAgencyBillingSelected = CmHeaderWithData({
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
});

const CmHeaderDirectPermissions = CmHeaderWithData({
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
        automation: false,
        campaigns: false,
        insights: true,
        integrations: true,
        overview: false,
        subscribers: true,
        transactional: true,
    },
    siteName: 'Campaign Monitor',
});

const CmHeaderDirectSetupGuide = CmHeaderWithData({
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
});

const CmHeaderDirectSetupGuideOverviewActive = CmHeaderWithData({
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
});

const CmHeaderDirectNoPermisisons = CmHeaderWithData({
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
        automation: false,
        campaigns: false,
        insights: false,
        integrations: false,
        overview: false,
        subscribers: false,
        transactional: false,
    },
    siteName: 'Campaign Monitor',
});

const CmHeaderAgencyNoLogo = CmHeaderWithData({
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
        {id: '6BAAC868B1BB6F1C', name: 'aa'},
        {id: 'BA82556ED49ADE7D', name: 'awa'},
        {id: 'EC641DD2562EC5BF', name: 'testymctest'},
        {id: 'D200B4C147B835E7', name: 'wat'},
        {id: '900647BE60FD78D9', name: 'Why not zoidberg'},
    ],
});

const CmHeaderAgencyAdmin = CmHeaderWithData({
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
});

const CmHeaderAgencyAdminBilling = CmHeaderWithData({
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
});

const CmHeaderAgencyNoClients = CmHeaderWithData({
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

const CmHeaderManyClients = CmHeaderWithData({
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

const CmHeaderAgencyBackgroundColor = CmHeaderWithData({
    accountType: 'Agency',
    backgroundColor: 'f0f',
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

const CmHeaderAgencyBackgroundColorLight = CmHeaderWithData({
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

const CmHeaderAgencyBackgroundColorDark = CmHeaderWithData({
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

const CmHeaderAgencyChromeOptionsNone = CmHeaderWithData({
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
    clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}],
});

const CmHeaderAgencyChromeOptionsTabs = CmHeaderWithData({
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
    clients: [{id: '900647BE60FD78D9', name: 'Why not zoidberg'}],
});

const CmHeaderAgencyChromeOptionsAll = CmHeaderWithData({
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
});

const examples = [
    {
        name: 'Direct upgrade',
        component: CmHeaderDirectBillingNotSelected,
    },
    {
        name: 'Direct upgrade purple',
        component: CmHeaderDirectBillingNotSelectedPurpleTheme,
    },
    {
        name: 'Direct no upgrade',
        component: CmHeaderDirectBillingSelected,
    },
    {
        name: 'Direct insights active',
        component: CmHeaderDirectInsightsSelected,
    },
    {
        name: 'Direct no upgrade purple',
        component: CmHeaderDirectBillingSelectedPurple,
    },
    {
        name: 'Direct team active',
        component: CmHeaderDirectTeamActive,
    },
    {
        name: 'Direct team active purple',
        component: CmHeaderDirectTeamActivePurple,
    },
    {
        name: 'Direct automation active',
        component: CmHeaderDirectAutomationActive,
    },
    {
        name: 'Direct some permissions',
        component: CmHeaderDirectPermissions,
    },
    {
        name: 'Direct no permissions',
        component: CmHeaderDirectNoPermisisons,
    },
    {
        name: 'Direct setupguide',
        component: CmHeaderDirectSetupGuide,
    },
    {
        name: 'Direct setupguide overview active',
        component: CmHeaderDirectSetupGuideOverviewActive,
    },
    {
        name: 'Agency upgrade',
        component: CmHeaderAgencyBillingNotSelected,
    },
    {
        name: 'Agency no upgrade',
        component: CmHeaderAgencyBillingSelected,
    },
    {
        name: 'Agency admin active',
        component: CmHeaderAgencyAdmin,
    },
    {
        name: 'Agency billing active',
        component: CmHeaderAgencyAdminBilling,
    },
    {
        name: 'Agency no logo',
        component: CmHeaderAgencyNoLogo,
    },
    {
        name: 'Agency no clients',
        component: CmHeaderAgencyNoClients,
    },
    {
        name: 'Agency many clients',
        component: CmHeaderManyClients,
    },
    {
        name: 'Agency bg color',
        component: CmHeaderAgencyBackgroundColor,
    },
    {
        name: 'Agency bg light',
        component: CmHeaderAgencyBackgroundColorLight,
    },
    {
        name: 'Agency bg dark',
        component: CmHeaderAgencyBackgroundColorDark,
    },
    {
        name: 'Agency Chrome Options None',
        component: CmHeaderAgencyChromeOptionsNone,
    },
    {
        name: 'Agency Chrome Options Tabs',
        component: CmHeaderAgencyChromeOptionsTabs,
    },
    {
        name: 'Agency Chrome Options All',
        component: CmHeaderAgencyChromeOptionsAll,
    },
    {
        name: 'Example app',
        component: ExampleApp,
    },
];

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

export {Preview};
