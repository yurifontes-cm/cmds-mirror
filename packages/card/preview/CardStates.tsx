import React, {Component} from 'react';
import {Card, CardThumbnailIcon} from '../src/index';
import {StarIcon, CloseIcon, DownloadIcon} from '@cmds/icon';
import {Tooltip} from '@cmds/tooltip';
import {CardLayout} from '@cmds/card-layout';


const genericCardActions = (id: number) => [
    {
        id: 'duplicate',
        name: 'Duplicate',
        onClick: () => {
            console.log('you clicked duplicate: ', id);
        },
    },
    {
        id: 'design-spam-test',
        name: 'Run a design and spam test',
        onClick: () => {
            console.log('you clicked run a design and spam test:', id);
        },
    },
    {
        id: 'delete-campaign',
        name: 'Delete',
        onClick: () => {
            console.log('you clicked delete:', id);
        },
        isDestructiveAction: true,
    },
]


const CardLoadingState = () => (
    <Card
        isLoading={true}
        id="fourth"
        title="Where is my thumbnail it is empty get a default"
        subtitle="Last edited 20 Oct 2019"
        actions={genericCardActions(1)}
        thumbnailUrl=""
        href="https://cmds.campmon.com/"
    />
);

const CardActiveState = () => (
    <Card
        isActive={true}
        id="fourth"
        title="Last dog to London"
        subtitle="Last edited 20 Oct 2019"
        actions={genericCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.wikihow.com%2Fimages%2F6%2F64%2FStop-a-Dog-from-Jumping-Step-6-Version-2.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/"
    />
);

const CardHighlighted = () => (
    <Card
        id="highlighted"
        isHighlighted={true}
        title="I bless the rains down in Africa"
        actions={genericCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.wikihow.com%2Fimages%2F6%2F64%2FStop-a-Dog-from-Jumping-Step-6-Version-2.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/"
    />
);

export const cardStatesExamples = [
{
        name: 'Loading state',
        category: 'States',
        component: CardLoadingState,
    },
    {
        name: 'Active state',
        category: 'States',
        component: CardActiveState,
    },
    {
        name: 'Highlighted',
        category: 'States',
        component: CardHighlighted,
    },
];