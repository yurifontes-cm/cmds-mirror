import React, {useState} from 'react';
import classNames from 'classnames';
import {Card, CardThumbnailIcon} from '../src/index';
import {Icon} from '@cmds/icon';
import {Button} from '@cmds/button';
import {Tooltip} from '@cmds/tooltip';
import './Preview.css';
import {PreviewIcon} from './PreviewIcon';
import {ABTestIcon} from './ABTestIcon';

import {selectableCardExamples} from './SelectableCardExamples';
import {baseCardExamples} from './BaseCardExamples';


const controls = [
    {
        name: 'Title icon',
        id: 'titleIcon',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: '1 title icon',
                id: 'one',
            },
            {
                name: '2 title icons',
                id: 'two',
            },
        ],
    },
    {
        name: 'Title',
        id: 'title',
        type: 'options',
        values: [
            {
                name: 'Custom title',
                id: 'hasCustomTitle',
            },
            {
                name: 'Title is linked',
                id: 'isTitleLinked',
            },
        ],
    },
    {
        name: 'Subtitle',
        id: 'subtitle',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Custom (with infotip)',
                id: 'custom',
            },
        ]
    },
    {
        name: 'Content',
        id: 'content',
        type: 'options',
        values: [
            {
                name: 'Custom content',
                id: 'hasCustomContent',
            },
        ]
    },
    {
        name: 'Actions',
        id: 'actions',
        type: 'options',
        values: [
            {
                name: 'Selectable',
                id: 'isSelectable',
            },
            {
                name: 'Actions menu',
                id: 'hasActions',
            },
            {
                name: 'Custom actions',
                id: 'hasCustomActions',
            },
            {
                name: 'Menu position reversed',
                id: 'isMenuPositionChanged',
            },
            {
                name: 'Favourite',
                id: 'isFavouriteEnabled',
            },
        ]
    },
    {
        name: 'Other',
        id: 'other',
        type: 'options',
        values: [
            {
                name: 'Thumbnail is linked',
                id: 'isThumbnailLinked',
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
                name: 'SVG',
                id: 'svg',
                disableRule: (exampleState: any) => {
                    return exampleState.isLoading === true;
                },
            },
            {
                name: 'None',
                id: 'empty',
                disableRule: (exampleState: any) => {
                    return exampleState.isLoading === true;
                },
            },
        ],
    },
    {
        name: 'States',
        id: 'states',
        type: 'options',
        values: [
            {
                name: 'Loading state',
                id: 'isLoading',
                disableRule: (exampleState: any) => {
                    return exampleState.thumbnail === 'empty';
                },
            },
            {
                name: 'Active (selected)',
                id: 'isActive',
            },
            {
                name: 'Highlighted (for transition)',
                id: 'isHighlighted',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'theme-none',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    }
];

const controlSetup = {
    controls,
    defaultState: {
        thumbnail: 'url',
        isSelectable: true,
        hasActions: true,
        titleIcon: 'none',
        subtitle: 'default',
        isFavouriteEnabled: false,
        hasCustomTitle: false,
        hasCustomContent: false,
        isThumbnailLinked: true,
        isTitleLinked: true,
        hasCustomActions: false,
        isMenuPositionChanged: false,
        isLoading: false,
        isActive: false,
        isHighlighted: false,
        theme: 'theme-none',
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
    const [favouritedCards, updateFavouritedCards] = useState([] as any);

    const onSelectChange = (rowId: string) => {
        const isSelected = (selectedCards as any).includes(rowId);

        if (isSelected) {
            updateSelectedCards(selectedCards.filter((id: string) => id !== rowId));
        } else {
            updateSelectedCards([rowId, ...selectedCards]);
        }
    };

    const onFavouriteChange = (rowId: string) => {
        const isFavourited = (favouritedCards as any).includes(rowId);

        if (isFavourited) {
            updateFavouritedCards(favouritedCards.filter((id: string) => id !== rowId));
        } else {
            updateFavouritedCards([rowId, ...favouritedCards]);
        }
    };

    const showSubtitle = {
        'default': '7 Feb 2022',
        'custom':
            <Tooltip
                id="example-tooltip"
                type="infotip"
                width="auto"
                tooltipTriggerSlot={<div className="cmds-g-typography-small">Last edited yesterday</div>}
                tooltipSlot={<div>Tue, 8 Feb 2022 at 4:10pm</div>}
            />,
    }

    const showTitleIcon = {
        'none': undefined,
        'one': <ABTestIcon />,
        'two':
            <div className="cmds-g-layout-vertical-center">
                <span style={{marginRight: '0.5rem'}}>
                    <PreviewIcon />
                </span>
                <ABTestIcon />
            </div>,
    }

    const shouldShowThumbnailSlot = exampleState.thumbnail === 'slot' || exampleState.thumbnail === 'svg';

    const showThumbnailSlot = {
        'slot': <img src="https://www.rollingstone.com/wp-content/uploads/2020/05/CarlyRae.jpg" />,
        'svg':
            <CardThumbnailIcon>
                <svg width="50" height="42" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M48 .5c-.621 0-1.5.94-1.5 1.62v37.76c0 .81.871 1.62 1.5 1.62s1.5-.81 1.5-1.62V2.12c0-.67-.871-1.62-1.5-1.62m-26.15 33h-3.087c-.668 0-.937-.275-1.206-.825l-2.29-5.91H7.482L5.2 32.674c-.13.408-.399.825-.937.825H1.038c-.4 0-.538-.133-.538-.408 0-.133 0-.275.13-.408l8.724-23.5c.13-.409.399-.684.936-.684h2.689c.537 0 .806.275.936.683l8.455 23.359c.13.133.13.275.13.408-.113.417-.251.55-.65.55zM11.754 13.77C12.255 11.574 8.5 23.5 8.5 23.5h6c.008 0-3.367-11.926-2.746-9.73zm29.173 19.337h-1.79c-1.78 0-2.605-.924-2.88-2.121h-.132c-.824 1.325-3.296 2.514-5.351 2.514-4.935 0-7.274-4.105-7.274-8.602 0-6.089 3.703-9.398 7.681-9.398 1.923 0 3.845 1.189 4.66 2.386l.275-1.06c0-.394.275-.796.682-.796h2.339c.408 0 .682.265.682.795v12.186c0 .53.133.795.275 1.06.133.128.274.128.407.128h.275c.408 0 .682.129.682.53v1.856c.15.393-.124.522-.531.522zM35.5 21.24c-.71-1.074-2.427-1.741-3.857-1.741-2.288 0-4.143 1.88-4.143 5.5 0 2.954 1.144 5.5 3.857 5.5 1.855 0 3.57-1.343 4.143-2.417V21.24z"
                        fill="var(--cmds-interface-card-thumbnail-text-color)"
                    />
                </svg>
            </CardThumbnailIcon>,
    }

    return (
        <div
            style={{minHeight: '435px'}}
            className={classNames({
                'c-preview': true,
                'c-preview--has-custom-properties': exampleState.hasCustomProps,
                [`c-card-preview-${exampleState.theme}-theme`]: exampleState.theme,
            })}
        >
            <Card
                id="card-1"
                isThumbnailLinked={exampleState.isThumbnailLinked}
                isTitleLinked={exampleState.isTitleLinked}
                titleContent={exampleState.hasCustomTitle && <h3 className="cmds-typography-subtitle">I’m cryyyyyin’ ’cause I loooooove you</h3>}
                title={!exampleState.hasCustomTitle && `Blame it on my juice baby`}
                titleIcon={showTitleIcon[exampleState.titleIcon]}
                defaultMenuPosition={exampleState.isMenuPositionChanged ? 'right' : undefined}
                subtitle={showSubtitle[exampleState.subtitle]}
                href="https://cmds.campmon.com/"
                label="Juice"
                onFavourite={exampleState.isFavouriteEnabled ? () => onFavouriteChange('card-1') : undefined}
                isFavourited={favouritedCards.includes('card-1')}
                thumbnailUrl={exampleState.thumbnail === 'url' ? `https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.trbimg.com%2Fimg-5939735e%2Fturbine%2Fct-lizzo-ott-20170606&f=1&nofb=1` : undefined}
                thumbnailSlot={shouldShowThumbnailSlot && showThumbnailSlot[exampleState.thumbnail]}
                actions={exampleState.hasActions ? cardActions : undefined}
                onSelect={exampleState.isSelectable ? () => onSelectChange('card-1') : undefined}
                isSelected={
                    exampleState.isSelectable && selectedCards.includes('card-1') ? true : false
                }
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
                isLoading={exampleState.isLoading}
                isActive={exampleState.isActive}
                isHighlighted={exampleState.isHighlighted}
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
        name: 'Single Card',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    ...selectableCardExamples,
    ...baseCardExamples,
];

export {examples};
