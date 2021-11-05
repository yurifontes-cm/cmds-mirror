import React, {useState} from 'react';
import classNames from 'classnames';
import {Card} from '../src/index';
import {Button} from '@cmds/button';
import {Tooltip} from '@cmds/tooltip';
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
        ]
    },
    {
        name: 'Advanced customisation 🤪',
        id: 'advanced',
        type: 'options',
        values: [
            {
                name: 'Custom title',
                id: 'hasCustomTitle',
            },
            {
                name: 'Custom subtitle',
                id: 'hasCustomSubtitle',
            },
            {
                name: 'Custom content',
                id: 'hasCustomContent',
            },
            {
                name: 'Thumbnail is linked',
                id: 'isThumbnailLinked',
            },
            {
                name: 'Title is linked',
                id: 'isTitleLinked',
            },
            {
                name: 'Custom properties',
                id: 'hasCustomProps',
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
        hasCustomTitle: false,
        hasCustomSubtitle: false,
        hasCustomContent: false,
        isThumbnailLinked: true,
        isTitleLinked: true,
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

    const showSubtitle = (cardHasCustomSubtitle: boolean) => {
        const showCustomSubtitle = (
            <Tooltip
                id="example-tooltip"
                type="infotip"
                width="auto"
                tooltipTriggerSlot={<div className="cmds-g-typography-small">Last edited yesterday</div>}
                tooltipSlot={<div>Wed, 3 Nov 2021 at 4:10pm</div>}
            />
        );

        return cardHasCustomSubtitle ? showCustomSubtitle : `27 Feb 2020`;
    }

    return (
        <div
            style={{minHeight: '435px'}}
            className={classNames({
                'c-preview': true,
                'c-preview--has-custom-properties': exampleState.hasCustomProps,
            })}
        >
            <Card
                id="card-1"
                isThumbnailLinked={exampleState.isThumbnailLinked}
                isTitleLinked={exampleState.isTitleLinked}
                titleContent={exampleState.hasCustomTitle && <h3 className="cmds-typography-subtitle">I’m cryyyyyin’ ’cause I loooooove you</h3>}
                title={!exampleState.hasCustomTitle && `Blame it on my juice baby`}
                defaultMenuPosition={exampleState.isMenuPositionChanged ? "top-right" : undefined}
                subtitle={exampleState.hasSubtitle ? showSubtitle(exampleState.hasCustomSubtitle) : undefined}
                href="https://cmds.campmon.com/"
                label="Juice"
                isLoading={exampleState.isLoading}
                isFavoriteEnabled={exampleState.isFavoriteEnabled}
                onFavorite={() => onFavoriteChange('card-1')}
                isFavorited={favoritedCards.includes('card-1')}
                thumbnailUrl={exampleState.thumbnail === 'url' ? `https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.trbimg.com%2Fimg-5939735e%2Fturbine%2Fct-lizzo-ott-20170606&f=1&nofb=1` : undefined}
                thumbnailSlot={exampleState.thumbnail === 'slot' && <img src="https://www.rollingstone.com/wp-content/uploads/2020/05/CarlyRae.jpg" />}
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
            >
                {exampleState.hasCustomContent && (
                    <React.Fragment>
                    <div>Aw hello hello</div>
                    <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                        <Button
                            id="preview"
                            appearance="outline"
                            onClick={() => { console.log('do something')}}
                            size="small"
                        >
                            I love you too
                        </Button>
                        <Button
                            id="preview"
                            appearance="text"
                            onClick={() => { console.log('do something')}}
                            size="small"
                        >
                            Nah
                        </Button>
                    </div>
                    </React.Fragment>
                )}
            </Card>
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
