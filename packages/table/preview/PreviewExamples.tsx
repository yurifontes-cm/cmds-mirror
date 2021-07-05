import React, {Component, useState} from 'react';
import {Table, Tr, Th, Td} from '../src';
import {selectableTableData, tableActionsData} from './selectableTableData';
import {staticExamples} from './StaticExamples';

const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Data table (default)',
                id: 'data-table',
            },
            {
                name: 'None',
                id: 'none',
            },
        ],
    },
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
                name: 'X-compact',
                id: 'x-compact',
            },
        ],
    },
    {
        name: 'Table cell spacing',
        id: 'cellSpacing',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'cellspacing-default',
            },
            {
                name: 'None',
                id: 'cellspacing-none',
            },
        ],
    },
    {
        name: 'Table row',
        id: 'tableRow',
        type: 'union',
        values: [
            {
                name: 'Tr component',
                id: 'component',
            },
            {
                name: 'tr element',
                id: 'html',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Sticky header',
                id: 'isSticky',
            },
            {
                name: 'Sticky offset (content above table)',
                id: 'hasStickyOffset',
            },
            {
                name: 'Sticky header covers checkboxes',
                id: 'hasStickyHeaderCover',
            },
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
                name: 'Favorite',
                id: 'isFavoriteEnabled',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        cellSpacing: 'cellspacing-default',
        isSticky: false,
        hasStickyOffset: false,
        hasStickyHeaderCover: true,
        isSelectable: false,
        showMenuOnHover: false,
        hasCustomActions: false,
        isFavoriteEnabled: false,
        appearance: 'data-table',
        density: 'comfortable',
        tableRow: 'component',
    }
}

const InteractiveExample = ({controlState: exampleState}) => {

    const [selectedRows, updateSelectedRows] = useState([] as any);
    const [favoritedRows, updateFavoritedRows] = useState([] as any);

    const onSelectChange = (rowId: string) => {
        const isSelected = (selectedRows as any).includes(rowId);

        if (isSelected) {
            updateSelectedRows(selectedRows.filter((id: string) => id !== rowId));
        } else {
            updateSelectedRows([rowId, ...selectedRows]);
        }
    };

    const onFavoriteChange = (rowId: string) => {
        const isFavorited = (favoritedRows as any).includes(rowId);

        if (isFavorited) {
            updateFavoritedRows(favoritedRows.filter((id: string) => id !== rowId));
        } else {
            updateFavoritedRows([rowId, ...favoritedRows]);
        }
    }

    return (
        <div style={{paddingTop: '1.5rem'}}>
            {exampleState.hasStickyOffset &&
                <div
                    style={{
                        alignItems: 'center',
                        backgroundColor: 'rgb(240, 240, 240)',
                        display: 'flex',
                        height: '60px',
                        padding: '0 2rem',
                        position: 'sticky',
                        top: '0',
                        verticalAlign: 'middle',
                        width: '100%',
                        zIndex: '6',
                    }}
                >
                    <h2><span role="img">🍯</span> Some nice bit of text outside of the table that should actually be visible all the time</h2>
                </div>
            }
            <Table
                id="table-preview"
                isSticky={exampleState.isSticky}
                appearance={exampleState.appearance}
                density={exampleState.density}
                cellSpacing={exampleState.cellSpacing === 'cellspacing-default' ? 'default' : 'none'}
                hasStickyHeaderCover={exampleState.hasStickyHeaderCover}
            >
                <thead>
                    <tr>
                        {exampleState.isSelectable && (
                            <Th width={exampleState.isFavoriteEnabled ? '0' : '16px'} stickyOffset={exampleState.hasStickyOffset ? '60' : undefined}>
                                <span className="cmds-g-visuallyhidden">Select</span>
                            </Th>
                        )}
                        <Th
                            stickyOffset={exampleState.hasStickyOffset ? '60' : undefined}
                            textAlign="left"
                            cellSpacing={
                                exampleState.isSelectable
                                    ? 'none'
                                    : undefined
                            }>
                            Campaign
                        </Th>
                        <Th width="19%" textAlign="left" stickyOffset={exampleState.hasStickyOffset ? '60' : undefined}>
                            Something fun
                        </Th>
                        <Th width="19%" textAlign="right" stickyOffset={exampleState.hasStickyOffset ? '60' : undefined}>
                            Last edited
                        </Th>
                        {exampleState.tableRow === 'component' &&
                            <Th width="72px" stickyOffset={exampleState.hasStickyOffset ? '60' : undefined}>
                                <span className="cmds-g-visuallyhidden">Other actions</span>
                            </Th>
                        }
                    </tr>
                </thead>
                <tbody>
                    {exampleState.tableRow === 'component' ? (
                        selectableTableData.map((item, i) => (
                            <Tr
                                isMenuVisible={!exampleState.showMenuOnHover}
                                onSelect={() => onSelectChange(item.id)}
                                isSelectable={exampleState.isSelectable}
                                isSelectableVisible={selectedRows.length >= 1 ? true : undefined}
                                isSelected={
                                    exampleState.isSelectable && selectedRows.includes(item.id)
                                        ? true
                                        : false
                                }
                                onFavorite={() => onFavoriteChange(item.id)}
                                isFavoriteEnabled={exampleState.isFavoriteEnabled}
                                isFavorited={
                                    exampleState.isFavoriteEnabled && favoritedRows.includes(item.id)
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
                                                    console.log('you clicked Copy!');
                                                }}>
                                                Copy
                                            </button>
                                        </div>
                                    )
                                }
                                isActionsHidden={selectedRows.length > 0}
                                id={item.id}
                                actions={tableActionsData}
                                href={item.href}
                                label={item.campaignName}>
                                <Td verticalAlign="middle">
                                    <div>{item.campaignName}</div>
                                    <div style={{fontSize: '14px', color: '#777'}}>22 April 2020, 11:05am</div>
                                </Td>
                                <Td verticalAlign="middle">
                                    <div>Fun extra cell</div>
                                </Td>
                                <Td verticalAlign="middle" textAlign="right">
                                    {item.lastEdited}
                                </Td>
                            </Tr>
                        ))
                    ) : (
                        selectableTableData.map((item, i) => (
                            <tr>
                                <Td verticalAlign="middle">
                                    <div>{item.campaignName}</div>
                                    <div style={{fontSize: '14px', color: '#777'}}>22 April 2020, 11:05am</div>
                                </Td>
                                <Td verticalAlign="middle">
                                    <div>Fun extra cell</div>
                                </Td>
                                <Td verticalAlign="middle" textAlign="right">
                                    {item.lastEdited}
                                </Td>
                            </tr>
                        ))
                    )}
                </tbody>
            </Table>
        </div>
    )
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    ...staticExamples,
];

export {examples};
