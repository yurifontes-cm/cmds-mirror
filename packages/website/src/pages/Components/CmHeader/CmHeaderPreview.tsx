import React, {useEffect, useState} from 'react';
import {CmHeader} from '@cmds/cm-header';

const CmHeaderPreview = () => (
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
                cmclogin: true,
                notificationCenter: true,
                setupguide: false,
                admin: true,
                templates: true,
                chromeOptions: 'all',
            },
            actions: {
                actionOnNotification: () => {},
            },

            notifications: [
                {
                    title: 'Protect your subscribers’ data',
                    message: 'Enable two-step verification to add a second layer of protection to your account.',
                    linkText: 'Set up now',
                    notificationType: 1,
                    link: '',
                    read: false,
                    seen: false,
                    timestamp: '2 hours ago',
                    timestampUtc: '2 hours ago blah',
                },
            ],
            accountId: '123',
            active: 'automation',
            clients: [],
            accountType: 'Direct',
            backgroundColor: 'ffffff',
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
);

export {CmHeaderPreview};
