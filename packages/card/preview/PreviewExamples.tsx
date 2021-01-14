import React, {useState} from 'react';
import {Card} from '../src/index';
import './Preview.css';

import {staticExamples} from './StaticExamples';
import {interactiveLayoutAndThumbnailExamples} from './interactiveLayoutAndThumbnailExamples';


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
    ...interactiveLayoutAndThumbnailExamples,
    ...staticExamples,
];

export {examples};
