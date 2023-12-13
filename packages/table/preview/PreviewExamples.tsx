import React, {Component, useState} from 'react';
import classNames from 'classnames';
import {Table, TableHeader, Tr, Th, Td} from '../src';
import {selectableTableData, tableActionsData} from './selectableTableData';
import {InfoIcon} from '@cmds/icon';
import {IconButton} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Tooltip, TooltipControlled} from '@cmds/tooltip';
import {Checkbox} from '@solar/react-checkbox';
import './Preview.css';

const controls = [
    {
        name: 'Table contents',
        id: 'contents',
        type: 'union',
        values: [
            {
                name: 'Single line',
                id: 'single',
            },
            {
                name: 'Multi line',
                id: 'multi',
            },
        ],
    },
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
        name: 'Text alignment',
        id: 'textAlign',
        type: 'union',
        values: [
            {
                name: 'Example default',
                id: 'default',
            },
            {
                name: 'Left (default Td value)',
                id: 'left',
            },
            {
                name: 'Center (default Th value)',
                id: 'center',
            },
            {
                name: 'Right',
                id: 'right',
            },
        ],
    },
    {
        name: 'Vertical alignment',
        id: 'verticalAlign',
        type: 'union',
        values: [
            {
                name: 'Top (default Td value)',
                id: 'top',
            },
            {
                name: 'Middle (example default)',
                id: 'middle',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Table has bottom border',
                id: 'hasBorderBottom',
            },
            {
                name: 'Table header has bottom border',
                id: 'headerHasBorderBottom',
            },
            {
                name: 'Sticky header',
                id: 'isSticky',
                hideOption: (exampleState: any) => {
                    return (
                        exampleState.isOverflow === true
                    );
                },
            },
            {
                name: 'Sticky offset (content above table)',
                id: 'hasStickyOffset',
                hideOption: (exampleState: any) => {
                    return (
                        exampleState.isOverflow === true
                    );
                },
            },
            {
                name: 'Selectable rows',
                id: 'isSelectable',
                hideOption: (exampleState: any) => {
                    return (
                        exampleState.isOverflow === true || exampleState.tableRow === 'html'
                    );
                },
            },
            {
                name: 'Custom actions (on hover)',
                id: 'hasCustomActions',
                hideOption: (exampleState: any) => {
                    return (
                        exampleState.tableRow === 'html' || exampleState.hasCustomLinkActions === true
                    );
                },
            },
            {
                name: 'Custom actions are anchor (on hover)',
                id: 'hasCustomLinkActions',
                hideOption: (exampleState: any) => {
                    return (
                        exampleState.tableRow === 'html' || exampleState.hasCustomActions === true
                    );
                },
            },
            {
                name: 'Favourite rows',
                id: 'isFavouriteEnabled',
                hideOption: (exampleState: any) => {
                    return (
                        exampleState.tableRow === 'html'
                    );
                },
            },
        ],
    },
    {
        name: 'Horizontal overflow',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'On',
                id: 'isOverflow',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        isSelectable: false,
                    }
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
                name: 'Disabled rows',
                id: 'isDisabled',
            },
            {
                name: 'Highlighted rows',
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
        contents: 'multi',
        appearance: 'data-table',
        density: 'x-compact',
        tableRow: 'component',
        cellSpacing: 'cellspacing-default',
        textAlign: 'default',
        verticalAlign: 'middle',
        hasBorderBottom: false,
        headerHasBorderBottom: false,
        isSticky: false,
        hasStickyOffset: false,
        isSelectable: false,
        hasCustomActions: false,
        hasCustomLinkActions: false,
        isFavouriteEnabled: false,
        isOverflow: false,
        theme: 'theme-none',
    }
}

const InteractiveExample = ({controlState: exampleState}) => {
    const tableId = `table-preview`;

    const [selectedRows, updateSelectedRows] = useState([] as any);
    const [favouritedRows, updateFavouritedRows] = useState([] as any);
    const isAllSelected = selectedRows.length === selectableTableData.length;
    const isIndeterminateSelected = !isAllSelected && selectedRows.length !== 0;

    const toggleSelectAll = () => updateSelectedRows(isAllSelected ? [] : selectableTableData.map((row) => row.id));

    const onSelectChange = (rowId: string) => {
        const isSelected = (selectedRows as any).includes(rowId);

        if (isSelected) {
            updateSelectedRows(selectedRows.filter((id: string) => id !== rowId));
        } else {
            updateSelectedRows([rowId, ...selectedRows]);
        }
    };

    const onFavouriteChange = (rowId: string) => {
        const isFavourited = (favouritedRows as any).includes(rowId);

        if (isFavourited) {
            updateFavouritedRows(favouritedRows.filter((id: string) => id !== rowId));
        } else {
            updateFavouritedRows([rowId, ...favouritedRows]);
        }
    }

    const getStyles = {
        'overflow': {
            maxWidth: '700px',
            overflowX: 'auto',
            paddingTop: '1.5rem',
        }
    }

    const showSelectAllCheckbox = exampleState.tableRow === 'component' && exampleState.isSelectable;

    return (
        <div
            className={classNames({
                'c-table-preview': true,
                [`c-table-preview-${exampleState.theme}-theme`]: exampleState.theme,
            })}
            style={exampleState.isOverflow ? getStyles['overflow'] : getStyles['default']}
        >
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
                id={tableId}
                isSticky={exampleState.isSticky}
                appearance={exampleState.appearance}
                density={exampleState.density}
                cellSpacing={exampleState.cellSpacing === 'cellspacing-default' ? 'default' : 'none'}
                hasBorderBottom={exampleState.hasBorderBottom}
                isFlexible={!exampleState.isOverflow}
                stickyOffset={exampleState.hasStickyOffset ? '60px' : undefined}
            >
                <thead>
                    <TableHeader
                        id={tableId}
                        hasActions={exampleState.tableRow === 'component' ? true : false}
                        hasBorderBottom={exampleState.headerHasBorderBottom}
                        isSelectAllIndeterminate={isIndeterminateSelected}
                        isSelectAllChecked={isAllSelected}
                        onSelectAllChange={showSelectAllCheckbox ? toggleSelectAll : null}
                    >
                        <Th
                            minWidth={exampleState.isOverflow ? `600px` : undefined}
                            textAlign={exampleState.textAlign !== 'default' ? exampleState.textAlign : `left`}
                            verticalAlign="middle"
                            cellSpacing={
                                exampleState.isSelectable || exampleState.isFavouriteEnabled
                                    ? 'none'
                                    : undefined
                            }
                            className="c-table-preview-campaign-name-cell">
                            Campaign
                        </Th>
                        <Th
                            width="19%"
                            minWidth={exampleState.isOverflow ? `200px` : undefined}
                            textAlign={exampleState.textAlign !== 'default' ? exampleState.textAlign : `left`}
                            verticalAlign="middle"
                            className="c-table-preview-fun-cell"
                        >
                            <div style={{alignItems: 'center', display: 'inline-flex'}}>
                                <div style={{marginRight: '4px'}}>Something fun</div>
                                <div style={{flexShrink: 0}}>
                                    <TooltipControlled
                                        id="example-tooltip"
                                        type="tooltip"
                                        tooltipSlot={<div>the birthday party</div>}
                                        buttonSlot={
                                            <IconButton
                                                id="example-icon-button"
                                                iconTitle="Info"
                                            >
                                                <InfoIcon size="16" />
                                            </IconButton>
                                        }
                                    />
                                </div>
                            </div>
                        </Th>
                        <Th
                            className={classNames({
                                'c-table-preview-cell-edited': exampleState.hasCustomActions,
                                'c-table-preview-cell-edited--wide': exampleState.hasCustomLinkActions,
                            })}
                            width="19%"
                            minWidth={exampleState.isOverflow ? `200px` : undefined}
                            textAlign={exampleState.textAlign !== 'default' ? exampleState.textAlign : `right`}
                            verticalAlign="middle"
                        >
                            Last edited
                        </Th>
                    </TableHeader>
                </thead>
                <tbody>
                    {exampleState.tableRow === 'component' ? (
                        selectableTableData.map((item, i) => (
                            <Tr
                                key={`key-${i}`}
                                onSelect={exampleState.isSelectable ? () => onSelectChange(item.id) : undefined}
                                isSelected={
                                    exampleState.isSelectable && selectedRows.includes(item.id)
                                        ? true
                                        : false
                                }
                                onFavourite={exampleState.isFavouriteEnabled ? () => onFavouriteChange(item.id) : undefined}
                                isFavourited={
                                    exampleState.isFavouriteEnabled && favouritedRows.includes(item.id)
                                        ? true
                                        : false
                                }
                                customRowActionSlot={
                                    <React.Fragment>
                                        {exampleState.hasCustomActions && (
                                            <div
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    width: '246px',
                                                    justifyContent: 'flex-end',
                                                    height: '100%',
                                                    right: '0',
                                                    position: 'absolute',
                                                }}>
                                                <button
                                                    style={{
                                                        background: 'var(--cmds-g-color-background-primary, #fff)',
                                                        border: '1px solid var(--cmds-g-color-border-primary-light, #d2d7df)',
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
                                        )}
                                        {exampleState.hasCustomLinkActions && (
                                            <div
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    width: '246px',
                                                    justifyContent: 'flex-end',
                                                    height: '100%',
                                                    right: '-8px',
                                                    position: 'absolute',
                                                }}>
                                                <a
                                                    className="c-table-preview__custom-action-slot"
                                                    href="#"
                                                >
                                                    Copy link
                                                </a>
                                            </div>
                                        )}
                                    </React.Fragment>
                                }
                                isActionsHidden={selectedRows.length > 0}
                                id={`${tableId}-${item.id}`}
                                actions={tableActionsData}
                                href={item.href}
                                label={item.campaignName}
                                isDisabled={exampleState.isDisabled ? item.isDisabled : undefined}
                                isHighlighted={exampleState.isHighlighted ? item.isHighlighted : undefined}
                            >
                                <Td
                                    minWidth={exampleState.isOverflow ? `600px` : undefined}
                                    verticalAlign={exampleState.verticalAlign}
                                    textAlign={exampleState.textAlign !== 'default' ? exampleState.textAlign : `left`}
                                >
                                    <div>{item.campaignName}</div>
                                    {exampleState.contents === 'multi' && <div style={{fontSize: '14px', color: '#777'}}>22 April 2020, 11:05am</div>}
                                </Td>
                                <Td
                                    minWidth={exampleState.isOverflow ? `200px` : undefined}
                                    verticalAlign={exampleState.verticalAlign}
                                    textAlign={exampleState.textAlign !== 'default' ? exampleState.textAlign : `left`}
                                    className="c-table-preview-fun-cell"
                                >
                                    <Tooltip
                                        id={`${tableId}-${item.id}`}
                                        tooltipSlot="I think we’d better go"
                                        tooltipTriggerSlot="Fun extra cell"
                                        position="top-center"
                                    />
                                </Td>
                                <Td
                                    className={classNames({
                                        'c-table-preview-cell-edited': exampleState.hasCustomActions,
                                        'c-table-preview-cell-edited--wide': exampleState.hasCustomLinkActions,
                                    })}
                                    minWidth={exampleState.isOverflow ? `200px` : undefined}
                                    verticalAlign={exampleState.verticalAlign}
                                    textAlign={exampleState.textAlign !== 'default' ? exampleState.textAlign : `right`}
                                >
                                    {item.lastEdited}
                                </Td>
                            </Tr>
                        ))
                    ) : (
                        selectableTableData.map((item, i) => (
                            <tr>
                                <Td
                                    verticalAlign={exampleState.verticalAlign}
                                    textAlign={exampleState.textAlign !== 'default' ? exampleState.textAlign : `left`}
                                >
                                    <div>{item.campaignName}</div>
                                    <div style={{fontSize: '14px', color: '#777'}}>22 April 2020, 11:05am</div>
                                </Td>
                                <Td
                                    className="c-table-preview-fun-cell"
                                    verticalAlign={exampleState.verticalAlign}
                                    textAlign={exampleState.textAlign !== 'default' ? exampleState.textAlign : `left`}
                                >
                                    <div>Fun extra cell</div>
                                </Td>
                                <Td
                                    verticalAlign={exampleState.verticalAlign}
                                    textAlign={exampleState.textAlign !== 'default' ? exampleState.textAlign : `right`}
                                >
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
        name: 'Default',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
];

export {examples};
