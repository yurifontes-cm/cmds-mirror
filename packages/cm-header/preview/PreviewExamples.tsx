import React from 'react';
import './Preview.css';
import {CmHeader} from '../src';
import {CmAgencyAdminHeader} from '../src/CmAgencyAdminHeader';
import '../src/CmHeader.scss';
import {staticExamples} from './StaticExamples';

const clientSetups: {[key: string]: any} = {
    none: [],
    two: [
        {id: '900647BE60FD78D9', name: 'Why not zoidberg'},
        {id: '7A9C2FC7378FE3A5', name: 'chrisw'},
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
        {id: '7A9C2FC7378FE3A5', name: 'chrisw'},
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
            {
                name: 'Templates',
                id: 'templates',
            },
            {
                name: 'Client settings',
                id: 'client-settings',
            },
            {
                name: 'Clients (admin)',
                id: 'admin',
            },
            {
                name: 'Customize (admin)',
                id: 'customize',
            },
            {
                name: 'Marketing monitor',
                id: 'marketingmonitor',
            },
            {
                name: 'Website builder',
                id: 'websitebuilder',
            },
            {
                name: 'Signup Forms',
                id: 'signupforms',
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
    {
        name: 'Site Name',
        type: 'select',
        id: 'siteName',
        values: [
            {
                name: 'Short',
                id: 'short',
            },
            {
                name: 'Medium',
                id: 'medium',
            },
            {
                name: 'Long',
                id: 'long',
            },
        ],
    },
    {
        name: 'Permissions',
        id: 'permissions',
        type: 'options',
        values: [
            {
                id: 'admin',
                name: 'Admin',
            },
            {
                id: 'automation',
                name: 'Automation',
            },
            {
                id: 'campaigns',
                name: 'Campaigns',
            },
            {
                id: 'insights',
                name: 'Insights',
            },
            {
                id: 'integrations',
                name: 'Integrations',
            },
            {
                id: 'overview',
                name: 'Overview',
            },
            {
                id: 'subscribers',
                name: 'Subscribers',
            },
            {
                id: 'templates',
                name: 'Templates',
            },
            {
                id: 'transactional',
                name: 'Transactiona',
            },
            {
                id: 'commerce',
                name: 'Commerce',
            },
            {
                id: 'setupguide',
                name: 'Setupguide',
            },
            {
                id: 'agencyoverview',
                name: 'AgencyOverview',
            },
            {
                id: 'notificationCenter',
                name: 'NotificationCenter',
            },
            {
                id: 'clientsettingsrefresh',
                name: 'ClientSettingsRefresh',
            },
            {
                id: 'smssettingspage',
                name: 'SmsSettingsPage',
            },
            {
                id: 'managefeatures',
                name: 'managefeatures',
            },
            {
                id: 'search',
                name: 'Search',
            },
            {
                id: 'appSwitcher',
                name: 'AppSwitcher',
            },
            {
                id: 'marketingmonitor',
                name: 'marketingmonitor',
            },
            {
                id: 'websitebuilder',
                name: 'websitebuilder',
            },
            {
                id: 'integrationsinmembernav',
                name: 'Integrations in Member Nav',
            },
            {
                id: 'signupforms',
                name: 'Signup Forms',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Has custom slot',
                id: 'hasCustomSlot',
            },
            {
                name: 'Has View Plans',
                id: 'hasViewPlans',
            },
            {
                name: 'Has Logo',
                id: 'hasLogo',
            },
            {
                name: 'Long client name',
                id: 'hasLongName',
            },
            {
                name: 'Custom z-index',
                id: 'hasCustomZIndex',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        hasLongName: false,
        accountType: 'Direct',
        clients: 'none',
        active: 'automation',
        backgroundSetting: 'default',
        chromeOptions: 'all',
        notificationOption: 'none',
        hasViewPlans: false,
        hasLogo: false,
        siteName: 'medium',
        automation: true,
        campaigns: true,
        insights: true,
        integrations: true,
        overview: true,
        subscribers: true,
        transactional: true,
        commerce: false,
        notificationCenter: true,
        setupguide: false,
        agencyoverview: false,
        templates: true,
        clientsettingsrefresh: false,
        smssettingspage: false,
        managefeatures: false,
        admin: false,
        search: false,
        hasCustomZIndex: false,
        marketingmonitor: false,
        websitebuilder: false,
        integrationsinmembernav: false,
        signupforms: false,
    },
};

const SITE_NAME = {
    short: 'CM',
    medium: 'Campaign Monitor',
    long: 'This is a long site name wow so long very long long long',
};

const backgroundSettings: {[key: string]: string | undefined} = {
    default: undefined,
    light: 'ffffff',
    dark: '111111',
};

const Waffle = () => {
    return <div style={{display: 'block', width: '24px', height: '24px', background: '#f0f'}} />;
};

const InteractiveExample = ({controlState: exampleState}) => {
    const backgroundColor = backgroundSettings[exampleState.backgroundSetting];

    const clients = clientSetups[exampleState.clients];

    const {hasCustomSlot} = exampleState;

    const notification = notificationSettings[exampleState.notificationOption];

    const {hasCustomZIndex} = exampleState;

    const layerObject = hasCustomZIndex
        ? {
              '--cmds-g-header-zindex': 3,
          }
        : {};

    return (
        <div style={{maxWidth: '770px', overflowX: 'scroll'}}>
            <div style={{width: '1600px', height: '30rem', ...layerObject}}>
                <CmHeader
                    {...{
                        permissions: {
                            automation: exampleState.automation,
                            campaigns: exampleState.campaigns,
                            insights: exampleState.insights,
                            integrations: exampleState.insights,
                            overview: exampleState.overview,
                            subscribers: exampleState.subscribers,
                            transactional: exampleState.transactional,
                            commerce: exampleState.commerce,
                            notificationCenter: exampleState.notificationCenter,
                            setupguide: exampleState.setupguide,
                            agencyoverview: exampleState.agencyoverview,
                            templates: exampleState.templates,
                            clientsettingsrefresh: exampleState.clientsettingsrefresh,
                            smssettingspage: exampleState.smssettingspage,
                            chromeOptions: exampleState.chromeOptions,
                            isCommerceInNewTab: true,
                            admin: exampleState.admin,
                            search: exampleState.search,
                            managefeatures: exampleState.managefeatures,
                            appSwitcher: exampleState.appSwitcher,
                            marketingmonitor: exampleState.marketingmonitor,
                            websitebuilder: exampleState.websitebuilder,
                            integrationsinmembernav: exampleState.integrationsinmembernav,
                            signupforms: exampleState.signupforms,
                        },
                        actions: {
                            actionOnNotification: () => {},
                        },
                        customSlot: hasCustomSlot ? <Waffle /> : undefined,
                        notifications: notification,
                        accountId: '123',
                        active: exampleState.active,
                        clients,
                        accountType: exampleState.accountType,
                        backgroundColor,
                        billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                        billingPlanSelected: !exampleState.hasViewPlans,
                        clientName: exampleState.hasLongName ? 'chrisw+agencytest@campaignmonitor.com' : 'chrisw',
                        clientId: '7A9C2FC7378FE3A5',
                        email: 'chrisw@campaignmonitor.com',
                        logoUrl: exampleState.hasLogo
                            ? 'https://secure.gravatar.com/avatar/c44f47e1f9bcc969d1b873aca4211c46?d=https%3A%2F%2Fimg.createsend.com%2Fimg%2F_new-setup%2Favatars%2Favatar-30x30-2x.png&s=60'
                            : '',
                        name: 'Christopher Wright',
                        siteName: SITE_NAME[exampleState.siteName]
                            ? SITE_NAME[exampleState.siteName]
                            : 'Campaign Monitor',
                        onEventEmitted: (eventName) => {
                            console.log('eventName: ', eventName);
                            console.log('this was manually put here for the preview');
                        },
                    }}
                />
            </div>
        </div>
    );
};

const InteractiveExampleResponsive = ({controlState: exampleState}) => {
    const backgroundColor = backgroundSettings[exampleState.backgroundSetting];

    const clients = clientSetups[exampleState.clients];

    const {hasCustomSlot} = exampleState;

    const notification = notificationSettings[exampleState.notificationOption];

    return (
        <div style={{position: 'fixed', top: '0', left: '0', zIndex: 1}}>
            <div style={{width: '100vw'}}>
                <CmHeader
                    {...{
                        permissions: {
                            automation: exampleState.automation,
                            campaigns: exampleState.campaigns,
                            insights: exampleState.insights,
                            integrations: exampleState.insights,
                            overview: exampleState.overview,
                            subscribers: exampleState.subscribers,
                            transactional: exampleState.transactional,
                            commerce: exampleState.commerce,
                            notificationCenter: exampleState.notificationCenter,
                            setupguide: exampleState.setupguide,
                            agencyoverview: exampleState.agencyoverview,
                            templates: exampleState.templates,
                            clientsettingsrefresh: exampleState.clientsettingsrefresh,
                            smssettingspage: exampleState.smssettingspage,
                            chromeOptions: exampleState.chromeOptions,
                            isCommerceInNewTab: true,
                            admin: exampleState.admin,
                            managefeatures: exampleState.managefeatures,
                            appSwitcher: exampleState.appSwitcher,
                            integrationsinmembernav: exampleState.integrationsinmembernav,
                            signupforms: exampleState.signupforms,
                        },
                        actions: {
                            actionOnNotification: () => {},
                        },
                        customSlot: hasCustomSlot ? <Waffle /> : undefined,
                        notifications: notification,
                        accountId: '123',
                        active: exampleState.active,
                        clients,
                        accountType: exampleState.accountType,
                        backgroundColor,
                        billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                        billingPlanSelected: !exampleState.hasViewPlans,
                        clientName: exampleState.hasLongName ? 'chrisw+agencytest@campaignmonitor.com' : 'chrisw',
                        clientId: '7A9C2FC7378FE3A5',
                        email: 'chrisw@campaignmonitor.com',
                        logoUrl: exampleState.hasLogo
                            ? 'https://secure.gravatar.com/avatar/c44f47e1f9bcc969d1b873aca4211c46?d=https%3A%2F%2Fimg.createsend.com%2Fimg%2F_new-setup%2Favatars%2Favatar-30x30-2x.png&s=60'
                            : '',
                        name: 'Christopher Wright',
                        siteName: SITE_NAME[exampleState.siteName]
                            ? SITE_NAME[exampleState.siteName]
                            : 'Campaign Monitor',
                        onEventEmitted: (eventName) => {
                            console.log('eventName: ', eventName);
                            console.log('this was manually put here for the preview');
                        },
                    }}
                />
            </div>
        </div>
    );
};

const addControlSetup = (example) => {
    return {
        ...example,
        controlSetup: {
            controls: [],
            defaultState: {},
        },
    };
};

const InteractiveAgencyAdminExample = ({controlState: exampleState}) => {
    const backgroundColor = backgroundSettings[exampleState.backgroundSetting];

    const clients = clientSetups[exampleState.clients];

    const {hasCustomSlot} = exampleState;

    const notification = notificationSettings[exampleState.notificationOption];

    return (
        <CmAgencyAdminHeader
            {...{
                permissions: {
                    automation: exampleState.automation,
                    campaigns: exampleState.campaigns,
                    insights: exampleState.insights,
                    integrations: exampleState.insights,
                    overview: exampleState.overview,
                    subscribers: exampleState.subscribers,
                    transactional: exampleState.transactional,
                    commerce: exampleState.commerce,
                    notificationCenter: exampleState.notificationCenter,
                    setupguide: exampleState.setupguide,
                    agencyoverview: exampleState.agencyoverview,
                    templates: exampleState.templates,
                    clientsettingsrefresh: exampleState.clientsettingsrefresh,
                    smssettingspage: exampleState.smssettingspage,
                    chromeOptions: exampleState.chromeOptions,
                    isCommerceInNewTab: true,
                    admin: true,
                    managefeatures: exampleState.managefeatures,
                    appSwitcher: exampleState.appSwitcher,
                    integrationsinmembernav: exampleState.integrationsinmembernav,
                    signupforms: exampleState.signupforms,
                },
                actions: {
                    actionOnNotification: () => {},
                },
                customSlot: hasCustomSlot ? <Waffle /> : undefined,
                notifications: notification,
                accountId: '123',
                active: exampleState.active,
                clients,
                accountType: exampleState.accountType,
                backgroundColor,
                billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                billingPlanSelected: !exampleState.hasViewPlans,
                clientName: exampleState.hasLongName ? 'chrisw+agencytest@campaignmonitor.com' : 'chrisw',
                clientId: '7A9C2FC7378FE3A5',
                email: 'chrisw@campaignmonitor.com',
                logoUrl: exampleState.hasLogo
                    ? 'https://secure.gravatar.com/avatar/c44f47e1f9bcc969d1b873aca4211c46?d=https%3A%2F%2Fimg.createsend.com%2Fimg%2F_new-setup%2Favatars%2Favatar-30x30-2x.png&s=60'
                    : '',
                name: 'Christopher Wright',
                siteName: SITE_NAME[exampleState.siteName] ? SITE_NAME[exampleState.siteName] : 'Campaign Monitor',
            }}
        />
    );
};

const adminAgencyControlSetup = {
    controls,
    defaultState: {
        hasLongName: false,
        accountType: 'Agency',
        clients: 'none',
        active: 'billing',
        backgroundSetting: 'default',
        chromeOptions: 'all',
        notificationOption: 'none',
        hasViewPlans: false,
        hasLogo: false,
        siteName: 'medium',
        automation: true,
        campaigns: true,
        insights: true,
        integrations: true,
        overview: true,
        subscribers: true,
        transactional: true,
        commerce: false,
        notificationCenter: true,
        setupguide: false,
        agencyoverview: false,
        templates: true,
        clientsettingsrefresh: false,
        smssettingspage: false,
        managefeatures: false,
        admin: false,
        search: false,
        hasCustomZIndex: false,
    },
};

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    {
        name: 'Agency Admin',
        component: InteractiveAgencyAdminExample,
        category: 'Interactive',
        controlSetup: adminAgencyControlSetup,
    },
    {
        name: 'Responsive',
        component: InteractiveExampleResponsive,
        category: 'Interactive',
        controlSetup,
    },

    ...staticExamples.map(addControlSetup),
];

export {examples};
