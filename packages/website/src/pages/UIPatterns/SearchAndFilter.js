import React, {useEffect, useState} from 'react';
import {Spacing} from '../../components/Spacing';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {Link} from 'react-router-dom';
import {SearchAndFilterExample} from './SearchAndFilterExample';

import {SearchInput} from '@cmds/input';
import {Select} from '@cmds/select';
import {Lozenge} from '@cmds/lozenge';

import {Table, Th, Tr, Td} from '@cmds/table';
import {tableActionsData, tableData} from './TableData';

const SearchAndFilter = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Searching and filtering`;
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Searching and filtering"
                introduction="Search and filter functionality should assist the end user in locating the information they are looking for."
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        The <a href="/#/components/input/examples?viewCategory=single&component=search-input&connectRight=none&hasLabel=true&required=false&isInvalid=false&hasPlaceholder=true&hasDescription=true">SearchInput</a> and <a href="https://cmds.campmon.com/#/components/button/examples?appearance=primary&size=large&icon=none&viewCategory=filterButton">FilterButton</a> are existing components with foundational behaviour, and support search and filtering patterns. Search and filter UI generally appears <a href="/#/ui-patterns/tables/">above a table</a>.
                    </p>
                </div>
            </div>
            <SearchAndFilterExample />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Searching data</h2>}
                        id="searching"
                    />
                    <h3>Input</h3>
                    <p>The input should contain a placeholder with at least the text “Search”, or also explicitly the information that is being searched, for example “Search lists” or “Search automations”.</p>
                    <p>In its empty state, the input should have a search icon on the right. Once the input is interacted with and is no longer empty, the search icon should change to a button with a cross icon. Pressing this button clears the search field and resets the search results. Pressing <kbd>Escape</kbd> performs the same action, however the input should remain focused.</p>
                </div>
            </div>
            <Spacing top="32" bottom="16">
                <div style={{
                    border: '1px solid var(--cmds-docs-color-border)',
                    padding: '32px',
                    pointerEvents: 'none',
                    position: 'relative',
                }}>
                    <div className="cmds-g-layout-pinned" style={{marginBottom: '8px', marginTop: '8px'}}>
                        <div style={{width: '50%'}}>
                            <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                                <div style={{flexGrow: '1'}}>
                                    <SearchInput
                                        value="newsletter"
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
                    </div>
                </div>
            </Spacing>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <h3>Search behaviour</h3>
                    <ul>
                        <li>Search should return results in real time; i.e. as the user types in the input, <strong>or</strong> return results when the <kbd>Enter</kbd> key is pressed</li>
                        <li>While results are being loaded, a <a href="/#/components/spinner/">Spinner</a> should be used for visual feedback</li>
                    </ul>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Filtering data</h2>}
                        id="filtering"
                    />
                    <p>Filtering is used to narrow down a search by criteria such as category or tag. This criteria can appear in a <a href="/#/component/select/">Select</a> or an <a href="/#/components/inline-dialog/">InlineDialog</a>.</p>
                    <p>Filtering should always update results in real time.</p>
                    <HeadingWithLink
                        component={<h3>Inline dialog usage</h3>}
                        id="filtering"
                    />
                    <p>The inline dialog usually contains a list of options that the user can select to filter by, in the form of <a href="/#/components/choice">radio type Choices</a>. Some guidelines for using the inline dialog for filtering include</p>
                    <ul>
                        <li>The FilterButton should be used as a trigger for the inline dialog, as it handles the display of an icon and a button to allow filter terms to be cleared</li>
                        <li>The inline dialog should focus immediately after clicking the FilterButton trigger</li>
                        <li>The inline dialog should remain open when the user is interacting with its contents</li>
                        <li>The FilterButton trigger text, and the search results, should update in real time as the user selects options from inside the dialog</li>
                        <li>The clear button should reset the FilterButton to its original text, and update the search results, but the FilterButton should remain focused</li>
                    </ul>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Search results</h2>}
                        id="search-results"
                    />
                    <ul>
                        <li>A <a href="/#/components/lozenge/">Lozenge</a> with the copy “[number] results found” should be displayed under the search input and above the results</li>
                        <li>Where possible, appearances of the search term should be highlighted in the results</li>
                        <li>If there are no results, a message (with a similar appearance to the <a href="/#/ui-patterns/tables#empty-states">Table empty state pattern</a>) should be displayed encouraging the user to try different search terms</li>
                    </ul>
                </div>
            </div>
            <Spacing top="32" bottom="16">
                <div style={{
                    border: '1px solid var(--cmds-docs-color-border)',
                    padding: '32px',
                    pointerEvents: 'none',
                    position: 'relative',
                }}>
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
                                        <span className="cmds-g-visuallyhidden">Other actions</span>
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
            </Spacing>
        </div>
    );
};

export {SearchAndFilter};
