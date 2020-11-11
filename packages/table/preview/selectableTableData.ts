export const selectableTableData = [
    {
        id: '1',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Keep on Running',
        lastEdited: 'Just now',
        extra: 'more stuff,'

    },
    {
        id: '2',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea',
        lastEdited: '3 minutes ago',
    },
    {
        id: '3',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Mash Potato',
        lastEdited: '1 hour ago',
        extra: 'second line',
        additional: 'third line'
    },
    {
        id: '4',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Beautiful Bad',
        lastEdited: '2 hours ago',
    },
    {
        id: '5',
        href: 'https://cmds.campmon.com/',
        campaignName: 'I’ll Race You Home',
        lastEdited: '1 day ago',
        isSelectable: false,
    },
    {
        id: '6',
        href: 'https://cmds.campmon.com/',
        campaignName: 'She Knows',
        lastEdited: '2 days ago',
        isSelectable: false,
    },
    {
        id: '7',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Layby Eyes',
        lastEdited: '2 days ago',
    },
    {
        id: '8',
        href: 'https://cmds.campmon.com/',
        campaignName: 'This Time Tomorrow',
        lastEdited: '6 days ago',
    },
    {
        id: '9',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Dope Calypso',
        lastEdited: '10 days ago',
    },
    {
        id: '10',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Tinderbox',
        lastEdited: '14 February 2020',
    },
    {
        id: '11',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Neighbour Neighbour',
        lastEdited: '11 February 2020',
    },
    {
        id: '12',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Everything I Do Is Replaced By Two',
        lastEdited: 'Last year',
    },
    {
        id: '13',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Still Want You Around Me',
        lastEdited: 'Last year',
    },
    {
        id: '14',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Our Days Are Numbered',
        lastEdited: 'Last year',
    },
];

export const tableActionsData = [
    {
        id: 'duplicate',
        name: 'Duplicate',
        onClick: () => {
            console.log('you clicked duplicate');
        },
    },
    {
        id: 'design-spam-test',
        name: 'Run a design and spam test',
        onClick: () => {
            console.log('you clicked run a design and spam test');
        },
        hasDivider: true,
    },
    {
        id: 'delete-campaign',
        name: 'Delete',
        onClick: () => {
            console.log('you clicked delete');
        },
        isDestructiveAction: true,
    },
];
