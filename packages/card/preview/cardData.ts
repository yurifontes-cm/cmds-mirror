import React from 'react';
import {StarIcon, CloseIcon, DownloadIcon} from '@cmds/icon';

export const iconCardActions = (id: number) => [
    {
        id: 'star',
        name: 'Favourite',
        onClick: () => {
            console.log('you clicked favourite');
        },
        iconSlot: <StarIcon size="24" />,
    },
    {
        id: 'download',
        name: 'Download images',
        onClick: () => {
            console.log('you clicked download images');
        },
        iconSlot: <DownloadIcon size="24" />,
    },
    {
        id: 'delete',
        name: 'Delete',
        onClick: () => {
            console.log('you clicked delete');
        },
        isDestructiveAction: true,
        iconSlot: <CloseIcon size="24" />,
    },
];

export const multipleCards = [
    {
        id: 'card-1',
        title: 'Juice',
        lastEdited: '9 Jan 2020',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.trbimg.com%2Fimg-5939735e%2Fturbine%2Fct-lizzo-ott-20170606&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(1),
        description: 'If I’m shinin’, everybody gonna shine. I was born like this, don’t even gotta try, I’m like chardonnay, get better over time',
    },
    {
        id: 'card-2',
        title: 'I Need A Woman',
        lastEdited: '2 Jan 2020',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.Inj6WkK4RX0EoWAcDiLLlQHaE6%26pid%3DApi&f=1',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(2),
        description: 'Paint it red and yellow, white, and don’t forget the skull. Give it just some mellow vibes. Try not to make it dull. Give it time and she’ll be all mine, just like Juliet',
    },
    {
        id: 'card-3',
        title: 'Living in Another World',
        lastEdited: '26 Dec 2019',
        thumbnailUrl: 'https://media.npr.org/assets/img/2014/04/25/zaeh_neontrees_shot02-49_credit-andrew-zaeh-061a51241093464d7a88793176d6b36291899b28-s1100-c15.jpg',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(3),
        description: 'There’s a part in me that belongs, I’m feeling it coming, it’s gone. I’ll always know there’s a part that won’t let go',
    },
    {
        id: 'card-4',
        title: 'Create your own spooky pumpkins, cakepops, and more!',
        lastEdited: '15 Nov 2019',
        thumbnailUrl: 'https://www.hdnicewallpapers.com/Walls/Big/Halloween/New_Best_Happy_Halloween_Desktop_Background_HD_Wallpaper.jpg',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(4),
        description: 'We share some ideas on Halloween treats',
    },
    {
        id: 'card-5',
        title: 'Everything I Do Is Replaced By Two',
        lastEdited: '9 Nov 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fawol.junkee.com%2Fwp-content%2Fuploads%2F2014%2F12%2Funnamed2.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(5),
        description: 'Jeremy Neale’s new single will be followed by an album in February 2020',
    },
    {
        id: 'card-6',
        title: 'Sharing our recipe for shoyu ramen',
        lastEdited: '19 Oct 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fangsarap.net%2Fwp-content%2Fuploads%2F2014%2F09%2FShoyu-Ramen-Wide.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(6),
        description: 'Get a load of yummy goodness in this famous Japanese noodle soup dish'
    },
    {
        id: 'card-7',
        title: 'How to prepare your garden for winter',
        lastEdited: '1 Oct 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ffthmb.tqn.com%2FZq8B2fhvJI2NzbEwhIag0Kkn0kc%3D%2F5126x3411%2Ffilters%3Afill(auto%2C1)%2Fyoung-woman-gardening-169060309-57686b0c3df78ca6e427a4b5.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(7),
        description: 'Living in the northern hemisphere? We’ve got you covered with how to make sure your garden is easy to manage once it gets out of the colder months.'
    },
    {
        id: 'card-8',
        title: 'Perfect that ring stack with 10% off 💍',
        lastEdited: '23 Sep 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2F736x%2F25%2F72%2F44%2F257244f2a498187bd8fba4de42b0b11e.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(8),
        description: 'Elevate your outfit with any of the rings from our collection. With our package deals, you can save even more! All our jewellery is made with sterling silver 925.'
    },
];
