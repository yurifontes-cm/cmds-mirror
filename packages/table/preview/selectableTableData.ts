export const selectableTableData = [
    {
        id: '1',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Keep on Running',
        lastEdited: 'Just now',
        extra: 'more stuff,',
        isHighlighted: true,
    },
    {
        id: '2',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea',
        lastEdited: '3 minutes ago',
        isHighlighted: true,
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
        isDisabled: true,
    },
    {
        id: '9',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Dope Calypso',
        lastEdited: '10 days ago',
        isDisabled: true,
    },
    {
        id: '10',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Tinderbox',
        lastEdited: '14 February 2020',
        isDisabled: true,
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
    {
        id: '15',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Something Sweet',
        lastEdited: '2 years ago',
    },
    {
        id: '16',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Wedding March',
        lastEdited: '2 years ago',
    },
    {
        id: '17',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Fly Away',
        lastEdited: '3 years ago',
    },
    {
        id: '18',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Threw It Away',
        lastEdited: '3 years ago',
    },
    {
        id: '19',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Why Are You Crying?',
        lastEdited: '3 years ago',
    },
    {
        id: '20',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Will you be my, beginning, my middle, my end',
        lastEdited: '3 years ago',
    },
    {
        id: '21',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Seven wonders',
        lastEdited: '3 years ago',
    },
    {
        id: '22',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Dreams',
        lastEdited: '3 years ago',
    },
    {
        id: '23',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Rhiannon',
        lastEdited: '3 years ago',
    },
    {
        id: '24',
        href: 'https://cmds.campmon.com/',
        campaignName: 'dynamic_content_af_hella 🐟 summer elaine 😎 and drunk dory 🥴 _weezer_fan_club',
        lastEdited: '3 years ago',
    },
    {
        id: '25',
        href: 'https://cmds.campmon.com/',
        campaignName: 'they will see us waving from such great heights',
        lastEdited: '3 years ago',
    },
    {
        id: '26',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Details about item #109187711',
        lastEdited: '3 years ago',
    },
    {
        id: '27',
        href: 'https://cmds.campmon.com/',
        campaignName: 'thank you for ghosting me 👻',
        lastEdited: '3 years ago',
    },
];

export const tableActionsData = [
    {
        id: 'preview',
        name: 'Preview',
        href: 'https://cmds.campmon.com',
        isLinkNewWindow: true,
    },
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
