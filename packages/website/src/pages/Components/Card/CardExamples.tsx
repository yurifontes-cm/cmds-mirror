import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Button} from '@cmds/button';
import {Card} from '@cmds/card';
import {Tooltip} from '@cmds/tooltip';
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
                disableRule: (exampleState: any) => {
                    return exampleState.hasCustomSubtitle;
                },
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
            {
                name: 'Thumbnail is linked',
                id: 'isThumbnailLinked',
            },
            {
                name: 'Title is linked',
                id: 'isTitleLinked',
            },
        ],
    },
    {
        name: 'Custom implementations',
        id: 'custom',
        type: 'options',
        values: [
            {
                name: 'Custom title',
                id: 'hasCustomTitle',
            },
            {
                name: 'Custom subtitle',
                id: 'hasCustomSubtitle',
                enableRule: (event: any, exampleState: any) => {
                    return {hasSubtitle: true};
                },
            },
            {
                name: 'Custom content',
                id: 'hasCustomContent',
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
        isThumbnailLinked: true,
        isTitleLinked: true,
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
            thumbnailUrl: 'https://www.lehighvalleylive.com/resizer/AVvi7x8mV3QetL2pki2pRy_gpVQ=/1280x0/smart/advancelocal-adapter-image-uploads.s3.amazonaws.com/image.lehighvalleylive.com/home/lvlive-media/width2048/img/entertainment_impact/photo/marianas-trench-c4fa535d94632e92.jpg',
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

    const showCustomActions = (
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
    );

    const showSubtitle = (cardHasCustomSubtitle: boolean, cardSubtitle: string) => {
        const showCustomSubtitle = (
            <Tooltip
                id="subtitle-tooltip"
                type="infotip"
                width="auto"
                tooltipTriggerSlot={<div className="cmds-g-typography-small">{cardSubtitle}</div>}
                tooltipSlot={<div>Wed, 3 Nov 2021 at 4:10pm</div>}
            />
        );

        return cardHasCustomSubtitle ? showCustomSubtitle : `Last edited ${cardSubtitle}`;
    }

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
                                        gridGap: '2.5rem',
                                    }}>
                                    {cardData.map((card) => (
                                        <Card
                                            id={card.id}
                                            title={card.title}
                                            titleContent={exampleState.hasCustomTitle && <h3 className="cmds-typography-subtitle">{card.title}</h3>}
                                            isTitleLinked={exampleState.isTitleLinked}
                                            defaultMenuPosition={
                                                exampleState.isMenuPositionChanged ? 'top-right' : undefined
                                            }
                                            subtitle={exampleState.hasSubtitle ? showSubtitle(exampleState.hasCustomSubtitle, card.subtitle) : undefined}
                                            href={card.href}
                                            label={card.title}
                                            isLoading={exampleState.isLoading}
                                            thumbnailUrl={
                                                exampleState.thumbnail === 'url' || exampleState.thumbnail === 'slot'
                                                    ? card.thumbnailUrl
                                                    : undefined
                                            }
                                            isThumbnailLinked={exampleState.isThumbnailLinked}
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
                                        >
                                        {exampleState.hasCustomContent && (
                                            <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny cmds-typography-body">
                                                <Button
                                                    id="preview"
                                                    appearance="outline"
                                                    onClick={() => { console.log('do something')}}
                                                    size="small"
                                                >
                                                    Select
                                                </Button>
                                                <Button
                                                    id="preview"
                                                    appearance="text"
                                                    onClick={() => { console.log('do something')}}
                                                    size="small"
                                                >
                                                    Preview
                                                </Button>
                                            </div>
                                        )}
                                        </Card>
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
            title="Mirror, mirror on the wall, don’t say it ’cause I know I’m cute" ${
                exampleState.isTitleLinked === false
                    ? `
            isTitleLinked={false}`
                    : ''
            }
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
            } ${exampleState.isLoading === true
                    ? `
            isLoading={true}`
                    : ''
            } ${exampleState.thumbnail === 'slot'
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
            } ${exampleState.thumbnail === 'url'
                    ? `
            thumbnailUrl="https://images.squarespace-cdn.com/content/v1/593070a42994cad2710a6439/1549373564272-VEUWNHK3ERM8XWVL3QIN/ke17ZwdGBToddI8pDm48kJB_XQ3Dc5SllUdWbukQo69Zw-zPPgdn4jUwVcJE1ZvWQUxwkmyExglNqGp0IvTJZUJFbgE-7XRK3dMEBRBhUpx6nEhjlnWL4Jp2yRUKnAHfAtKyAEGaEsOmaOT_zZoS2TtcLgPBsTCXYa-xKfKtauE/f.jpg"`
                    : ''
            } ${exampleState.isThumbnailLinked === false
                    ? `
            isThumbnailLinked={false}`
                    : ''
            } ${exampleState.hasCustomActions
                    ? `
            customActionSlot={
                <button onClick={() => {console.log('you clicked copy')}}>
                    Copy
                </button>
            }`
                    : ''
            } ${exampleState.hasActions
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
            } ${exampleState.isMenuPositionChanged
                    ? `
            defaultMenuPosition="top-right"`
                    : ''
            } ${exampleState.hasCustomContent ? `>
            <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                <button onClick={() => {console.log('you clicked Select')}}>
                    Select
                </button>
                <button onClick={() => {console.log('you clicked Preview')}}>
                    Preview
                </button>
            </div>
        </Card>` : `/>`}
    );
}

export {Example};`}
            />
        </div>
    );
};

export {CardExamples};
