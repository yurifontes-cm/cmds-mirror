import React, {Component, useState} from 'react';
import {Table, Tr, Th, Td} from '../src';
import {selectableTableData, tableActionsData} from './selectableTableData';
import {staticExamples} from './StaticExamples';
import {Banner} from '@cmds/banner';
import {Spacing} from '@cmds/spacing';
import {Tooltip, TooltipPopover} from '@cmds/tooltip';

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
                name: 'Favorite rows',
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
            <Spacing below="large">
                <Banner>
                    <Spacing between="small">
                        {exampleState.tableRow === 'component' ? (
                            <React.Fragment>
                                <p>This example uses the <code>Tr</code> component.{' '}
                                {exampleState.isSticky && <span>This table has a sticky header.</span>}{' '}
                                {exampleState.hasStickyOffset && <span>It has an offset since we have some content above the table that we want to appear above the sticky header while scrolling.</span>}{' '}
                                {!exampleState.hasStickyHeaderCover && <span>Usually, while scrolling, the checkboxes in a selectable table will be covered by the sticky header on the left, but in this case it is turned off.</span>}
                                </p>
                                {exampleState.isFavoriteEnabled && <p>Unfilled stars should be visible at all times.</p>}
                                {(exampleState.isSelectable && exampleState.isFavoriteEnabled) && (
                                    <React.Fragment>
                                        <p>The hidden table header cell for the selectable checkbox needs to have a width of 0 so that the favorite star is flush with the left edge:</p>
                                        <pre>&lt;Th width="0"&gt;&lt;span className="cmds-g-visuallyhidden"&gt;Select&lt;/span&gt;&lt;/Th&gt;</pre>
                                    </React.Fragment>
                                )}
                                {(exampleState.isSelectable || exampleState.isFavoriteEnabled) && (
                                    <React.Fragment>
                                        <p>In both selectable tables and favoritable tables, the table header for the first cell after the checkbox header cell (e.g. Campaign name) must have a <code>cellspacing="none"</code> to ensure it is flush with the table edge on the left.</p>
                                        <pre>&lt;Th textAlign="left" cellSpacing="none"&gt;Campaign&lt;/Th&gt;</pre>
                                        <p>This can also be done at the <code>Table</code> component level with <code>cellspacing="none"</code> but it will apply across all headers and cells.</p>
                                    </React.Fragment>
                                )}
                            </React.Fragment>
                        ) : (
                            <React.Fragment>
                                <p>This example uses the <code>tr</code> HTML element for table rows. These features are not available and will only be available in the <code>Tr</code> component:</p>
                                <ul className="c-list">
                                    <li>selectable rows</li>
                                    <li>favoritable rows</li>
                                    <li>overflow menu actions (unless you do it manually)</li>
                                    <li>showing overflow menu on hover</li>
                                    <li>custom actions on hover</li>
                                </ul>
                            </React.Fragment>
                        )}
                    </Spacing>
                </Banner>
            </Spacing>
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
                        {(exampleState.tableRow === 'component' && exampleState.isSelectable) && (
                            <Th
                                width={exampleState.isFavoriteEnabled ? '0' : '16px'}
                                stickyOffset={exampleState.hasStickyOffset ? '60' : undefined}
                                cellSpacing={
                                    exampleState.isSelectable || exampleState.isFavoriteEnabled
                                        ? 'none'
                                        : undefined
                                }
                            >
                                <span className="cmds-g-visuallyhidden">Select</span>
                            </Th>
                        )}
                        <Th
                            stickyOffset={exampleState.hasStickyOffset ? '60' : undefined}
                            textAlign="left"
                            cellSpacing={
                                exampleState.isSelectable || exampleState.isFavoriteEnabled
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
                                    <div className="c-preview-table-tooltip">
                                        <button className="c-preview-table-tooltip__trigger">Custom 🍿</button>
                                        <div className="c-preview-table-tooltip__popover">
                                            <TooltipPopover id={item.id} arrowPosition="bottom-center">
                                                Very fun extra cell
                                            </TooltipPopover>
                                        </div>
                                    </div>
                                    <Tooltip
                                        id={item.id}
                                        tooltipSlot="I think we’d better go"
                                        tooltipTriggerSlot="Fun extra cell Tooltip"
                                        position="top-center"
                                    />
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
