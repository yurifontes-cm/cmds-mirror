import React from 'react';
import {Spacing} from '../../components/Spacing';
import {Table, Th, Tr, Td} from '@cmds/table';
import {tableActionsData, tableData} from './TableData';

import {SearchInput} from '@cmds/input';
import {Select} from '@cmds/select';
import {ListIcon, ThumbnailIcon} from '@cmds/icon';

const SearchAndFilterExample = () => {
    return (
        <Spacing top="32" bottom="16">
            <div style={{
                border: '1px solid var(--cmds-docs-color-border)',
                padding: '32px',
                pointerEvents: 'none',
                position: 'relative',
            }}>
                <div className="cmds-g-layout-pinned" style={{marginBottom: '48px', marginTop: '8px'}}>
                    <div style={{width: '50%'}}>
                        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                            <div style={{flexGrow: '1'}}>
                                <SearchInput
                                    value=""
                                    id="search-filter-docs-search"
                                    label="Search campaigns"
                                    hideLabel={true}
                                    placeholder="Search"
                                    onChange={() => {}}
                                />
                            </div>
                            <Select
                                defaultValue="Draft campaigns"
                                label="Campaign type"
                                hideLabel={true}
                                id="search-filter-docs-search-select"
                            >
                                <option>All campaigns</option>
                                <option>Draft campaigns</option>
                                <option>Sent campaigns</option>
                                <option>Deleted campaigns</option>
                            </Select>
                        </div>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{
                            alignItems: 'center',
                            display: 'flex',
                            justifyContent: 'center',
                            padding: '8px'
                        }}>
                            <ThumbnailIcon size="base" />
                        </div>
                        <div style={{
                            alignItems: 'center',
                            backgroundColor: 'rgba(233, 235, 239, 0.6)',
                            borderRadius: '3px',
                            display: 'flex',
                            justifyContent: 'center',
                            padding: '8px'
                        }}>
                            <ListIcon size="base" />
                        </div>
                    </div>
                </div>
                <div>
                    <Table id="table-docs" density="x-compact">
                        <thead>
                            <tr>
                                <Th
                                    textAlign="left"
                                    cellSpacing="none">
                                    Campaign
                                </Th>
                                <Th width="13%" textAlign="right">
                                    Opened
                                </Th>
                                <Th width="13%" textAlign="right">
                                    Clicked
                                </Th>
                                <Th width="13%" textAlign="right">
                                    Recipients
                                </Th>
                                <Th width="19%" textAlign="right" className="c-campaigns-table-sent">
                                    Sent
                                </Th>
                                <Th width="72px">
                                    <span className="cmds-g-visuallyhidden">Other actions</span>
                                </Th>
                            </tr>
                        </thead>
                        <tbody>
                            {tableData.slice(0, 3).map((item, i) => (
                                <Tr
                                    key={`example-initial-${i}`}
                                    id={item.id}
                                    actions={tableActionsData}
                                    label={item.campaignName}>
                                    <Td verticalAlign="middle">{item.campaignName}</Td>
                                    <Td
                                        verticalAlign="middle"
                                        textAlign="right">
                                        {item.opens}
                                    </Td>
                                    <Td
                                        verticalAlign="middle"
                                        textAlign="right">
                                        {item.clicks}
                                    </Td>
                                    <Td
                                        verticalAlign="middle"
                                        textAlign="right">
                                        {item.recipients}
                                    </Td>
                                    <Td
                                        verticalAlign="middle"
                                        textAlign="right"
                                        className="c-campaigns-table-sent">
                                        {item.sent}
                                    </Td>
                                </Tr>
                            ))}
                        </tbody>
                    </Table>
                </div>
            </div>
        </Spacing>
    );
};

export {SearchAndFilterExample};