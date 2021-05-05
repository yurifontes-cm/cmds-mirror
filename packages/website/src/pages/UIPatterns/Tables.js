import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {Spacing} from '@cmds/spacing';

const Tables = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Tables`;
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Tables"
                introduction={
                    <p>
                        Tables are used to display user data and provide a way of organising the data. Content in the table
                        can include text, links, icons, and menus with actions.
                    </p>
                }
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Placement</h2>}
                        id="table-placement"
                    />
                    <Spacing bottom="medium">
                        <p>Areas of the table:</p>
                        <ul>
                            <li>search and filter, above the table header, on the left</li>
                            <li>additional table-based actions, above the table header, on the right (opposite the search and filter)</li>
                            <li>table header, directly above the table</li>
                            <li>action bar, above the table header (replaces search and filter position when selections are made)</li>
                        </ul>
                        <p>Areas of the action bar:</p>
                        <ul>
                            <li>selection information, on the left</li>
                            <li>action to select or deselect, next to the selection information</li>
                            <li>other available bulk actions, on the right</li>
                        </ul>
                        <p>Areas of the table row’s resting state:</p>
                        <ul>
                            <li>name is included in the row, on the left</li>
                            <li>actions are displayed in an <a href="/#/components/overflow-menu">Overflow menu</a> on the right</li>
                        </ul>
                        <p>Areas of the table row’s hovered or focused state:</p>
                        <ul>
                            <li>selection checkbox on the left of the row, outside the table</li>
                            <li>actions menu icon is outlined</li>
                            <li>primary action from the menu is shown in a button to the left of the menu</li>
                        </ul>
                    </Spacing>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">States</h2>}
                        id="states"
                    />
                    <HeadingWithLink
                        component={<h3>Navigating data states</h3>}
                        id="navigating-data-states"
                    />
                    <p><a href="/#/components/tabs/">Tabs</a> are used to organise the same data type in different states, e.g. the different states of subscribers are <strong>Active</strong>, <strong>Unsubscribed</strong>, <strong>Bounced</strong> and <strong>Deleted</strong>.</p>
                    <HeadingWithLink
                        component={<h3>Empty states</h3>}
                        id="empty-states"
                    />
                    <p>The search and filters stay in place in the empty state. The message for the empty state is displayed in the area that normally houses the table.</p>
                    <HeadingWithLink
                        component={<h3>Loading states</h3>}
                        id="loading-states"
                    />
                    <p>For the table’s loading state, we load the search, filters, and headers of the table, since we already know about the table structure prior to data being loaded.</p>
                    <Spacing bottom="medium">
                        <p>While data in the table is loading, we show the approximate shape of the data with <a href="/#/components/skeleton-loader">Skeleton loaders</a> to indicate to the customer that something is happening – it does not need to be exact.</p>
                    </Spacing>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Behaviour</h2>}
                        id="states"
                    />
                    <HeadingWithLink
                        component={<h3>Select and deselect</h3>}
                        id="select-deselect"
                    />
                    <p>Individual checkboxes appear to the left of the row (outside of the table) when you hover a row.</p>
                    <p>When <strong>1 checkbox is selected</strong>, all checkboxes become visible and the row is selected.</p>
                    <p>When a row is selected, the actions menu in the row is no longer visible. The action bar appears, and the copy indicates the number of items selected with the action <strong>Select all</strong>. This action will select only what is visible in the current rendered view (including during a search result or when filters are applied).</p>
                    <p>When <strong>more than 1 checkbox is selected</strong>, the action in the action bar is <strong>Deselect all</strong>.</p>
                    <p>The action bar copy updates depending on how many rows are selected.</p>
                    <HeadingWithLink
                        component={<h3>Multiple row select</h3>}
                        id="row-selection"
                    />
                    <Spacing bottom="medium">
                        <p>Multiple row selection adopts the <kbd>Shift + click</kbd> behaviour similar to that of operating systems and their applications. The user can select multiple items using the <kbd>Shift</kbd> key on their keyboard.</p>
                        <p>The behaviour is as follows:</p>
                        <ul>
                            <li>After clicking one item, the user can hold down the <kbd>Shift</kbd> key and click another item. All items <strong>between the items that were clicked</strong> (inclusive of the ones that were clicked) will be selected or deselected, depending on their initial state.</li>
                            <li>If some of the items between the initial click and the last click are selected, the pattern assumes selection.</li>
                            <li>If all the items are selected, they will be deselected.</li>
                            <li>If all the items are not selected, they will be selected.</li>
                        </ul>
                    </Spacing>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Row content</h2>}
                        id="row-content"
                    />
                    <HeadingWithLink
                        component={<h3>Data density</h3>}
                        id="data-density"
                    />
                    <p>We aim to maximise the amount of rows displayed in a table by:</p>
                    <ul>
                        <li>Limiting lines to 1 line per row.</li>
                        <li>Truncating text strings when they exceed 1 line. We use the HTML <code>title</code> attribute to display the full text.</li>
                    </ul>
                    <HeadingWithLink
                        component={<h3>Table headers</h3>}
                        id="table-headers"
                    />
                    <p>Table headers match the alignment of text in the corresponding column. There is no table header for the actions menu column.</p>
                    <p>Table headers are always visible when scrolling.</p>
                    <p>When a user is in the process of selecting items, the action bar and the table headers continue to be visible above the table and stay in position as the user scrolls.</p>
                    <HeadingWithLink
                        component={<h3>Alignment of data</h3>}
                        id="alignment"
                    />
                    <ul>
                        <li>Text is left aligned</li>
                        <li>Numbers and dates are right aligned</li>
                        <li>Table headers match the alignment of text</li>
                    </ul>
                    <HeadingWithLink
                        component={<h3>Data formats</h3>}
                        id="data-formats"
                    />
                    <Spacing bottom="medium">
                        <p>Dates in tables are relative. Dates follow <a href="/#/writing/dates-and-times#date-formats">Date formats</a> unless there is a good reason not to. For example, exact dates and times hold extreme importance in scheduling a campaign.</p>
                    </Spacing>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Actions</h2>}
                        id="actions"
                    />
                    <p></p>
                    <HeadingWithLink
                        component={<h3>Action confirmation</h3>}
                        id="action-confirmation"
                    />
                    <p>When the user has taken a destructive action, an <a href="/#/ui-patterns/dialogs#alert-dialog">alert dialog</a> is displayed, asking the user to confirm their action.</p>
                    <p>Examples of action confirmation:</p>
                    <ul>
                        <li>deleting a campaign</li>
                        <li>cancelling a scheduled campaign</li>
                        <li>deleting a list</li>
                    </ul>
                    <HeadingWithLink
                        component={<h3>Action feedback</h3>}
                        id="action-feedback"
                    />
                    <p>When a process is occurring in the background, we communicate updates with <a href="/#/components/toast/">Toast</a> and snackbar messaging.</p>
                    <p>Examples of action feedback:</p>
                    <ul>
                        <li>copying a campaign</li>
                        <li>deleting a campaign after the user has confirmed the action</li>
                        <li>moving a subscriber to Unsubscribed status</li>
                    </ul>
                    <HeadingWithLink
                        component={<h3>Bulk actions</h3>}
                        id="bulk-actions"
                    />
                    <p>Bulk actions appear in the action bar once more than 1 item is selected.</p>
                    <p>If an action is not available, it is still displayed but is disabled, and will be enabled once it is available. For example, the <strong>Compare</strong> action for Sent campaigns is not available when only one Sent campaign is selected.</p>
                    <p>When no bulk actions are selected, no checkboxes are visible in the table.</p>
                </div>
            </div>
        </div>
    );
};

export {Tables};
