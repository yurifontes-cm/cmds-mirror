import React from 'react';
import {Table, TableHeader, Th, Tr, Td} from '@cmds/table';
import {tableActionsData, tableData} from '../TableData';
import './LinkStyleHoverExample.css';

const LinkStyleHoverExample = () => {

    const onSelectChange = () => {};

    return (
        <figure id="link-style-hover">
            <div
                style={{
                padding: '48px',
                pointerEvents: 'none',
                overflow: 'hidden',
                position: 'relative',
            }}>
                <div
                    className="cmds-docs-table-patterns-rows cmds-docs-table-patterns-rows--hover" style={{
                    color: 'var(--cmds-g-color-text-secondary-medium)',
                    pointerEvents: 'none',
                }}>
                    <Table id="table-docs-rows-hover" density="x-compact">
                        <thead>
                            <TableHeader
                                id="table-docs-rows-hover"
                                isSelectAllIndeterminate={false}
                                isSelectAllChecked={() => {}}
                                onSelectAllChange={() => {}}
                            >
                                <Th
                                    textAlign="left"
                                    cellSpacing="none">
                                    Campaign
                                </Th>
                                <Th className="cmds-docs-table-patterns__column-low-priority" width="13%" textAlign="right">
                                    Opened
                                </Th>
                                <Th className="cmds-docs-table-patterns__column-low-priority" width="13%" textAlign="right">
                                    Clicked
                                </Th>
                                <Th className="cmds-docs-table-patterns__column-low-priority" width="13%" textAlign="right">
                                    Recipients
                                </Th>
                                <Th className="cmds-docs-table-patterns__column-low-priority" width="19%" textAlign="right" className="c-campaigns-table-sent">
                                    Sent
                                </Th>
                            </TableHeader>
                        </thead>
                        <tbody>
                            {tableData.slice(4, 6).map((item, i) => (
                                <Tr
                                    key={`example-row-hover-focus-state-${i}`}
                                    onSelect={() => onSelectChange(item.id)}
                                    isSelectable={true}
                                    isSelectableVisible={i === 0 ? true : undefined}
                                    customRowActionSlot={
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
                                                    background: 'var(--cmds-g-secondary-button-background-color)',
                                                    border: '1px solid var(--cmds-g-color-border-primary)',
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
                                    }
                                    id={item.id}
                                    actions={tableActionsData}
                                    href={item.href}
                                    label={item.campaignName}>
                                    <Td verticalAlign="middle">{item.campaignName}</Td>
                                    <Td
                                        className="cmds-docs-table-patterns__column-low-priority"
                                        verticalAlign="middle"
                                        textAlign="right">
                                        {item.opens}
                                    </Td>
                                    <Td
                                        className="cmds-docs-table-patterns__column-low-priority"
                                        verticalAlign="middle"
                                        textAlign="right">
                                        {item.clicks}
                                    </Td>
                                    <Td
                                        className="cmds-docs-table-patterns__column-low-priority"
                                        verticalAlign="middle"
                                        textAlign="right">
                                        {item.recipients}
                                    </Td>
                                    <Td
                                        className="cmds-docs-table-patterns__column-low-priority c-campaigns-table-sent"
                                        verticalAlign="middle"
                                        textAlign="right">
                                        {item.sent}
                                    </Td>
                                </Tr>
                            ))}
                        </tbody>
                    </Table>
                </div>
            </div>
            <figcaption>An example of a primary link style in a table when a row is hovered</figcaption>
        </figure>
    );
};

export {LinkStyleHoverExample};