import React, {Component, useState} from 'react';
import {Card, CardThumbnailIcon} from '../src/index';
import {CardLayout} from '@cmds/card-layout';
import './Preview.css';
import {titleContentExamples} from './TitleContentExamples';
import {favouriteExamples} from './FavouriteExamples';
import {cardExamples} from './CardExamples';
import {selectableCardExamples} from './SelectableCardExamples';
import {titleIconExamples} from './TitleIconExamples';
import {cardStatesExamples} from './CardStates';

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

const CardLayoutExample = () => (
    <CardLayout>
        <Card
            id="first"
            title="This is a Box in disguise"
            subtitle="Last edited 21 Oct 2019"
            actions={genericCardActions(1)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/">
            Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
        </Card>
        <Card
            id="second"
            title="Card no supp text"
            subtitle="Last edited 21 Oct 2019"
            actions={genericCardActions(2)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fsmallworlddoggie.com%2Fwp-content%2Fuploads%2F2014%2F04%2Fdogs1.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/"
        />
        <Card
            id="third"
            title="Cute dog 1009"
            subtitle="Last edited 21 Oct 2019"
            actions={genericCardActions(3)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.wagwalkingweb.com%2Fmedia%2Farticles%2Fdog%2Fvaginal-prolapse%2Fvaginal-prolapse.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/"
        />
        <Card
            isLoading={true}
            id="fourth"
            title="Where is my thumbnail it is empty get a default"
            subtitle="Last edited 20 Oct 2019"
            actions={genericCardActions(4)}
            thumbnailUrl=""
            href="https://cmds.campmon.com/"
        />
        <Card
            id="fifth"
            title="I have no thumbnail. leave me alone"
            subtitle="Last edited 14 Oct 2019"
            actions={genericCardActions(5)}
            href="https://cmds.campmon.com/"
        />
        <Card
            id="sixth"
            title="Just want more dogs"
            subtitle="Last edited 14 Sep 2019"
            actions={genericCardActions(6)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%3Fid%3DOIP.AcmoJQ90otQQWdABrpJsBwHaE7%26pid%3DApi&f=1"
            href="https://cmds.campmon.com/">
            ddddogs dogs dogs
        </Card>
        <Card
            id="seventh"
            title="more dogs PLEASE"
            subtitle="Last edited 11 Sep 2019"
            actions={genericCardActions(7)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/">
            I am a cute dog. 100% folks
        </Card>
        <Card
            id="eighth"
            title="Any portrait images?"
            subtitle="Last edited 11 Sep 2019"
            actions={genericCardActions(8)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.5hgZAtTwHVDQXM1cvNs9vgHaHa%26pid%3DApi&f=1"
            href="https://cmds.campmon.com/"
        />
        <Card
            id="eighth"
            title="no menu no taco 🌮"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.Kdcfg93JXy4O0lFC4s-AqwHaEh%26pid%3DApi&f=1"
            href="https://cmds.campmon.com/"
        />
        <Card
            id="ninth"
            title="starry starry night"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.1N3s9UqPcMu64_SyioI8MAHaE8%26pid%3DApi&f=1"
            href="https://cmds.campmon.com/"
        />
        <Card
            id="ninth"
            title="Paint your palette blue and gray. Look out on a summer’s day. With eyes that know the darkness in my soul"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.1N3s9UqPcMu64_SyioI8MAHaE8%26pid%3DApi&f=1"
            href="https://cmds.campmon.com/"
        />
    </CardLayout>
);


const AdditionalSlotsExample = () => {
    return (<CardLayout>
        <Card
            id="first"
            title="This is a Box in disguise"
            subtitle="Last edited 21 Oct 2019"
            actions={genericCardActions(1)}
            customActionSlot={<div style={{display: 'flex', alignItems: 'stretch', height: '32px', marginRight: '8px'}}><button style={{border: '1px solid #ddd', fontSize: '14px', verticalAlign: 'middle', padding: '2px 8px'}} onClick={() => {console.log('wee')}}>Copy</button></div>}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/">
            Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
        </Card>
        <Card
            id="second"
            title="Card no supp text"
            customActionSlot={<div style={{display: 'flex', alignItems: 'stretch', height: '32px', marginRight: '8px'}}><button style={{border: '1px solid #ddd', fontSize: '14px', verticalAlign: 'middle', padding: '2px 8px'}} onClick={() => {console.log('wee')}}>Copy</button></div>}
            subtitle="Last edited 21 Oct 2019"
            actions={genericCardActions(2)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fsmallworlddoggie.com%2Fwp-content%2Fuploads%2F2014%2F04%2Fdogs1.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/"
        />
    </CardLayout>);
}

const SoloAdditionalSlotsExample = () => {
    return (<CardLayout>
        <Card
            id="first"
            title="This is a Box in disguise"
            subtitle="Last edited 21 Oct 2019"
            customActionSlot={<div style={{display: 'flex', alignItems: 'stretch', height: '32px', marginRight: '8px', paddingLeft: '8px'}}><a href="#">Select</a></div>}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/">
            Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
        </Card>
        <Card
            id="second"
            title="Card no supp text"
            customActionSlot={<div style={{display: 'flex', alignItems: 'stretch', height: '32px', marginRight: '8px'}}><button style={{border: '1px solid #ddd', fontSize: '14px', verticalAlign: 'middle', padding: '2px 8px'}} onClick={() => {console.log('wee')}}>Copy</button></div>}
            subtitle="Last edited 21 Oct 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fsmallworlddoggie.com%2Fwp-content%2Fuploads%2F2014%2F04%2Fdogs1.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/"
        />
    </CardLayout>);
}


const AdditionalSlotsWithFavouriteExample = () => {
    return (<CardLayout>
        <Card
            isFavoriteEnabled={true}
            isFavorited={true}
            onFavorite={() => {}}
            id="first"
            title="This is a Box in disguise"
            subtitle="Last edited 21 Oct 2019"
            actions={genericCardActions(1)}
            customActionSlot={<div style={{display: 'flex', alignItems: 'stretch', height: '32px', marginRight: '8px'}}><button style={{border: '1px solid #ddd', fontSize: '14px', verticalAlign: 'middle', padding: '2px 8px'}} onClick={() => {console.log('wee')}}>Copy</button></div>}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/">
            Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
        </Card>
        <Card
            isFavoriteEnabled={true}
            isFavorited={true}
            onFavorite={() => {}}
            id="second"
            title="Card no supp text"
            subtitle="Last edited 21 Oct 2019"
            actions={genericCardActions(2)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fsmallworlddoggie.com%2Fwp-content%2Fuploads%2F2014%2F04%2Fdogs1.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/"
        />
    </CardLayout>);
}


const AdditionalSlotsAlwaysVisibleExample = () => {
    return (<CardLayout>
        <Card
            id="first"
            isCustomActionsAlwaysVisible={true}
            title="This is a Box in disguise"
            subtitle="Last edited 21 Oct 2019"
            actions={genericCardActions(1)}
            customActionSlot={<div style={{display: 'flex', alignItems: 'stretch', height: '32px', marginRight: '8px'}}><button style={{border: '1px solid #ddd', fontSize: '14px', verticalAlign: 'middle', padding: '2px 8px'}} onClick={() => {console.log('wee')}}>Copy</button></div>}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/">
            Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
        </Card>
        <Card
            id="second"
            isCustomActionsAlwaysVisible={true}
            title="Card no supp text"
            customActionSlot={<div style={{display: 'flex', alignItems: 'stretch', height: '32px', marginRight: '8px'}}><button style={{border: '1px solid #ddd', fontSize: '14px', verticalAlign: 'middle', padding: '2px 8px'}} onClick={() => {console.log('wee')}}>Copy</button></div>}
            subtitle="Last edited 21 Oct 2019"
            actions={genericCardActions(2)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fsmallworlddoggie.com%2Fwp-content%2Fuploads%2F2014%2F04%2Fdogs1.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/"
        />
    </CardLayout>);
}


const CustomOverflowPosition = () => {
    return (<CardLayout>
        <Card
            id="first"
            isCustomActionsAlwaysVisible={true}
            title="This is a Box in disguise"
            subtitle="Last edited 21 Oct 2019"
            defaultMenuPosition="top-left"
            actions={genericCardActions(1)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/">
            Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
        </Card>
        <Card
            id="second"
            isCustomActionsAlwaysVisible={true}
            title="Card no supp text"
            defaultMenuPosition="top-right"
            subtitle="Last edited 21 Oct 2019"
            actions={genericCardActions(2)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fsmallworlddoggie.com%2Fwp-content%2Fuploads%2F2014%2F04%2Fdogs1.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/"
        />
    </CardLayout>);
}

const controls = [
    {
        name: 'Variants',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Selectable',
                id: 'isSelectable',
            },
            {
                name: 'Subtitle',
                id: 'hasSubtitle',
            },
            {
                name: 'Actions menu',
                id: 'hasActions',
            },
            {
                name: 'Favorite',
                id: 'isFavoriteEnabled',
            },
            {
                name: 'Custom actions',
                id: 'hasCustomActions',
            },
            {
                name: 'Loading state',
                id: 'isLoading',
                disableRule: (exampleState: any) => {
                    return exampleState.thumbnail === 'none';
                },
            },
            {
                name: 'Menu position',
                id: 'isMenuPositionChanged',
            },
        ],
    },
    {
        name: 'Thumbnail image',
        id: 'thumbnail',
        type: 'union',
        values: [
            {
                name: 'URL',
                id: 'url',
                disableRule: (exampleState: any) => {
                    return exampleState.isLoading === true;
                },
            },
            {
                name: 'Image tag',
                id: 'slot',
                disableRule: (exampleState: any) => {
                    return exampleState.isLoading === true;
                },
            },
            {
                name: 'None',
                id: 'none',
                disableRule: (exampleState: any) => {
                    return exampleState.isLoading === true;
                },
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        thumbnail: 'url',
        isSelectable: true,
        hasActions: true,
        hasSubtitle: true,
        isFavoriteEnabled: false,
        isLoading: false,
        hasCustomActions: false,
        isMenuPositionChanged: false,
    },
}


const InteractiveExample = ({controlState: exampleState}) => {

    const cardActions = [
        {
            id: 'duplicate',
            name: 'Duplicate',
            onClick: () => {
                console.log('you clicked duplicate:', '1');
            },
        },
        {
            id: 'design-spam-test',
            name: 'Run a design and spam test',
            onClick: () => {
                console.log('you clicked run a design and spam test:', '2');
            },
        },
        {
            id: 'delete-campaign',
            name: 'Delete',
            onClick: () => {
                console.log('you clicked delete:', '3');
            },
            isDestructiveAction: true,
        },
    ];

    const [selectedCards, updateSelectedCards] = useState([] as any);
    const [favoritedCards, updateFavoritedCards] = useState([] as any);

    const onSelectChange = (rowId: string) => {
        const isSelected = (selectedCards as any).includes(rowId);

        if (isSelected) {
            updateSelectedCards(selectedCards.filter((id: string) => id !== rowId));
        } else {
            updateSelectedCards([rowId, ...selectedCards]);
        }
    };

    const onFavoriteChange = (rowId: string) => {
        const isFavorited = (favoritedCards as any).includes(rowId);

        if (isFavorited) {
            updateFavoritedCards(favoritedCards.filter((id: string) => id !== rowId));
        } else {
            updateFavoritedCards([rowId, ...favoritedCards]);
        }
    };
    return (<div style={{minHeight: '435px'}}>
                                <Card
                                    id="card-1"
                                    title="Juice"
                                    defaultMenuPosition={exampleState.isMenuPositionChanged ? "top-right" : undefined}
                                    subtitle={exampleState.hasSubtitle ? `27 Feb 2020` : undefined}
                                    href="https://cmds.campmon.com/"
                                    label="Juice"
                                    isLoading={exampleState.isLoading}
                                    isFavoriteEnabled={exampleState.isFavoriteEnabled}
                                    onFavorite={() => onFavoriteChange('card-1')}
                                    isFavorited={favoritedCards.includes('card-1')}
                                    thumbnailUrl={
                                        exampleState.thumbnail === 'url' || exampleState.thumbnail === 'slot'
                                            ? `https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.trbimg.com%2Fimg-5939735e%2Fturbine%2Fct-lizzo-ott-20170606&f=1&nofb=1`
                                            : undefined
                                    }
                                    actions={exampleState.hasActions ? cardActions : undefined}
                                    isSelectable={exampleState.isSelectable}
                                    onSelect={() => onSelectChange('card-1')}
                                    isSelected={
                                        exampleState.isSelectable && selectedCards.includes('card-1') ? true : false
                                    }
                                    isSelectableVisible={selectedCards.length >= 1 ? true : undefined}
                                    customActionSlot={
                                        exampleState.hasCustomActions ? (
                                            <div>
                                                <button style={{padding: '2px 8px', border: '1px solid #ddd'}}>
                                                    Copy
                                                </button>
                                            </div>
                                        ) : (
                                            undefined
                                        )
                                    }
                                />
                            </div>);
}



const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    ...cardExamples,
    {
        name: 'Default',
        category: 'Card layout',
        component: CardLayoutExample,
    },
    {
        name: 'Default',
        category: 'Custom action slot',
        component: AdditionalSlotsExample,
    },
    {
        name: 'No actions',
        category: 'Custom action slot',
        component: SoloAdditionalSlotsExample,
    },
    {
        name: 'Always visible',
        category: 'Custom action slot',
        component: AdditionalSlotsAlwaysVisibleExample,
    },
    {
        name: 'With favourite',
        category: 'Custom action slot',
        component: AdditionalSlotsWithFavouriteExample,
    },
    {
        name: 'With custom overflow position',
        category: 'Card',
        component: CustomOverflowPosition,
    },
    ...cardStatesExamples,
    ...selectableCardExamples,
    ...favouriteExamples,
    ...titleIconExamples,
    ...titleContentExamples,
];

export {examples};
