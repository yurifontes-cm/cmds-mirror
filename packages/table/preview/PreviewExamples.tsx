import React, {Component, useState} from 'react';
import classNames from 'classnames';
import {Table, Tr, Th, Td} from '../src';
import {selectableTableData, tableActionsData} from './selectableTableData';
import {InfoIcon} from '@cmds/icon';
import {IconButton} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Tooltip, TooltipControlled} from '@cmds/tooltip';
import {Checkbox} from '@solar/react-checkbox';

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
                name: 'Bottom border',
                id: 'hasBorderBottom',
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
                name: 'Favorite rows',
                id: 'isFavoriteEnabled',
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
];

const controlSetup = {
    controls,
    defaultState: {
        contents: 'multi',
        appearance: 'data-table',
        density: 'comfortable',
        tableRow: 'component',
        cellSpacing: 'cellspacing-default',
        textAlign: 'default',
        verticalAlign: 'middle',
        hasBorderBottom: false,
        isSticky: false,
        hasStickyOffset: false,
        isSelectable: false,
        hasCustomActions: false,
        hasCustomLinkActions: false,
        isFavoriteEnabled: false,
        isOverflow: false,
    }
}

const InteractiveExample = ({controlState: exampleState}) => {
    const tableId = `table-preview`;

    const [selectedRows, updateSelectedRows] = useState([] as any);
    const [favoritedRows, updateFavoritedRows] = useState([] as any);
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

    const onFavoriteChange = (rowId: string) => {
        const isFavorited = (favoritedRows as any).includes(rowId);

        if (isFavorited) {
            updateFavoritedRows(favoritedRows.filter((id: string) => id !== rowId));
        } else {
            updateFavoritedRows([rowId, ...favoritedRows]);
        }
    }

    const getStyles = {
        'default': {
            paddingTop: '1.5rem',
        },
        'overflow': {
            maxWidth: '700px',
            overflowX: 'auto',
            paddingTop: '1.5rem',
        }
    }

    return (
        <div className="c-table-preview" style={exampleState.isOverflow ? getStyles['overflow'] : getStyles['default']}>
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
                    <tr>
                        {(exampleState.tableRow === 'component' && exampleState.isSelectable) && (
                            <Th
                                width="36px"
                                textAlign={exampleState.textAlign !== 'default' ? exampleState.textAlign : `left`}
                                verticalAlign="middle"
                                cellSpacing={
                                    exampleState.isSelectable || exampleState.isFavoriteEnabled
                                        ? 'none'
                                        : undefined
                                }
                            >
                                <div className={classNames({
                                    'c-table-preview-select-all-checkbox': true,
                                    'c-table-preview-select-all-checkbox--is-indeterminate': isIndeterminateSelected,
                                })}>
                                    <Checkbox
                                        id={`tr-choice-select-all-${tableId}`}
                                        checked={isAllSelected}
                                        hideLabel={true}
                                        name="selectable"
                                        label="Select all items"
                                        onChange={toggleSelectAll}
                                    />
                                </div>
                            </Th>
                        )}
                        <Th
                            minWidth={exampleState.isOverflow ? `600px` : undefined}
                            textAlign={exampleState.textAlign !== 'default' ? exampleState.textAlign : `left`}
                            verticalAlign="middle"
                            cellSpacing={
                                exampleState.isSelectable || exampleState.isFavoriteEnabled
                                    ? 'none'
                                    : undefined
                            }>
                            Campaign
                        </Th>
                        <Th
                            width="19%"
                            minWidth={exampleState.isOverflow ? `200px` : undefined}
                            textAlign={exampleState.textAlign !== 'default' ? exampleState.textAlign : `left`}
                            verticalAlign="middle"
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
                        {exampleState.tableRow === 'component' &&
                            <Th className="c-table-preview__other-actions">
                                <span className="cmds-g-visuallyhidden">Other actions</span>
                            </Th>
                        }
                    </tr>
                </thead>
                <tbody>
                    {exampleState.tableRow === 'component' ? (
                        selectableTableData.map((item, i) => (
                            <Tr
                                key={`key-${i}`}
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
                                    <React.Fragment>
                                        {exampleState.hasCustomActions && (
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
