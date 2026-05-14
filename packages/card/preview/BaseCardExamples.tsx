import React, {useState} from 'react';
import classNames from 'classnames';
import {BaseCard, CardThumbnailIcon} from '../src/index';
import {Button} from '@cmds/button';
import {CardLayout} from '@cmds/card-layout';
import './Preview.css';

import {iconCardActions, multipleCards} from './cardData';

const controls = [
    {
        name: 'Content',
        id: 'content',
        type: 'options',
        values: [
            {
                name: 'Title',
                id: 'hasTitle',
                hideOption: (exampleState: any) => {
                    return exampleState.hasLinkedTitle === true;
                },
            },
            {
                name: 'Linked title (custom hover test)',
                id: 'hasLinkedTitle',
                hideOption: (exampleState: any) => {
                    return exampleState.hasTitle === true;
                },
            },
            {
                name: 'Content',
                id: 'hasContent',
            },
            {
                name: 'Has href',
                id: 'hasHref',
            },
        ],
    },
    {
        name: 'Thumbnail',
        id: 'thumbnail',
        type: 'union',
        values: [
            {
                name: 'URL',
                id: 'url',
            },
            {
                name: 'Slot',
                id: 'slot',
            },
        ],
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
    },
];

const controlSetup = {
    controls,
    defaultState: {
        hasTitle: true,
        hasContent: false,
        hasHref: true,
        hasCustomActions: false,
        isLoading: false,
        thumbnail: 'url',
        theme: 'theme-none',
    },
}

const InteractiveBaseCardExample = ({controlState: exampleState}) => {
    const hasCardContent = exampleState.hasTitle || exampleState.hasLinkedTitle || exampleState.hasContent;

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


    return (
        <div
            className={classNames({
            [`c-card-preview-${exampleState.theme}-theme`]: exampleState.theme,
        })}>
        <CardLayout>
            {multipleCards.map((card: any, index: number) => {
                return (
                    <BaseCard
                        className={classNames({
                            'c-preview-base-card': true,
                            'c-preview-base-card--custom': exampleState.thumbnail === 'slot',
                        })}
                        key={`card-key-${index}`}
                        id={card.id}
                        onSelect={exampleState.isSelectable ? () => onSelectChange('card-1') : undefined}
                        isSelected={
                            exampleState.isSelectable && selectedCards.includes('card-1') ? true : false
                        }
                        thumbnailUrl={exampleState.thumbnail === 'url' ? card.thumbnailUrl : undefined}
                        thumbnailSlot={exampleState.thumbnail === 'slot'
                            ? <div>
                                <img
                                    src="https://img.deploycreatesend.com/static/ts/r/56/11F/5B0/5611F5B0-620x760.jpg?1202115212"
                                    alt="thumbnail image"
                                />
                            </div> : undefined}
                        href={exampleState.hasHref && card.href}
                        isLoading={exampleState.isLoading}
                        label={card.title}
                        actionSlot={exampleState.hasCustomActions &&
                            <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                                <Button
                                    id={`select-${card.id}`}
                                    appearance="outline"
                                    onClick={() => {
 console.log('do something')
}}
                                    size="small"
                                >
                                    Select
                                </Button>
                                <Button
                                    id={`preview-${card.id}`}
                                    appearance="text"
                                    onClick={() => {
 console.log('do something')
}}
                                    size="small"
                                >
                                    Preview
                                </Button>
                            </div>
                        }
                    >
                        {hasCardContent &&
                            <React.Fragment>
                                {exampleState.hasTitle && <h3 className="cmds-typography-subtitle">{card.title}</h3>}
                                {exampleState.hasLinkedTitle && (
                                    <a className="c-preview-base-card__link" href="https://cmds.campmon.com/">
                                        <h3 className="cmds-typography-subtitle">{card.title}</h3>
                                    </a>
                                )}
                                {exampleState.hasContent && (
                                    <React.Fragment>
                                        <p>Last edited {card.lastEdited}</p>
                                        <p>{card.description}</p>
                                    </React.Fragment>
                                )}
                            </React.Fragment>
                        }
                    </BaseCard>
                );
            })}
        </CardLayout>
        </div>
    )
}

const classNameControlSetup = {
    controls: [
        {
            name: 'Theme',
            id: 'theme',
            type: 'union',
            values: [
                {name: 'None', id: 'theme-none'},
                {name: 'Dark', id: 'dark'},
            ],
        },
    ],
    defaultState: {
        theme: 'theme-none',
    },
};

const BaseCardClassNameExample = ({controlState: exampleState}) => (
    <div className={classNames({
        [`c-card-preview-${exampleState.theme}-theme`]: exampleState.theme,
    })}>
        <CardLayout>
            <BaseCard
                className="c-preview-classy-card c-preview-classy-card--woah"
                id="classy-card"
                thumbnailUrl="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400"
                href="https://cmds.campmon.com/"
                label="Classy card"
                actionSlot={
                    <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                        <Button
                            id="classy-card-action"
                            appearance="outline"
                            onClick={() => console.log('clicked')}
                            size="small"
                        >
                            Action
                        </Button>
                    </div>
                }
            >
                <h3 className="cmds-typography-subtitle">BaseCard with a custom className</h3>
                <p>
                    <code>className</code> is supported on <code>BaseCard</code> only (not on the
                    higher-level <code>Card</code> component). Passing{' '}
                    <code>className="c-preview-classy-card"</code> applies that class to the root
                    element and also generates BEM-prefixed children:{' '}
                    <code>c-preview-classy-card__thumbnail</code>,{' '}
                    <code>c-preview-classy-card__inner-content</code>, and{' '}
                    <code>c-preview-classy-card__action-slot</code>.
                </p>
            </BaseCard>
        </CardLayout>
    </div>
);

export const baseCardExamples = [
    {
        name: 'Base Cards',
        category: 'Interactive',
        component: InteractiveBaseCardExample,
        controlSetup,
    },
    {
        name: 'BaseCard with custom className',
        category: 'Base Card',
        component: BaseCardClassNameExample,
        controlSetup: classNameControlSetup,
    },
]