import React from 'react';
import {CmHeader} from '@cmds/cm-header';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '../CodeBlock';
import './cm-header-examples.scss';

const CmHeaderExamples = () => {
    return (
        <React.Fragment>
            <Spacing insideVerticalSize="small">
                <Spacing childrenSize="large">
                    <h3 className="doc-h3">Direct</h3>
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
                            siteName: 'Campaign Monitor',
                        }}
                    />
                    <CodeBlock>
                        {`<CmHeader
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
/>`}
                    </CodeBlock>
                    <h3 className="doc-h3">Agency</h3>
                    <CmHeader
                        {...{
                            accountType: 'Agency',
                            backgroundColor: '4967de',
                            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                            billingPlanSelected: false,
                            clientName: 'Why not zoidberg',
                            clientId: '900647BE60FD78D9',
                            email: 'chrisw@campaignmonitor.com',
                            logoUrl: null,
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
                    <CodeBlock>
                        {`<CmHeader
    {...{
        accountType: 'Agency',
        backgroundColor: '4967de',
        billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
        billingPlanSelected: false,
        clientName: 'Why not zoidberg',
        clientId: '900647BE60FD78D9',
        email: 'chrisw@campaignmonitor.com',
        logoUrl: null,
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
/>`}
                    </CodeBlock>
                    <h3 className="doc-h3">Agency - Admin panel</h3>
                    <CmHeader
                        {...{
                            active: 'account',
                            accountType: 'Agency',
                            backgroundColor: '4967de',
                            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                            billingPlanSelected: true,
                            clientName: 'Why not zoidberg',
                            clientId: '900647BE60FD78D9',
                            email: 'chrisw@campaignmonitor.com',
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
                                {id: 'BA82556ED49ADE7D', name: 'awa'},
                                {id: 'EC641DD2562EC5BF', name: 'testymctest'},
                                {id: 'D200B4C147B835E7', name: 'wat'},
                                {id: '900647BE60FD78D9', name: 'Why not zoidberg'},
                            ],
                        }}
                    />
                    <CodeBlock>
                        {`<CmHeader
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
    />`}
                    </CodeBlock>

                    <h3 className="doc-h3">Direct w/Notification</h3>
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
                                admin: true,
                                setupguide: true,
                                automation: true,
                                campaigns: true,
                                insights: true,
                                integrations: true,
                                overview: true,
                                subscribers: true,
                                transactional: true,
                                notificationCenter: true,
                            },
                            siteName: 'Campaign Monitor',
                        }}
                    />
                    <CodeBlock>
                        {`<CmHeader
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
            notificationCenter: true,
        },
        siteName: 'Campaign Monitor',
    }}
/>`}
                    </CodeBlock>

                    <h3 className="doc-h3">Agency w/notification</h3>
                    <CmHeader
                        {...{
                            accountType: 'Agency',
                            backgroundColor: '4967de',
                            billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                            billingPlanSelected: false,
                            clientName: 'Why not zoidberg',
                            clientId: '900647BE60FD78D9',
                            email: 'chrisw@campaignmonitor.com',
                            logoUrl: null,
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
                        }}
                    />
                    <CodeBlock>
                        {`<CmHeader
    {...{
        accountType: 'Agency',
        backgroundColor: '4967de',
        billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
        billingPlanSelected: false,
        clientName: 'Why not zoidberg',
        clientId: '900647BE60FD78D9',
        email: 'chrisw@campaignmonitor.com',
        logoUrl: null,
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
    }}
/>`}
                    </CodeBlock>

                    <h3 className="doc-h3">Using the data provider</h3>
                    <p>
                        We provide a helper class that requests the header data for you, it requires that you pass it a
                        clientId.{' '}
                    </p>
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
                            siteName: 'Campaign Monitor',
                        }}
                    />
                    <CodeBlock>
                        {`import {HeaderDataProvider, CmHeader} from '@cmds/cm-header';

const App = () => (
    <HeaderDataProvider OnHeaderDataError={() => window.location.assign('/error.aspx')} clientId={1234}>
        {({headerData, clientData, isLoadingNavigation, hasErrors}) => (
            <React.Fragment>
                {!isLoadingNavigation && (
                    <React.Fragment>
                        <CmHeader
                            {...headerData}
                            active="insights"
                            clientData={clientData}
                            hasErrors={hasErrors} />
                        <div>
                            <h1>The rest of my app</h1>
                            <p>Weeeeee</p>
                        </div>
                    </React.Fragment>
                )}
            </React.Fragment>
        )}
    </HeaderDataProvider>
);`}
                    </CodeBlock>
                </Spacing>
            </Spacing>
        </React.Fragment>
    );
};

export {CmHeaderExamples};