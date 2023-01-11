import React from 'react';
import {Table, Th, Tr, Td} from '@cmds/table';
import {tableActionsData, tableData} from './../TableData';

import {Lozenge} from '@cmds/lozenge';
import {SearchInput} from '@cmds/input';
import {Select} from '@cmds/select';

import {TooltipPopover} from '@cmds/tooltip';

const LozengeExample = () => {
    return (
        <div style={{
            border: '1px solid var(--cmds-docs-color-border)',
            padding: '32px',
            pointerEvents: 'none',
            position: 'relative',
        }}>
            <div style={{
                left: '156px',
                position: 'absolute',
                top: '93px',
                zIndex: '1',
            }}>
                <TooltipPopover
                    type="infotip"
                    id="search-docs-lozenge-popover"
                    width="170px"
                    arrowPosition="left-middle"
                    textAlign="center"
                >
                    Lozenge indicates number of results
                </TooltipPopover>
            </div>
            <div className="cmds-g-layout-pinned" style={{marginBottom: '24px', marginTop: '8px'}}>
                <div style={{width: '50%'}}>
                    <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                        <div style={{flexGrow: '1'}}>
                            <SearchInput
                                value="da"
                                id="search-filter-docs-search"
                                label="Search campaigns"
                                hideLabel={true}
                                placeholder="Search"
                                onChange={() => {}}
                            />
                        </div>
                        <Select
                            defaultValue="Sent campaigns"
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
            </div>
            <div>
                <div style={{marginBottom: '24px'}}>
                    <Lozenge isUppercase={false}>
                        <span style={{fontWeight: '500'}}>2 results found</span>
                    </Lozenge>
                </div>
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
                                <span className="cmds-docs-visuallyhidden">Other actions</span>
                            </Th>
                        </tr>
                    </thead>
                    <tbody>
                        <Tr
                            key={`example-initial-dark`}
                            id={tableData[0].id}
                            actions={tableActionsData}
                            label={tableData[0].campaignName}>
                            <Td verticalAlign="middle">{tableData[0].campaignName}</Td>
                            <Td
                                verticalAlign="middle"
                                textAlign="right">
                                {tableData[0].opens}
                            </Td>
                            <Td
                                verticalAlign="middle"
                                textAlign="right">
                                {tableData[0].clicks}
                            </Td>
                            <Td
                                verticalAlign="middle"
                                textAlign="right">
                                {tableData[0].recipients}
                            </Td>
                            <Td
                                verticalAlign="middle"
                                textAlign="right"
                                className="c-campaigns-table-sent">
                                {tableData[0].sent}
                            </Td>
                        </Tr>
                        <Tr
                            key={`example-initial-joy`}
                            id={tableData[2].id}
                            actions={tableActionsData}
                            label={tableData[2].campaignName}>
                            <Td verticalAlign="middle">{tableData[2].campaignName}</Td>
                            <Td
                                verticalAlign="middle"
                                textAlign="right">
                                {tableData[2].opens}
                            </Td>
                            <Td
                                verticalAlign="middle"
                                textAlign="right">
                                {tableData[2].clicks}
                            </Td>
                            <Td
                                verticalAlign="middle"
                                textAlign="right">
                                {tableData[2].recipients}
                            </Td>
                            <Td
                                verticalAlign="middle"
                                textAlign="right"
                                className="c-campaigns-table-sent">
                                {tableData[2].sent}
                            </Td>
                        </Tr>
                    </tbody>
                </Table>
            </div>
        </div>
    );
};

export {LozengeExample};