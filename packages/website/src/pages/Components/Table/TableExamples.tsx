import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Table, Tr, Th, Td} from '@cmds/table';
import {Button} from '@cmds/button';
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
        name: 'Density',
        id: 'density',
        type: 'union',
        values: [
            {
                name: 'Comfortable (default)',
                id: 'comfortable',
            },
            {
                name: 'Compact',
                id: 'compact',
            },
            {
                name: 'X-compact',
                id: 'x-compact',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Selectable rows',
                id: 'isSelectable',
            },
            {
                name: 'Custom actions (on hover)',
                id: 'hasCustomActions',
            },
            {
                name: 'Show menu on hover',
                id: 'showMenuOnHover',
            },
            {
                name: 'Favourite enabled',
                id: 'isFavoriteEnabled',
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

const TableExamples = () => {
    const tableActionsData = [
        {
            id: 'duplicate',
            name: 'Duplicate',
            onClick: () => {
                console.log('you clicked duplicate');
            },
        },
        {
            id: 'design-spam-test',
            name: 'Run a design and spam test',
            onClick: () => {
                console.log('you clicked run a design and spam test');
            },
        },
        {
            id: 'delete-campaign',
            name: 'Delete',
            onClick: () => {
                console.log('you clicked delete');
            },
            isDestructiveAction: true,
        },
    ];

    const dataTableData = [
        {
            id: '1',
            href: 'https://cmds.campmon.com/',
            campaignName: 'This Time Tomorrow',
            lastEdited: 'Just now',
        },
        {
            id: '2',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Something Sweet',
            lastEdited: '3 minutes ago',
        },
        {
            id: '3',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Wedding March',
            lastEdited: '22 hours ago',
        },
        {
            id: '4',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Fly Away',
            lastEdited: '2 days ago',
        },
        {
            id: '5',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Threw It Away',
            lastEdited: '11 November 2019',
        },
        {
            id: '6',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Why Are You Crying?',
            lastEdited: '1 November 2019',
        },
        {
            id: '7',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Meaner Than The Sea',
            lastEdited: '17 October 2019',
        },
        {
            id: '8',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Vale',
            lastEdited: '16 October 2019',
        },
    ];

    const [exampleState, setExampleState] = useState<any>({
        isFavoriteEnabled: false,
        isSelectable: false,
        showMenuOnHover: false,
        hasCustomActions: false,
        density: 'comfortable',
    });

    const [selectedTableRows, updateSelectedTableRows] = useState([] as any);
    const [favoritedTableRows, updateFavoritedTableRows] = useState([] as any);

    const onSelectChange = (rowId: string) => {
        const isSelected = (selectedTableRows as any).includes(rowId);

        if (isSelected) {
            updateSelectedTableRows(selectedTableRows.filter((id: string) => id !== rowId));
        } else {
            updateSelectedTableRows([rowId, ...selectedTableRows]);
        }
    };

    const onFavoriteChange = (rowId: string) => {
        const isFavorited = (favoritedTableRows as any).includes(rowId);

        if (isFavorited) {
            updateFavoritedTableRows(favoritedTableRows.filter((id: string) => id !== rowId));
        } else {
            updateFavoritedTableRows([rowId, ...favoritedTableRows]);
        }
    };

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

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div style={{paddingTop: '1.5rem'}}>
                                <Table id="table-preview" appearance="data-table" density={exampleState.density}>
                                    <thead>
                                        <tr>
                                            {exampleState.isSelectable && (
                                                <Th
                                                    cellSpacing={exampleState.isFavoriteEnabled ? 'none' : undefined}
                                                    width="24px">
                                                    <span className="cmds-g-visuallyhidden">Select</span>
                                                </Th>
                                            )}
                                            <Th
                                                textAlign="left"
                                                cellSpacing={
                                                    exampleState.isSelectable || exampleState.isFavoriteEnabled
                                                        ? 'none'
                                                        : undefined
                                                }>
                                                Campaign
                                            </Th>
                                            <Th width="19%" textAlign="right">
                                                Last edited
                                            </Th>
                                            <Th width="72px">
                                                <span className="cmds-g-visuallyhidden">Other actions</span>
                                            </Th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {dataTableData.map((item, i) => (
                                            <Tr
                                                isMenuVisible={!exampleState.showMenuOnHover}
                                                isFavoriteEnabled={exampleState.isFavoriteEnabled}
                                                onFavorite={() => onFavoriteChange(item.id)}
                                                isFavorited={favoritedTableRows.includes(item.id)}
                                                onSelect={() => onSelectChange(item.id)}
                                                isSelectable={exampleState.isSelectable}
                                                isSelectableVisible={selectedTableRows.length >= 1 ? true : undefined}
                                                isSelected={
                                                    exampleState.isSelectable && selectedTableRows.includes(item.id)
                                                        ? true
                                                        : false
                                                }
                                                customRowActionSlot={
                                                    exampleState.hasCustomActions && (
                                                        <div
                                                            style={{
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                width: '246px',
                                                                justifyContent: 'flex-end',
                                                                height: '100%',
                                                                paddingRight: '8px',
                                                            }}>
                                                            <button
                                                                style={{
                                                                    background: '#fff',
                                                                    border: '1px solid #d2d7df',
                                                                    height: '32px',
                                                                    borderRadius: '3px',
                                                                    padding: '1px 8px',
                                                                }}
                                                                onClick={() => {
                                                                    console.log('you clicked it!');
                                                                }}>
                                                                Duplicate
                                                            </button>
                                                        </div>
                                                    )
                                                }
                                                isActionsHidden={selectedTableRows.length > 0}
                                                id={item.id}
                                                actions={tableActionsData}
                                                href={item.href}
                                                label={item.campaignName}>
                                                <Td verticalAlign="middle">{item.campaignName}</Td>
                                                <Td verticalAlign="middle" textAlign="right">
                                                    {item.lastEdited}
                                                </Td>
                                            </Tr>
                                        ))}
                                    </tbody>
                                </Table>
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
                hiddenProps={['hasCustomActions', 'density']}
                name="Tr"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`<Table
    appearance="data-table"
    density="${exampleState.density}"
>
    <thead>${
        exampleState.isSelectable
            ? `\n\t\t<Th${
                  exampleState.isFavoriteEnabled ? ` cellSpacing="none"` : ''
              } width="0"><span className="cmds-g-visuallyhidden">Select</span></Th>`
            : ``
    }
        <Th textAlign="left"${
            exampleState.isFavoriteEnabled || exampleState.isSelectable ? ` cellSpacing="none"` : ''
        }>Campaign</Th>
        <Th width="19%" textAlign="right">Last edited</Th>
        <Th width="72px">
            <span className="cmds-g-visuallyhidden">Other actions</span>
        </Th>
    </thead>
    <tbody>
        <Tr
            id="table-row-1"
            href="https://cmds.campmon.com/"
            actions={[
                {
                    id: 'duplicate',
                    name: 'Duplicate',
                    onClick: () => {
                        console.log('you clicked duplicate');
                    },
                },
                {
                    id: 'design-spam-test',
                    name: 'Run a design and spam test',
                    onClick: () => {
                        console.log('you clicked run a design and spam test');
                    },
                },
                {
                    id: 'delete-campaign',
                    name: 'Delete',
                    onClick: () => {
                        console.log('you clicked delete');
                    },
                    isDestructiveAction: true,
                },
            ]} ${
                exampleState.isSelectable
                    ? `\n\t\t\tisSelectable={true}
            onSelect={() => {onSelectChange()}} // write your own function`
                    : ''
            } ${
                    exampleState.isFavoriteEnabled
                        ? `\n\t\t\tisFavoriteEnabled={true}
            onFavorite={() => {onFavoriteChange()}} // write your own function`
                        : ''
                } ${exampleState.showMenuOnHover === true ? `\n\t\t\tisMenuVisible={false}` : ''} ${
                    exampleState.hasCustomActions
                        ? `\n\t\t\tcustomRowActionSlot={
                <button onClick={() => {console.log('you clicked duplicate')}}>
                    Duplicate
                </button>
            }`
                        : ''
                }
        >
            <Td verticalAlign="middle">This Time Tomorrow</Td>
            <Td verticalAlign="middle" textAlign="right">Just now</Td>
        </Tr>
    </tbody>
</Table>`}
            />
        </div>
    );
};

export {TableExamples};
