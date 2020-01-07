import React from 'react';
import {CardLayout} from '@cmds/card-layout';
import {Card} from '@cmds/card';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const createCardActions = (id: number) => [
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
];

const cards = [
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-1',
        title: 'Dango fan club – October 2019',
        subtitle: '2 minutes ago',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi0.wp.com%2Fwww.chopstickchronicles.com%2Fwp-content%2Fuploads%2F2016%2F03%2FSansyoku-Dango-3.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(1),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-2',
        title: 'It’s taco time, peeps! 🌮',
        subtitle: '10 minutes ago',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.xOgkoDEgOgdYRzWJ3q-AhAHaKX%26pid%3DApi&f=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(2),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-3',
        title: 'Everything I Do Is Replaced By Two | OUT NOW',
        subtitle: '2 hours ago',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fawol.junkee.com%2Fwp-content%2Fuploads%2F2014%2F12%2Funnamed2.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(3),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-4',
        title: 'First impressions of the new 15” MacBook Pro',
        subtitle: 'yesterday',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcdn.vox-cdn.com%2Fthumbor%2F753SHzRDa4dN_qfiUPVd7ykqkIk%3D%2F0x0%3A5205x3470%2F1200x800%2Ffilters%3Afocal(2187x1319%3A3019x2151)%2Fcdn.vox-cdn.com%2Fuploads%2Fchorus_image%2Fimage%2F60364845%2Fvpavic_180713_2741_0017.0.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(4),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-5',
        title: 'Sharing our recipe for shoyu ramen',
        subtitle: '21 Oct 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fangsarap.net%2Fwp-content%2Fuploads%2F2014%2F09%2FShoyu-Ramen-Wide.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(5),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-6',
        title: 'Bright handbags – wardrobe staple or wardrobe statement?',
        subtitle: '11 Sep 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%3Fid%3DOIP.4zmp4oAdgm5xAPnL-c8_eAHaE8%26pid%3DApi&f=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(6),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-7',
        title: '10 Tips on Growing an Orange Tree',
        subtitle: '9 Sep 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%3Fid%3DOIP.0TzWN75005hloJSell4eWwHaE8%26pid%3DApi&f=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(7),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-8',
        title: 'Is fine jewellery worth the cost?',
        subtitle: '4 Sep 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2F736x%2F21%2Fb0%2Fc0%2F21b0c077d5b85e3eb1f250257b4cd97d.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(8),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-9',
        title: '✨ EAR JACKETS 30% OFF | until Sunday!',
        subtitle: '1 Sep 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.hithaonthego.com%2Fwp-content%2Fuploads%2F2014%2F12%2FRue-Gembon-Ear-Jackets.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(9),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-10',
        title: 'Perfect that ring stack with 10% off 💍',
        subtitle: '1 Sep 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2F736x%2F25%2F72%2F44%2F257244f2a498187bd8fba4de42b0b11e.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(10),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-11',
        title: 'Beginner’s Guide to Olympic Weightlifting',
        subtitle: '23 Aug 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F2.bp.blogspot.com%2F-6lOv3ctrUsU%2FUH7inNTNSJI%2FAAAAAAAAA9Y%2FT9n52X_cX6o%2Fs1600%2FFemaleWeightlifting.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(11),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-12',
        title: 'Need a pick-me-up? Stop by our new location in Alexandria!',
        subtitle: '20 Aug 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.thecoffeecompass.com%2Fwp-content%2Fuploads%2FBowTruss.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(12),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-13',
        title: 'Help your bonsai go the distance',
        subtitle: '19 Aug 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%3Fid%3DOIP.FoELXvU5tdJoFnCFZosbeAHaHa%26pid%3DApi&f=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(13),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-14',
        title: 'Summer arrives, festivals arrive',
        subtitle: '13 Jul 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%3Fid%3DOIP.RvdH9V_G0_T9UmUMlAZPIgHaE8%26pid%3DApi&f=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(14),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-15',
        title: 'How to prepare your garden for winter',
        subtitle: '21 Jun 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ffthmb.tqn.com%2FZq8B2fhvJI2NzbEwhIag0Kkn0kc%3D%2F5126x3411%2Ffilters%3Afill(auto%2C1)%2Fyoung-woman-gardening-169060309-57686b0c3df78ca6e427a4b5.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(15),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-16',
        title: '12-piece rock band from Brisbane set to soar',
        subtitle: '3 Jun 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fblankgc.com.au%2Fwp-content%2Fuploads%2F2014%2F05%2FVelociraptor-Airguitar-Compilation-WEBjpeg.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(16),
    },
];

const CardLayoutExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <Spacing outsideSize="large">
                <CardLayout>
                    {cards.map((card: any, index: number) => {
                        return (
                            <Card
                                id={card.id}
                                title={card.title}
                                subtitle={card.subtitle}
                                actions={card.actions}
                                thumbnailUrl={card.thumbnailUrl}
                                href={card.href}
                            />
                        );
                    })}
                </CardLayout>
            </Spacing>
            <h2 className="cmds-heading-headline--large">Code sample</h2>
            <Codeblock>
{`// Sample Overflow menu actions for Card
const createCardActions = (id: number) => [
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
];

// Sample Card data
const cards = [
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-1',
        title: 'Dango fan club – October 2019',
        subtitle: '2 minutes ago',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi0.wp.com%2Fwww.chopstickchronicles.com%2Fwp-content%2Fuploads%2F2016%2F03%2FSansyoku-Dango-3.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(1),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-2',
        title: 'It’s taco time, peeps! 🌮',
        subtitle: '10 minutes ago',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.xOgkoDEgOgdYRzWJ3q-AhAHaKX%26pid%3DApi&f=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(2),
    },
    {
        isSelectable: true,
        onSelect: () => {console.log('you clicked')},
        id: 'card-3',
        title: 'Everything I Do Is Replaced By Two | OUT NOW',
        subtitle: '2 hours ago',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fawol.junkee.com%2Fwp-content%2Fuploads%2F2014%2F12%2Funnamed2.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(3),
    },
];

// Map over cards array, inside of CardLayout component
<CardLayout>
    {cards.map((card: any, index: number) => {
        return (
            <Card
                id={card.id}
                title={card.title}
                subtitle={card.subtitle}
                actions={card.actions}
                thumbnailUrl={card.thumbnailUrl}
                href={card.href}
            />
        );
    })}
</CardLayout>

// Example for selectable Cards
<CardLayout isSelectable={true}>
    {cards.map((card: any, index: number) => {
        return (
            <Card
                isSelectable={card.isSelectable}
                onSelect={card.onSelect}
                id={card.id}
                title={card.title}
                subtitle={card.subtitle}
                actions={card.actions}
                thumbnailUrl={card.thumbnailUrl}
                href={card.href}
            />
        );
    })}
</CardLayout>`}
            </Codeblock>
        </Spacing>
    </React.Fragment>
);

export {CardLayoutExamples};
