import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {CmHeader, CmAgencyAdminHeader} from '@cmds/cm-header';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Component',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'CmHeader',
                id: 'cmheader',
            },
            {
                name: 'CmAgencyAdminHeader',
                id: 'cmagencyadminheader',
            },
        ],
    },
    {
        name: 'View',
        id: 'view',
        type: 'union',
        values: [
            {
                name: 'Default (in example preview)',
                id: 'default',
            },
            {
                name: 'Fixed (top of page)',
                id: 'fixed',
            },
        ],
    },
    {
        name: 'Account type',
        id: 'accountType',
        type: 'select',
        viewCategories: ['cmheader'],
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
        viewCategories: ['cmheader'],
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
        viewCategories: ['cmheader'],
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
                name: 'Account (admin)',
                id: 'account',
            },
            {
                name: 'Clients (admin)',
                id: 'admin',
            },
            {
                name: 'Customize (admin)',
                id: 'customize',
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
        name: 'Has a Billing plan',
        id: 'hasBillingPlan',
        type: 'options',
        values: [
            {
                name: 'Has a billing plan',
                id: 'hasBillingPlanDirect',
                hideOption: (exampleState: any) => {
                    return exampleState.accountType !== 'Direct'
                },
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
                id: 'agencyoverview',
                name: 'AgencyOverview',
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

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

const CmHeaderExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        view: 'default',
        accountType: 'Direct',
        clients: 'none',
        active: 'automation',
        backgroundSetting: 'default',
        chromeOptions: 'all',
        notificationOption: 'none',
        hasBillingPlanDirect: true,
        admin: true,
        transactional: true,
        clientsettingsrefresh: false,
        smssettingspage: false,
        agencyoverview: false,
        commerce: false,
        campaigns: true,
        automation: true,
        insights: true,
        templates: true,
        integrations: true,
        subscribers: true,
        setupguide: false,
        overview: true,
        notificationCenter: true,
        viewCategory: 'cmheader',
    });

    useEffect(() => {
        const queryProps = getPropsFromQueryString();
        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];

            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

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

    const displayHeader = exampleState.viewCategory === 'cmheader' ? (
        <CmHeader
            {...{
                permissions: {
                    automation: exampleState.automation,
                    campaigns: exampleState.campaigns,
                    insights: exampleState.insights,
                    integrations: exampleState.integrations,
                    overview: exampleState.overview,
                    subscribers: exampleState.subscribers,
                    transactional: exampleState.transactional,
                    notificationCenter: exampleState.notificationCenter,
                    setupguide: exampleState.setupguide,
                    admin: exampleState.admin,
                    isCommerceInNewTab: false,
                    commerce: exampleState.commerce,
                    templates: exampleState.templates,
                    clientsettingsrefresh: exampleState.clientsettingsrefresh,
                    smssettingspage: exampleState.smssettingspage,
                    chromeOptions: exampleState.chromeOptions,
                    agencyoverview: exampleState.agencyoverview,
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
                billingPlanSelected: exampleState.hasBillingPlanDirect,
                clientName: 'chrisw',
                clientId: '7A9C2FC7378FE3A5',
                email: 'chrisw@campaignmonitor.com',
                logoUrl: '',
                name: 'Chris',

                siteName: 'Campaign Monitor',
            }}
        />
    ) : (<CmAgencyAdminHeader
        {...{
        permissions: {
            automation: exampleState.automation,
            campaigns: exampleState.campaigns,
            insights: exampleState.insights,
            integrations: exampleState.integrations,
            overview: exampleState.overview,
            subscribers: exampleState.subscribers,
            transactional: exampleState.transactional,
            notificationCenter: exampleState.notificationCenter,
            setupguide: exampleState.setupguide,
            admin: exampleState.admin,
            isCommerceInNewTab: false,
            commerce: exampleState.commerce,
            templates: exampleState.templates,
            clientsettingsrefresh: exampleState.clientsettingsrefresh,
            smssettingspage: exampleState.smssettingspage,
            chromeOptions: exampleState.chromeOptions,
            agencyoverview: exampleState.agencyoverview,
        },
        actions: {
            actionOnNotification: () => {},
        },

        notifications: notification,
        accountId: '123',
        active: 'admin',
        clients: [],
        accountType: 'Agency',
        backgroundColor,
        billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
        billingPlanSelected: exampleState.hasBillingPlanDirect,
        clientName: 'chrisw',
        clientId: '7A9C2FC7378FE3A5',
        email: 'chrisw@campaignmonitor.com',
        logoUrl: '',
        name: 'Chris',

        siteName: 'Campaign Monitor',
    }}
/>);

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            exampleState.view === 'fixed' ? (
                                <div style={{left: '0', position: 'fixed', top: '0', width: '100vw', zIndex: '9'}}>
                                    {displayHeader}
                                </div>
                            ) : (
                                <div style={{maxWidth: '770px', overflowX: 'scroll'}}>
                                    <div style={{width: '1600px', height: '30rem'}}>{displayHeader}</div>
                                </div>
                            )
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                name="CmHeader"
                hiddenProps={['clients', 'backgroundSetting', 'chromeOptions', 'notificationOption']}
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState, useEffect} from 'react';
import {HeaderDataProvider, NotificationInboxProvider, CmHeader, CmAgencyAdminHeader} from '@cmds/cm-header';

// as most data here is handled by the provider, you only need to provide the active page
const Example = () => (
    <HeaderDataProvider OnHeaderDataError={() => window.location.assign('/error.aspx')} clientId={1234}>
        {({actions, isHeaderReady, headerData, clientData, isLoadingNavigation, hasErrors, notifications}) => (
                <React.Fragment>
                    {isHeaderReady && (
                        <React.Fragment>
                            ${exampleState.viewCategory === 'cmheader' ? `<CmHeader
                                {...headerData}
                                actions={actions}
                                clientData={clientData}
                                active="${exampleState.active}"
                                hasErrors={hasErrors}
                                notifications={notifications} />` : `<CmAgencyAdminHeader
                                {...headerData}
                                actions={actions}
                                clientData={clientData}
                                active="admin"
                                hasErrors={hasErrors}
                                notifications={notifications} />`}
                            <div>
                                <h1>The rest of my app</h1>
                                <p>Weeeeee</p>
                            </div>
                        </React.Fragment>
                    )}
                </React.Fragment>
            )}
        )}
    </HeaderDataProvider>
);

export {Example};`}
            />
        </div>
    );
};

export {CmHeaderExamples};
