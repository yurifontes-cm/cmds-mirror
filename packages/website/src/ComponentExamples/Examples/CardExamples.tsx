import React, {useState, Component} from 'react';
import {generateCodeSample} from './exampleHelpers';
import {Box} from '@cmds/box';
import {Button} from '@cmds/button';
import {Toggle} from '@cmds/toggle';
import {Choice} from '@cmds/choice';
import {Divider} from '@cmds/divider';
import {CardLayout} from '@cmds/card-layout';
import {Card} from '@cmds/card';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';
import {StarIcon} from '@cmds/icon';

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
        id: 'card-1',
        title: 'Juice',
        lastEdited: '9 Jan 2020',
        thumbnailUrl:
            'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.trbimg.com%2Fimg-5939735e%2Fturbine%2Fct-lizzo-ott-20170606&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(1),
        description:
            'If I’m shinin’, everybody gonna shine. I was born like this, don’t even gotta try, I’m like chardonnay, get better over time',
    },
    {
        id: 'card-2',
        title: 'I Need A Woman',
        lastEdited: '2 Jan 2020',
        thumbnailUrl:
            'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.Inj6WkK4RX0EoWAcDiLLlQHaE6%26pid%3DApi&f=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(2),
        description:
            'Paint it red and yellow, white, and don’t forget the skull. Give it just some mellow vibes. Try not to make it dull. Give it time and she’ll be all mine, just like Juliet',
    },
    {
        id: 'card-3',
        title: 'Living in Another World',
        lastEdited: '26 Dec 2019',
        thumbnailUrl:
            'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Ffirst-avenue.com%2Fsites%2Fdefault%2Ffiles%2Fimages%2Fevents%2FNeon-Trees-Pop-Psychology.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(3),
        description:
            'There’s a part in me that belongs, I’m feeling it coming, it’s gone. I’ll always know there’s a part that won’t let go',
    },
    {
        id: 'card-4',
        title: 'Create your own spooky pumpkins, cakepops, and more!',
        lastEdited: '15 Nov 2019',
        thumbnailUrl:
            'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%3Fid%3DOIP.4y2IWRL5ERzediiMHu7OowHaFj%26pid%3DApi&f=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(4),
        description: 'We share some ideas on Halloween treats',
    },
    {
        id: 'card-5',
        title: 'Everything I Do Is Replaced By Two',
        lastEdited: '9 Nov 2019',
        thumbnailUrl:
            'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fawol.junkee.com%2Fwp-content%2Fuploads%2F2014%2F12%2Funnamed2.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(5),
        description: 'Jeremy Neale’s new single will be followed by an album in February 2020',
    },
    {
        id: 'card-6',
        title: 'Sharing our recipe for shoyu ramen',
        lastEdited: '19 Oct 2019',
        thumbnailUrl:
            'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fangsarap.net%2Fwp-content%2Fuploads%2F2014%2F09%2FShoyu-Ramen-Wide.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(6),
        description: 'Get a load of yummy goodness in this famous Japanese noodle soup dish',
    },
    {
        id: 'card-7',
        title: 'How to prepare your garden for winter',
        lastEdited: '1 Oct 2019',
        thumbnailUrl:
            'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ffthmb.tqn.com%2FZq8B2fhvJI2NzbEwhIag0Kkn0kc%3D%2F5126x3411%2Ffilters%3Afill(auto%2C1)%2Fyoung-woman-gardening-169060309-57686b0c3df78ca6e427a4b5.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(7),
        description:
            'Living in the northern hemisphere? We’ve got you covered with how to make sure your garden is easy to manage once it gets out of the colder months.',
    },
    {
        id: 'card-8',
        title: 'Perfect that ring stack with 10% off 💍',
        lastEdited: '23 Sep 2019',
        thumbnailUrl:
            'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2F736x%2F25%2F72%2F44%2F257244f2a498187bd8fba4de42b0b11e.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(8),
        description:
            'Elevate your outfit with any of the rings from our collection. With our package deals, you can save even more! All our jewellery is made with sterling silver 925.',
    },
];

interface CardActionsData {
    id: string;
    name: string;
    href?: string;
    onClick?: () => void;
    isDestructiveAction?: boolean;
    iconSlot?: React.ReactNode | React.ReactNode[];
}

interface DataItem {
    id: string;
    title: string;
    lastEdited: string;
    thumbnailUrl: string;
    href: string;
    actions: CardActionsData[];
    description: string;
}

interface SelectableCardProps {
    data: DataItem[];
    setExampleCode: React.ReactNode;
}

interface SelectableCardState {
    hasCustomActions: boolean;
    hasActions: boolean;
    hasDescription: boolean;
    hasThumbnail: boolean;
    isLoading: boolean;
    favoritedCards: string[];
    isSelectable: boolean;
    selectedCards: string[];
    [stateKey: string]: boolean | string[];
}

enum SelectableKeys {
    hasThumbnail = 'hasThumbnail',
    hasDescription = 'hasDescription',
    hasActions = 'hasActions',
    hasCustomActions = 'hasCustomActions',
    isLoading = 'isLoading',
}

enum ToggleAttributesKeys {
    isFavoriteEnabled = 'isFavoriteEnabled',
}

class SelectableCards extends Component<SelectableCardProps, SelectableCardState> {
    constructor(props) {
        super(props);

        this.state = {
            hasActions: true,
            hasCustomActions: false,
            hasDescription: true,
            hasThumbnail: true,
            isLoading: false,
            isSelectable: true,
            favoritedCards: [],
            selectedCards: [],
        };
    }

    onSelectChange = (cardId: string) => {
        const {selectedCards} = this.state;
        const isSelected = selectedCards.includes(cardId);

        this.setState({
            selectedCards: isSelected ? selectedCards.filter((id) => id !== cardId) : [cardId, ...selectedCards],
        });
    };

    onFavoriteChange = (cardId: string) => {
        const {favoritedCards} = this.state;
        const isFavorited = favoritedCards.includes(cardId);

        this.setState({
            favoritedCards: isFavorited ? favoritedCards.filter((id) => id !== cardId) : [cardId, ...favoritedCards],
        });
    };

    deselectAll = () => {
        this.setState({selectedCards: []});
    };

    toggleSelected = () => {
        const {selectedCards} = this.state;
        const {data} = this.props;

        if (selectedCards.length >= 2) {
            this.deselectAll();
        } else {
            const allCards = data.map((item) => item.id);
            this.setState({selectedCards: allCards});
        }
    };

    toggleConfigValue = (stateKey: string) => () => {
        this.setState((currentState) => {
            const currentValue = currentState[stateKey];

            return {
                [stateKey]: !currentValue,
            };
        });
    };

    toggleSelectable = () => {
        const {isSelectable} = this.state;

        this.setState({
            isSelectable: !isSelectable,
        });

        this.deselectAll();
    };

    toggleChoice = (stateKey: string) => () => {
        this.setState((currentState) => {
            const currentValue = currentState[stateKey];

            return {
                [stateKey]: !currentValue,
            };
        });
    };

    render() {
        const {
            hasActions,
            hasCustomActions,
            hasDescription,
            hasThumbnail,
            isLoading,
            favoritedCards,
            isFavoriteEnabled,
            isSelectable,
            selectedCards,
        } = this.state;

        const actionButtonText = selectedCards.length >= 2 ? 'Deselect all cards' : 'Select all cards';

        const {setExampleCode} = this.props;

        const bridgingStateProps = {
            customActionSlot: hasCustomActions,
            actions: hasActions,
            thumbnailUrl: hasThumbnail,
            children: hasDescription,
            isLoading,
            isSelectable,
            isFavoriteEnabled,
        };

        const codeSampleConfig = {
            componentName: `Card`,
            defaultProperties: `id="card-1"
    title="Juice"
    subtitle="27 Feb 2020"
    href="https://cmds.campmon.com/"
    label="Juice"`,
            implicitProperties: {
                actions: false,
                children: false,
                thumbnailUrl: false,
                isFavoriteEnabled: false,
                isLoading: false,
                isSelectable: false,
            },
            children: '',
            conditionalProperties: {
                children: {
                    true: {
                        children: `If I’m shinin’, everybody gonna shine. I was born like this, don’t even gotta try, I’m like chardonnay, get better over time`,
                    },
                },
                customActionSlot: {
                    true: {
                        customActionSlot: `<div>
        <button style={{padding: '2px 8px', border: '1px solid #ddd'}}>
            Copy
        </button>
    </div>`,
                    },
                },
                thumbnailUrl: {
                    true: {
                        thumbnailUrl: `https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.trbimg.com%2Fimg-5939735e%2Fturbine%2Fct-lizzo-ott-20170606&f=1&nofb=1`,
                    },
                },
                actions: {
                    true: {
                        actions: `[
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
    ]`,
                    },
                },
                isLoading: {
                    true: {
                        isLoading: 'true',
                    },
                },
                isSelectable: {
                    true: {
                        isSelectable: 'true',
                        onSelect: `() => { console.log('pass your own function') }`,
                    },
                },
                isFavoriteEnabled: {
                    true: {
                        isFavoriteEnabled: 'true',
                        onFavorite: `() => { console.log('pass your own function') }`,
                    },
                },
            },
            properties: {
                children: {
                    type: 'string',
                    disabledBy: {},
                },
                thumbnailUrl: {
                    type: 'string',
                    disabledBy: {},
                },
                actions: {
                    type: 'function',
                    disabledBy: {},
                },
                isLoading: {
                    type: 'boolean',
                    disabledBy: {},
                },
                isSelectable: {
                    type: 'boolean',
                    disabledBy: {},
                },
                customActionSlot: {
                    type: 'string',
                    disabledBy: {},
                },
                isFavoriteEnabled: {
                    type: 'boolean',
                    disabledBy: {},
                },
            },
        };

        const codeSample = generateCodeSample(codeSampleConfig, bridgingStateProps);

        setExampleCode(codeSample);

        return (
            <React.Fragment>
                <Spacing below="large">
                    <Box appearance="dark">
                        <Spacing inside="base">
                            <Spacing below="base">
                                <h3 className="cmds-font-size--large">Component preview configuration</h3>
                            </Spacing>
                            <div>
                                <Choice
                                    disabled={this.state.isLoading}
                                    checked={this.state.hasThumbnail}
                                    type="checkbox"
                                    name="interactive-cards"
                                    label="Thumbnail images"
                                    id="thumbnail"
                                    onChange={this.toggleConfigValue(SelectableKeys.hasThumbnail)}
                                />
                                <Choice
                                    checked={this.state.hasDescription}
                                    type="checkbox"
                                    name="interactive-cards"
                                    label="Summary or description"
                                    id="description"
                                    onChange={this.toggleConfigValue(SelectableKeys.hasDescription)}
                                />
                                <Choice
                                    disabled={selectedCards.length > 0}
                                    checked={this.state.hasActions}
                                    type="checkbox"
                                    name="interactive-cards"
                                    label="Actions menu"
                                    id="actions"
                                    onChange={this.toggleConfigValue(SelectableKeys.hasActions)}
                                />
                                <Choice
                                    disabled={selectedCards.length > 0}
                                    checked={this.state.hasCustomActions}
                                    type="checkbox"
                                    name="interactive-cards"
                                    label="Custom actions (appear on hover)"
                                    id="custom-actions"
                                    onChange={this.toggleConfigValue(SelectableKeys.hasCustomActions)}
                                />
                                <Choice
                                    disabled={!this.state.hasThumbnail}
                                    type="checkbox"
                                    name="interactive-cards"
                                    label="Loading state"
                                    id="loading"
                                    onChange={this.toggleConfigValue(SelectableKeys.isLoading)}
                                />
                            </div>
                            <Divider spacing="base" />
                            <div className="cmds-g-layout-pinned">
                                <Button
                                    appearance="secondary"
                                    size="small"
                                    isDisabled={!isSelectable ? true : false}
                                    onClick={this.toggleSelected}>
                                    {actionButtonText}
                                </Button>
                                <Spacing between="small">
                                    <Toggle
                                        checked={isSelectable}
                                        id="toggle"
                                        label="Selectable cards"
                                        onChange={this.toggleSelectable}
                                    />
                                    <Toggle
                                        checked={isFavoriteEnabled}
                                        id="toggle-favorite"
                                        label="Favorite enabled"
                                        onChange={this.toggleChoice(ToggleAttributesKeys.isFavoriteEnabled)}
                                    />
                                </Spacing>
                            </div>
                            <Divider spacing="base" />
                            <CardLayout isSelectable={isSelectable}>
                                {cards.map((card: any, index: number) => {
                                    return (
                                        <Card
                                            id={card.id}
                                            title={card.title}
                                            subtitle={`Last edited ${card.lastEdited}`}
                                            actions={hasActions && card.actions}
                                            thumbnailUrl={hasThumbnail ? card.thumbnailUrl : undefined}
                                            href={card.href}
                                            customActionSlot={
                                                hasCustomActions && (
                                                    <div>
                                                        <button style={{padding: '2px 8px', border: '1px solid #ddd'}}>
                                                            Copy
                                                        </button>
                                                    </div>
                                                )
                                            }
                                            isLoading={isLoading}
                                            isFavoriteEnabled={isFavoriteEnabled}
                                            onFavorite={() => this.onFavoriteChange(card.id)}
                                            isFavorited={favoritedCards.includes(card.id)}
                                            isSelectable={isSelectable}
                                            isSelectableVisible={selectedCards.length >= 1 ? true : undefined}
                                            isSelected={isSelectable && selectedCards.includes(card.id) ? true : false}
                                            isActionsHidden={selectedCards.length > 0}
                                            onSelect={() => this.onSelectChange(card.id)}
                                            label={card.title}>
                                            {hasDescription && card.description && card.description}
                                        </Card>
                                    );
                                })}
                            </CardLayout>
                        </Spacing>
                    </Box>
                </Spacing>
            </React.Fragment>
        );
    }
}

const CardExamples = () => {
    const [exampleCode, setExampleCode] = useState('');

    return (
        <React.Fragment>
            <Spacing below="large">
                <SelectableCards data={cards} setExampleCode={setExampleCode} />
            </Spacing>
            <h3 className="doc-h3">Code sample</h3>
            <Codeblock>{exampleCode}</Codeblock>
        </React.Fragment>
    );
};

export {CardExamples};
