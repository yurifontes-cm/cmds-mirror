import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Button} from '@cmds/button';
import {Card} from '@cmds/card';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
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
                name: 'Favourite',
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

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [
    {
        prop: 'hasSubtitle',
        value: true,
        override: {
            subtitle: `27 Feb 2020`,
        },
    },
    {
        prop: 'isLoading',
        value: true,
        override: {
            isLoading: true,
        },
    },
    {
        prop: 'isFavoriteEnabled',
        value: true,
        override: {
            isFavoriteEnabled: true,
        },
    },
    {
        prop: 'isLoading',
        value: false,
        override: {
            isLoading: null,
        },
    },
    {
        prop: 'isFavoriteEnabled',
        value: false,
        override: {
            isFavoriteEnabled: null,
        },
    },
    {
        prop: 'isSelectable',
        value: false,
        override: {
            isSelectable: null,
        },
    },
    {
        prop: 'thumbnail',
        value: 'url',
        override: {
            thumbnail: null,
            thumbnailUrl: `https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.trbimg.com%2Fimg-5939735e%2Fturbine%2Fct-lizzo-ott-20170606&f=1&nofb=1}`,
        },
    },
    {
        prop: 'thumbnail',
        value: 'slot',
        override: {
            thumbnail: null,
        },
    },
    {
        prop: 'thumbnail',
        value: 'none',
        override: {
            thumbnail: null,
        },
    },
];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const CardExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        thumbnail: 'url',
        // hasThumbnail: true,
        isSelectable: true,
        hasActions: true,
        hasSubtitle: true,
        isFavoriteEnabled: false,
        isLoading: false,
        hasCustomActions: false,
        isMenuPositionChanged: false,
    });

    useEffect(() => {
        const queryProps = getPropsFromQueryString();
        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];

            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    const cardActions = [
        {
            id: 'duplicate',
            name: 'Duplicate',
            onClick: () => {
                console.log('you clicked duplicate: ', '1');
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

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div style={{minHeight: '435px'}}>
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
                            </div>
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                hiddenProps={['isMenuPositionChanged', 'hasThumbnail', 'hasActions', 'hasSubtitle', 'hasCustomActions']}
                name="Card"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                alwaysRenderProps={`
    id="example-card-1"
    label="Juice"
    href="https://cmds.campmon.com/" ${exampleState.thumbnail === 'slot'
    ? `
    thumbnailSlot={
        <img
            src="lizzo.jpg"
            alt="A Black woman wearing an animal print coat, holding the collar under her chin. She’s in front of a golden yellow backdrop"
            srcset="lizzo.jpg,
                    lizzo-2x.jpg 2x"
        />
    }` : ''} ${exampleState.hasCustomActions
    ? `
    customActionSlot={
        <button onClick={() => {console.log('you clicked copy')}}>
            Copy
        </button>
    }` : ''} ${exampleState.hasActions
    ? `
    actions={[
        {
            id: 'duplicate',
            name: 'Duplicate',
            onClick: () => {
                console.log('you clicked duplicate: ','1');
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
    ]}` : ''} ${exampleState.isMenuPositionChanged ? `
    defaultMenuPosition="top-right"` : ''}
                `}
            />
        </div>
    );
};

export {CardExamples};
