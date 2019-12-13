import React, {Component} from 'react';
import {CmHeader} from '@cmds/cm-header';



const CmHeaderPreview = () => (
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
);

export {CmHeaderPreview};


