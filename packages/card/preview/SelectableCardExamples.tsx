import React, {Component} from 'react';
import {Card, CardThumbnailIcon} from '../src/index';
import {StarIcon, CloseIcon, DownloadIcon} from '@cmds/icon';
import {Tooltip} from '@cmds/tooltip';
import {Choice} from '@cmds/choice';
import {CardLayout} from '@cmds/card-layout';


const iconCardActions = (id: number) => [
    {
        id: 'star',
        name: 'Favorite',
        onClick: () => {
            console.log('you clicked favorite');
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
]


const multipleCards = [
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
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Ffirst-avenue.com%2Fsites%2Fdefault%2Ffiles%2Fimages%2Fevents%2FNeon-Trees-Pop-Psychology.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(3),
        description: 'There’s a part in me that belongs, I’m feeling it coming, it’s gone. I’ll always know there’s a part that won’t let go',
    },
    {
        id: 'card-4',
        title: 'Create your own spooky pumpkins, cakepops, and more!',
        lastEdited: '15 Nov 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%3Fid%3DOIP.4y2IWRL5ERzediiMHu7OowHaFj%26pid%3DApi&f=1',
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

const SelectableCard = () => (
    <Card
        isSelectable={true}
        onSelect={() => {
            console.log('hello, you clicked');
        }}
        id="first"
        title="Living in Another World"
        subtitle="Last edited 31 Dec 2019"
        actions={iconCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Ffirst-avenue.com%2Fsites%2Fdefault%2Ffiles%2Fimages%2Fevents%2FNeon-Trees-Pop-Psychology.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/">
        There’s a part in me that belongs, I’m feeling it coming, it’s gone. I’ll always know there’s a part that won’t
        let go, and you tell me that it’s wrong and I should be moving on
    </Card>
);

interface SelectableCardState {
    selectedCards: string[];
}

class SelectableCards extends Component<{}, SelectableCardState> {
    constructor(props) {
        super(props);

        this.state = {
            selectedCards: [],
        };
    }

    onSelectChange = (cardId: string) => {
        const {selectedCards} = this.state;
        const isSelected = selectedCards.includes(cardId);

        this.setState({
            selectedCards: isSelected
                ? selectedCards.filter(id => id !== cardId)
                : [cardId, ...selectedCards]
        });
    }

    render() {
        const {selectedCards} = this.state;

        return (
            <CardLayout>
                {multipleCards.map((card: any, index: number) => {
                    return (
                        <Card
                            id={card.id}
                            title={card.title}
                            subtitle={`Last edited ${card.lastEdited}`}
                            actions={card.actions}
                            thumbnailUrl={card.thumbnailUrl}
                            href={card.href}
                            isLoading={card.isLoading}
                            isSelectable={true}
                            isSelectableVisible={selectedCards.length >= 1 ? true : undefined}
                            isSelected={selectedCards.includes(card.id)}
                            isActionsHidden={selectedCards.length > 0}
                            onSelect={() => this.onSelectChange(card.id)}
                            label={card.title}
                        >
                            {card.description}
                        </Card>
                    );
                })}
            </CardLayout>
        );
    }
}

const MultipleSelectableCards = () => (
    <SelectableCards />
);

const SelectableCardInheritance = () => (
    <Card
        isSelectable={true}
        onSelect={() => {
            console.log('hello, you clicked');
        }}
        id="first"
        title="Living in Another World"
        subtitle="Last edited 31 Dec 2019"
        actions={iconCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Ffirst-avenue.com%2Fsites%2Fdefault%2Ffiles%2Fimages%2Fevents%2FNeon-Trees-Pop-Psychology.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/">
        There’s a part in me that belongs, I’m feeling it coming, it’s gone. I’ll always know there’s a part that won’t
        let go, and you tell me that it’s wrong and I should be moving on
        <div style={{position: 'relative'}}>
            <div style={{
                backgroundColor: `#fff`,
                border: '1px solid #d2d7df',
                borderRadius: '3px',
                marginTop: `1rem`,
                padding: '1.5rem',
                position: 'absolute',
            }}>
                <Choice
                    type="checkbox"
                    onChange={() => {}}
                    id="seventies-1"
                    label="Baby come back"
                    name="songs"
                />
                <Choice
                    type="checkbox"
                    onChange={() => {}}
                    id="seventies-2"
                    label="Maggie May"
                    name="songs"
                />
                <Choice
                    type="checkbox"
                    onChange={() => {}}
                    id="seventies-3"
                    label="Rasputin"
                    name="songs"
                />
            </div>
        </div>
    </Card>
);


export const selectableCardExamples = [
 {
        name: 'Default',
        category: 'Selectable Card',
        component: SelectableCard,
    },
    {
        name: 'Multiple',
        category: 'Selectable Card',
        component: MultipleSelectableCards,
    },
    {
        name: 'Choice inheritance test',
        category: 'Selectable Card',
        component: SelectableCardInheritance,
    },
]