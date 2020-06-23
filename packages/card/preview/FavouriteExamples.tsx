import React, {Component} from 'react';
import {Card, CardThumbnailIcon} from '../src/index';
import {StarIcon, CloseIcon, DownloadIcon} from '@cmds/icon';
import {Tooltip} from '@cmds/tooltip';
import {CardLayout} from '@cmds/card-layout';


const designSpamTestData = [
    {
        id: 'one',
        title: 'Outlook 2016',
        subtitle: 'Windows 7',
        href: 'https://cmds.campmon.com/',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.emailonacid.com%2Fimages%2Fblog_images%2Findustrynews%2F2015%2Foutlookmigration%2Foutlookmigration1.jpg&f=1&nofb=1',
        isFavoriteEnabled: true,
        actions: [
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
            },
            {
                id: 'delete-campaign',
                name: 'Delete',
                onClick: () => {
                    console.log('you clicked delete');
                },
                isDestructiveAction: true,
            },
        ],
    },
    {
        id: 'two',
        title: 'Outlook.com',
        subtitle: 'Windows 7',
        href: 'https://cmds.campmon.com/',
        thumbnailUrl: '',
        isFavoriteEnabled: true,
        isLoading: true,
    },
    {
        id: 'three',
        title: 'Gmail',
        subtitle: 'Windows 7',
        href: 'https://cmds.campmon.com/',
        thumbnailUrl: '',
        isFavoriteEnabled: true,
        isLoading: true,
    },
    {
        id: 'four',
        title: 'iPhone X',
        subtitle: 'iOS 12',
        href: 'https://cmds.campmon.com/',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Freallygoodemails.com%2Fwp-content%2Fuploads%2F2014%2F04%2FEmail-Newsletter-Design-from-Campaign-Monitor_Mobile.jpg&f=1&nofb=1',
        isFavoriteEnabled: true,
    },
    {
        id: 'five',
        title: 'iPhone 11',
        subtitle: 'iOS 12',
        href: 'https://cmds.campmon.com/',
        thumbnailSlot: <p>Could not load results</p>,
        isFavoriteEnabled: true,
    },
    {
        id: 'six',
        title: 'Pixel Gmail',
        subtitle: 'Android 8',
        href: 'https://cmds.campmon.com/',
        thumbnailUrl: '',
        isFavoriteEnabled: true,
        isLoading: true,
    }
];


class FavoriteSelectableCardsExample extends Component<{}, FavoriteCardsState> {
    constructor(props) {
        super(props);

        this.state = {
            favoritedCards: [],
            selectedCards: [],
        };
    }

    onFavoriteChange = (cardId: string) => {
        const {favoritedCards} = this.state;
        const isCardFavorited = favoritedCards.includes(cardId);

        this.setState({
            favoritedCards: isCardFavorited
                ? favoritedCards.filter(id => id !== cardId)
                : [cardId, ...favoritedCards]
        });
    }

    onSelectChange = (cardId: string) => {
        const {selectedCards} = this.state;
        const isCardSelected = selectedCards.includes(cardId);

        this.setState({
            selectedCards: isCardSelected
                ? selectedCards.filter(id => id !== cardId)
                : [cardId, ...selectedCards]
        });
    }

    render() {
        const {favoritedCards, selectedCards} = this.state;

        return (
            <CardLayout>
                {designSpamTestData.map(item => {
                    return (
                        <Card
                            id={item.id}
                            title={item.title}
                            subtitle={item.subtitle}
                            href={item.href}
                            thumbnailUrl={item.thumbnailUrl}
                            isFavoriteEnabled={item.isFavoriteEnabled}
                            isFavorited={favoritedCards.includes(item.id)}
                            onFavorite={() => this.onFavoriteChange(item.id)}
                            isSelectable={true}
                            isSelectableVisible={selectedCards.length >= 1 ? true : undefined}
                            isSelected={selectedCards.includes(item.id)}
                            isActionsHidden={selectedCards.length > 0}
                            onSelect={() => this.onSelectChange(item.id)}
                            isLoading={item.isLoading}
                            thumbnailSlot={item.thumbnailSlot}
                            actions={item.actions}
                        />
                    );
                })}
            </CardLayout>
        );
    }
}


const FavoriteSelectableCards = () => (
    <FavoriteSelectableCardsExample />
);


interface FavoriteCardsState {
    favoritedCards: string[];
    selectedCards?: string[];
}

class FavoriteCards extends Component<{}, FavoriteCardsState> {
    constructor(props) {
        super(props);

        this.state = {
            favoritedCards: [],
        };
    }

    onFavoriteChange = (cardId: string) => {
        const {favoritedCards} = this.state;
        const isCardFavorited = favoritedCards.includes(cardId);

        this.setState({
            favoritedCards: isCardFavorited
                ? favoritedCards.filter(id => id !== cardId)
                : [cardId, ...favoritedCards]
        });
    }

    render() {
        const {favoritedCards} = this.state;

        return (
            <CardLayout>
                {designSpamTestData.map(item => {
                    return (
                        <Card
                            id={item.id}
                            title={item.title}
                            subtitle={item.subtitle}
                            href={item.href}
                            thumbnailUrl={item.thumbnailUrl}
                            isFavoriteEnabled={item.isFavoriteEnabled}
                            isFavorited={favoritedCards.includes(item.id)}
                            onFavorite={() => this.onFavoriteChange(item.id)}
                            isLoading={item.isLoading}
                            thumbnailSlot={item.thumbnailSlot}
                            actions={item.actions}
                        />
                    );
                })}
            </CardLayout>
        );
    }
}

const DesignSpamTest = () => (
    <FavoriteCards />
);

export const favouriteExamples = [

    {
        name: 'Favorite and selectable',
        category: 'Favorite',
        component: FavoriteSelectableCards,
    },

    {
        name: 'Design and spam test',
        category: 'Favorite',
        component: DesignSpamTest,
    },
];