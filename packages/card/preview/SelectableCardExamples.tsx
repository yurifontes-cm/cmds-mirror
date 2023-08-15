import React, {useState} from 'react';
import classNames from 'classnames';
import {Card, CardThumbnailIcon} from '../src/index';
import {Tooltip} from '@cmds/tooltip';
import {Icon} from '@cmds/icon';
import {Choice} from '@cmds/choice';
import {CardLayout} from '@cmds/card-layout';
import {PreviewIcon} from './PreviewIcon';
import {ABTestIcon} from './ABTestIcon';

import {iconCardActions, multipleCards} from './cardData';

const controls = [
    {
        name: 'Title',
        id: 'title',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Styled title',
                id: 'styled',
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
        name: 'Subtitle',
        id: 'subtitle',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default-subtitle',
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
                name: 'Content',
                id: 'hasContent',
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
                name: 'Custom actions',
                id: 'hasCustomActions',
            },
            {
                name: 'Menu position reversed',
                id: 'isMenuPositionChanged',
            },
        ]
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
        isSelectable: true,
        title: 'default',
        subtitle: 'default-subtitle',
        hasContent: false,
        hasCustomActions: false,
        isMenuPositionChanged: false,
        isLoading: false,
        isActive: false,
        isHighlighted: false,
    },
}

const InteractiveSelectableCardExample = ({controlState: exampleState}) => {

    const [selectedCards, setSelectedCards] = useState([]);

    const onSelectChange = (cardId: string) => {
        const isSelected = selectedCards.includes(cardId);

        return isSelected ? setSelectedCards(selectedCards.filter(id => id !== cardId)) : setSelectedCards([cardId, ...selectedCards]);
    }

    const shouldShowTitleIcon = exampleState.title === 'one' || exampleState.title === 'two';

    const showTitleIcon = {
        'default': undefined,
        'one': <ABTestIcon />,
        'two':
            <div className="cmds-g-layout-vertical-center">
                <span style={{marginRight: '0.5rem'}}>
                    <PreviewIcon />
                </span>
                <ABTestIcon />
            </div>,
    }

    const getSubtitle = (date: string) => {
        if (exampleState.subtitle === 'custom') {
            return <Tooltip
                id="example-tooltip"
                type="infotip"
                width="auto"
                tooltipTriggerSlot={<div className="cmds-g-typography-small">Last edited {date}</div>}
                tooltipSlot={<div>{date} at 4:10pm</div>}
            />
        } else {
            return `Last edited ${date}`;
        }
    }

    return (
        <div className={classNames({
            [`c-card-preview-${exampleState.theme}-theme`]: exampleState.theme,
        })}>
        <CardLayout>
            {multipleCards.map((card: any, index: number) => {
                return (
                    <Card
                        key={`card-key-${index}`}
                        id={card.id}
                        title={exampleState.title === 'styled' ? <h3 className="cmds-typography-subtitle">{card.title}</h3> : card.title}
                        titleIcon={shouldShowTitleIcon && showTitleIcon[exampleState.title]}
                        subtitle={getSubtitle(card.lastEdited)}
                        actions={card.actions}
                        defaultMenuPosition={exampleState.isMenuPositionChanged ? 'right' : undefined}
                        thumbnailUrl={card.thumbnailUrl}
                        href={card.href}
                        isLoading={exampleState.isLoading}
                        isSelected={exampleState.isSelectable && selectedCards.includes(card.id)}
                        isActionsHidden={selectedCards.length > 0}
                        onSelect={() => onSelectChange(card.id)}
                        label={card.title}
                        isActive={exampleState.isActive}
                        isHighlighted={exampleState.isHighlighted}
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
                        {exampleState.hasContent ? card.description : undefined}
                    </Card>
                );
            })}
        </CardLayout>
        </div>
    )
}

const SelectableCardInheritance = () => (
    <Card
        onSelect={() => {
            console.log('hello, you clicked');
        }}
        id="first"
        title="Living in Another World"
        subtitle="Last edited 31 Dec 2019"
        actions={iconCardActions(1)}
        thumbnailUrl="https://media.npr.org/assets/img/2014/04/25/zaeh_neontrees_shot02-49_credit-andrew-zaeh-061a51241093464d7a88793176d6b36291899b28-s1100-c15.jpg"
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
        name: 'Multiple Cards',
        category: 'Interactive',
        component: InteractiveSelectableCardExample,
        controlSetup,
    },
    {
        name: 'Choice inheritance test',
        category: 'Selectable Card',
        component: SelectableCardInheritance,
    },
]