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
                disableRule: (exampleState: any) => {
                    return exampleState.layout === 'gallery';
                },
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
    {
        name: 'Thumbnail size',
        id: 'thumbnailSize',
        type: 'union',
        values: [
            {
                name: 'Small (default)',
                id: 'small',
                disableRule: (exampleState: any) => {
                    return exampleState.layout === 'full-width';
                },
            },
            {
                name: 'Medium',
                id: 'medium',
                disableRule: (exampleState: any) => {
                    return exampleState.layout === 'full-width';
                },
            },
            {
                name: 'Large',
                id: 'large',
                disableRule: (exampleState: any) => {
                    return exampleState.layout === 'full-width';
                },
            },
        ],
    },
    {
        name: 'Layout',
        id: 'layout',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
                enableRule: (event: any, exampleState: any) => {
                    return {hasActions: true};
                },
            },
            {
                name: 'Gallery',
                id: 'gallery',
                enableRule: (event: any, exampleState: any) => {
                    return {hasActions: false};
                },
            },
            {
                name: 'Full width',
                id: 'full-width',
                enableRule: (event: any, exampleState: any) => {
                    return {hasActions: true};
                },
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const CardExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        thumbnail: 'url',
        isSelectable: true,
        hasActions: true,
        hasSubtitle: true,
        isLoading: false,
        hasCustomActions: false,
        isMenuPositionChanged: false,
        thumbnailSize: 'small',
        layout: 'default',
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
            id: 'copy',
            name: 'Copy',
            onClick: () => {
                console.log('you clicked copy:', '1');
            },
        },
        {
            id: 'rename',
            name: 'Rename',
            onClick: () => {
                console.log('you clicked rename:', '2');
            },
        },
        {
            id: 'delete',
            name: 'Delete',
            onClick: () => {
                console.log('you clicked delete:', '3');
            },
            isDestructiveAction: true,
        },
    ];

    const cardData = [
        {
            id: 'example-card-1',
            title: 'Mirror, mirror on the wall, don’t say it ’cause I know I’m cute',
            subtitle: '1 day ago',
            thumbnailUrl:
                'https://images.squarespace-cdn.com/content/v1/593070a42994cad2710a6439/1549373564272-VEUWNHK3ERM8XWVL3QIN/ke17ZwdGBToddI8pDm48kJB_XQ3Dc5SllUdWbukQo69Zw-zPPgdn4jUwVcJE1ZvWQUxwkmyExglNqGp0IvTJZUJFbgE-7XRK3dMEBRBhUpx6nEhjlnWL4Jp2yRUKnAHfAtKyAEGaEsOmaOT_zZoS2TtcLgPBsTCXYa-xKfKtauE/f.jpg',
            href: 'https://en.wikipedia.org/wiki/Lizzo',
        },
        {
            id: 'example-card-2',
            title: 'Take me to the feeling, I’ll be your sinner in secret, when the lights go out',
            subtitle: '3 days ago',
            thumbnailUrl:
                'https://www.hawtcelebs.com/wp-content/uploads/2018/03/carly-rae-jepsen-for-the-witness-tour-january-2018-2.jpg',
            href: 'https://en.wikipedia.org/wiki/Carly_Rae_Jepsen',
        },
        {
            id: 'example-card-3',
            title: 'Girl we got a good thing, you know where this is heading, just a couple lovebirds',
            subtitle: '2 months ago',
            thumbnailUrl: 'https://i.iheart.com/v3/re/new_assets/5c9118c1f65d2316aa129ff4?ops=contain(740,0)',
            href: 'https://en.wikipedia.org/wiki/Weezer',
        },
        {
            id: 'example-card-4',
            title: 'You’ve changed but it’s not enough, in doubt it’s insidious',
            subtitle: '3 months ago',
            thumbnailUrl: 'http://bandbent.files.wordpress.com/2013/06/main_01470001.jpg',
            href: 'https://en.wikipedia.org/wiki/Marianas_Trench_(band)',
        },
    ];

    const [selectedCards, updateSelectedCards] = useState([] as any);

    const onSelectChange = (rowId: string) => {
        const isSelected = (selectedCards as any).includes(rowId);

        if (isSelected) {
            updateSelectedCards(selectedCards.filter((id: string) => id !== rowId));
        } else {
            updateSelectedCards([rowId, ...selectedCards]);
        }
    };

    const gridGap = {
        default: '3rem',
        gallery: '1.5rem',
        'full-width': '1rem',
    };

    const exampleGridGap = gridGap[exampleState.layout];

    const customActions = {
        default: (
            <div style={{display: 'flex', justifyContent: 'flex-end', paddingRight: '0.5rem', width: '100%'}}>
                <button
                    style={{
                        padding: '0.5rem 0.75rem',
                        border: '1px solid #d2d7df',
                        borderRadius: '3px',
                        fontSize: '13px',
                        lineHeight: '1',
                        fontWeight: '700',
                    }}>
                    Copy
                </button>
            </div>
        ),
        gallery: (
            <div style={{display: 'grid', gridGap: '0.5rem', gridTemplateColumns: 'max-content max-content'}}>
                <button
                    style={{
                        border: '1px solid #e9ebef',
                        borderRadius: '0.1875rem',
                        color: '#434d5d',
                        display: 'inline-block',
                        lineHeight: '1',
                        outline: '0',
                        padding: '0.5rem 1rem',
                        textDecoration: 'none',
                    }}>
                    Select
                </button>
                <button
                    style={{
                        border: '1px solid transparent',
                        borderRadius: '0.1875rem',
                        color: '#434d5d',
                        display: 'inline-block',
                        lineHeight: '1',
                        outline: '0',
                        padding: '0.5rem 1rem',
                        textDecoration: 'none',
                    }}>
                    Preview
                </button>
            </div>
        ),
        'full-width': (
            <div style={{display: 'flex', justifyContent: 'flex-end', paddingRight: '0.5rem', width: '100%'}}>
                <button
                    style={{
                        padding: '0.5rem 0.75rem',
                        border: '1px solid #d2d7df',
                        borderRadius: '3px',
                        fontSize: '13px',
                        lineHeight: '1',
                        fontWeight: '700',
                    }}>
                    Copy
                </button>
            </div>
        ),
    };

    const showCustomActions = customActions[exampleState.layout];

    const showCustomActionsCodeSample = {
        default: `
        <button onClick={() => {console.log('you clicked copy')}}>
            Copy
        </button>
    `,
        gallery: `
        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
            <button onClick={() => {console.log('you clicked Select')}}>
                Select
            </button>
            <button onClick={() => {console.log('you clicked Preview')}}>
                Preview
            </button>
        </div>
    `,
        'full-width': `
        <button onClick={() => {console.log('you clicked copy')}}>
            Copy
        </button>
    `,
    };

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div style={{minHeight: '435px'}}>
                                <div
                                    style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(2, fit-content(332px))',
                                        gridGap: exampleGridGap,
                                    }}>
                                    {cardData.map((card) => (
                                        <Card
                                            layout={exampleState.layout}
                                            thumbnailSize={exampleState.thumbnailSize}
                                            id={card.id}
                                            title={card.title}
                                            defaultMenuPosition={
                                                exampleState.isMenuPositionChanged ? 'top-right' : undefined
                                            }
                                            subtitle={
                                                exampleState.hasSubtitle ? `Last edited ${card.subtitle}` : undefined
                                            }
                                            href={card.href}
                                            label={card.title}
                                            isLoading={exampleState.isLoading}
                                            thumbnailUrl={
                                                exampleState.thumbnail === 'url' || exampleState.thumbnail === 'slot'
                                                    ? card.thumbnailUrl
                                                    : undefined
                                            }
                                            actions={exampleState.hasActions ? cardActions : undefined}
                                            isSelectable={exampleState.isSelectable}
                                            onSelect={() => onSelectChange(card.id)}
                                            isSelected={
                                                exampleState.isSelectable && selectedCards.includes(card.id)
                                                    ? true
                                                    : false
                                            }
                                            isSelectableVisible={selectedCards.length >= 1 ? true : undefined}
                                            customActionSlot={
                                                exampleState.hasCustomActions ? showCustomActions : undefined
                                            }
                                        />
                                    ))}
                                </div>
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
                overrideOutput={`
import React, {useState} from 'react';
import {Card} from '@cmds/card';

const Example = () => {
    return (
        <Card
            id="example-card-1"
            title="Mirror, mirror on the wall, don’t say it ’cause I know I’m cute",
            label="Mirror, mirror on the wall, don’t say it ’cause I know I’m cute" ${
                exampleState.hasSubtitle === true
                    ? `
            subtitle="Last edited 1 day ago"`
                    : ''
            }
            href="https://en.wikipedia.org/wiki/Lizzo" ${
                exampleState.isSelectable === true
                    ? `
            isSelectable={true}`
                    : ''
            } ${
                    exampleState.thumbnailSize !== 'small'
                        ? `
            thumbnailSize="${exampleState.thumbnailSize}"`
                        : ''
                }  ${
                    exampleState.layout !== 'default'
                        ? `
            layout="${exampleState.layout}"`
                        : ''
                } ${
                    exampleState.isLoading === true
                        ? `
            isLoading={true}`
                        : ''
                } ${
                    exampleState.thumbnail === 'slot'
                        ? `
            thumbnailSlot={
                <img
                    src="lizzo.jpg"
                    alt="A studio photograph of a Black woman with purple and pink eye makeup, smiling"
                    srcset="lizzo.jpg,
                            lizzo-2x.jpg 2x"
                />
            }`
                        : ''
                } ${
                    exampleState.thumbnail === 'url'
                        ? `
            thumbnailUrl="https://images.squarespace-cdn.com/content/v1/593070a42994cad2710a6439/1549373564272-VEUWNHK3ERM8XWVL3QIN/ke17ZwdGBToddI8pDm48kJB_XQ3Dc5SllUdWbukQo69Zw-zPPgdn4jUwVcJE1ZvWQUxwkmyExglNqGp0IvTJZUJFbgE-7XRK3dMEBRBhUpx6nEhjlnWL4Jp2yRUKnAHfAtKyAEGaEsOmaOT_zZoS2TtcLgPBsTCXYa-xKfKtauE/f.jpg"`
                        : ''
                } ${
                    exampleState.hasCustomActions
                        ? `
            customActionSlot={` +
                          showCustomActionsCodeSample[exampleState.layout] +
                          `}`
                        : ''
                } ${
                    exampleState.hasActions
                        ? `
            actions={[
                {
                    id: 'copy',
                    name: 'Copy',
                    onClick: () => {
                        console.log('you clicked copy:', '1');
                    },
                },
                {
                    id: 'rename',
                    name: 'Rename',
                    onClick: () => {
                        console.log('you clicked rename:', '2');
                    },
                },
                {
                    id: 'delete',
                    name: 'Delete',
                    onClick: () => {
                        console.log('you clicked delete:', '3');
                    },
                    isDestructiveAction: true,
                },
            ]}`
                        : ''
                } ${
                    exampleState.isMenuPositionChanged
                        ? `
            defaultMenuPosition="top-right"`
                        : ''
                }
        />
    );
}

export {Example};`}
            />
        </div>
    );
};

export {CardExamples};
