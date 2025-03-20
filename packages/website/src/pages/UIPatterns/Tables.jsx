import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {Spacing} from '../../components/Spacing';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {Table, Th, Tr, Td} from '@cmds/table';
import {tableActionsData, tableData} from './TableData';

import {Input} from '@cmds/input';
import {Select} from '@cmds/select';
import {SkeletonLoader, SkeletonLoaderItem} from '@cmds/skeleton-loader';

import {ActionBar, ActionBarButton} from '@cmds/action-bar';
import {Button} from '@cmds/button';
import {Icon, CopyIcon, DeleteIcon, ListIcon, SearchIcon, TagIcon, ThumbnailIcon} from '@cmds/icon';
import {TooltipPopover} from '@cmds/tooltip';

import './Tables.scss';

const CompareIcon =
    <Icon viewBox="0 0 512 512" size="base">
        <path
            d="M346 111c80.081 0 145 64.919 145 145s-64.919 145-145 145c-33.45 0-64.254-11.326-88.787-30.353l-.709.353h-.01l-1.313-.66C230.584 389.552 199.63 401 166 401c-80.081 0-145-64.919-145-145s64.919-145 145-145c34.005 0 65.276 11.705 90.003 31.307C280.725 122.705 311.996 111 346 111zm-.383 35.5c-21.169 0-40.934 6.007-57.686 16.41C322.871 188.283 344 221.344 344 257.5c0 35.377-20.229 67.79-53.828 92.94 16.26 9.572 35.212 15.06 55.445 15.06 60.475 0 109.5-49.025 109.5-109.5s-49.025-109.5-109.5-109.5zm-179.734-.383c-60.475 0-109.5 49.025-109.5 109.5s49.025 109.5 109.5 109.5c20.465 0 39.618-5.614 56.005-15.386C188.85 324.681 169 292.544 169 257.5c0-36.012 20.962-68.954 55.652-94.289-16.979-10.824-37.142-17.094-58.77-17.094z"
            fill="currentColor"
            fillRule="evenodd"
        />
    </Icon>;

const Tables = () => {

    const [selectedTableRows, updateSelectedTableRows] = useState([]);

    const onSelectChange = (rowId) => {
        const isSelected = (selectedTableRows).includes(rowId);

        if (isSelected) {
            updateSelectedTableRows(selectedTableRows.filter((id) => id !== rowId));
        } else {
            updateSelectedTableRows([rowId, ...selectedTableRows]);
        }
    };

    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Tables`;
    }, []);

    return (
        <div>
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
                <div className="cmds-docs-typography cmds-docs-styled-links">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Placement</h2>}
                        id="table-placement"
                    />
                    <p>Areas of the table:</p>
                    <ul>
                        <li>search and filter, above the table header, on the left</li>
                        <li>additional table-based actions, above the table header, on the right (opposite the search and filter)</li>
                        <li>table header, directly above the table</li>
                        <li>action bar, above the table header (replaces search and filter position when selections are made)</li>
                    </ul>
                </div>
            </div>
            <Spacing top="32" bottom="16">
                <div className="cmds-docs-table-patterns" style={{
                    border: '1px solid var(--cmds-docs-color-border)',
                    minWidth: '860px',
                    padding: '32px',
                    pointerEvents: 'none',
                    position: 'relative',
                }}>
                    <div className="cmds-g-layout-pinned" style={{marginBottom: '48px', marginTop: '8px'}}>
                        <div style={{width: '50%'}}>
                            <Input
                                value=""
                                id="table-docs-search"
                                label="Search"
                                hideLabel={true}
                                placeholder="Search"
                                onChange={() => {}}
                                onBlur={() => {}}
                                iconSlotRight={<SearchIcon size="16" />}
                                connectRight={
                                    <Select
                                        defaultValue="Draft campaigns"
                                        label="Campaign type"
                                        hideLabel={true}
                                        id="table-docs-search-select"
                                    >
                                        <option>All campaigns</option>
                                        <option>Draft campaigns</option>
                                        <option>Sent campaigns</option>
                                        <option>Deleted campaigns</option>
                                    </Select>
                                }
                            />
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
                                    <Th width="16px">
                                        <span className="cmds-docs-visuallyhidden">Select</span>
                                    </Th>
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
                                {tableData.map((item, i) => (
                                    <Tr
                                        key={`example-initial-${i}`}
                                        onSelect={() => onSelectChange(item.id)}
                                        isSelectable={true}
                                        isSelectableVisible={selectedTableRows.length >= 1 ? true : undefined}
                                        isSelected={selectedTableRows.includes(item.id) ? true : false}
                                        isActionsHidden={selectedTableRows.length > 0}
                                        id={item.id}
                                        actions={tableActionsData}
                                        href={item.href}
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
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography cmds-docs-styled-links">
                    <h3>Action bar</h3>
                    <ul>
                        <li>selection information, on the left</li>
                        <li>action to select or deselect, next to the selection information</li>
                        <li>other available bulk actions, on the right</li>
                    </ul>
                </div>
            </div>
            <Spacing top="32" bottom="16">
                <div
                    className="cmds-docs-table-patterns"
                    style={{
                    border: '1px solid var(--cmds-docs-color-border)',
                    minWidth: '860px',
                    padding: '32px 32px 32px 56px',
                    pointerEvents: 'none',
                    position: 'relative',
                }}>
                    <div style={{
                        left: '35px',
                        position: 'absolute',
                        top: '-16px',
                    }}>
                        <TooltipPopover
                            type="infotip"
                            id="table-docs-action-bar-text-popover"
                            width="auto"
                            arrowPosition="bottom-center"
                        >
                            Selection information
                        </TooltipPopover>
                    </div>
                    <div style={{
                        left: '273px',
                        position: 'absolute',
                        top: '-16px',
                    }}>
                        <TooltipPopover
                            type="infotip"
                            id="table-docs-action-bar-action-popover"
                            width="auto"
                            arrowPosition="bottom-center"
                        >
                            Action
                        </TooltipPopover>
                    </div>
                    <div style={{
                        right: '100px',
                        position: 'absolute',
                        top: '-16px',
                    }}>
                        <TooltipPopover
                            type="infotip"
                            id="table-docs-action-bar-bulk-actions-popover"
                            width="auto"
                            arrowPosition="bottom-center"
                        >
                            Bulk actions
                        </TooltipPopover>
                    </div>
                    <div style={{marginBottom: '36px'}}>
                        <ActionBar
                            descriptionSlot={
                                <React.Fragment>
                                    <div>3 campaigns selected</div>
                                    <div>
                                        <Button
                                            appearance="link"
                                            onClick={() => {
                                                console.log('Clicked the action');
                                            }}>
                                            Deselect all
                                        </Button>
                                    </div>
                                </React.Fragment>
                            }
                            actionSlot={[
                                <ActionBarButton
                                    icon={<CopyIcon size="base" />}
                                    text="Copy"
                                    onClick={() => {
                                        console.log('Copy button clicked');
                                    }}
                                />,
                                <ActionBarButton
                                    icon={<DeleteIcon size="base" />}
                                    text="Delete"
                                    onClick={() => {
                                        console.log('Delete button clicked');
                                    }}
                                />
                            ]}
                        />
                    </div>
                    <Table id="table-docs-action-bar" density="x-compact">
                        <thead>
                            <tr>
                                <Th width="16px">
                                    <span className="cmds-docs-visuallyhidden">Select</span>
                                </Th>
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
                            {tableData.map((item, i) => (
                                <Tr
                                    key={`example-action-bar-${i}`}
                                    onSelect={() => onSelectChange(item.id)}
                                    isSelectable={true}
                                    isSelectableVisible={true}
                                    isActionsHidden={true}
                                    isSelected={i > 1 && i < 5 ? true : false}
                                    id={item.id}
                                    actions={tableActionsData}
                                    href={item.href}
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
            </Spacing>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography cmds-docs-styled-links">
                    <h3>Row resting state</h3>
                    <ul>
                        <li>name is included in the row, on the left</li>
                        <li>actions are displayed in an <Link to="/components/overflow-menu">Overflow menu</Link> on the right</li>
                    </ul>
                </div>
            </div>
            <Spacing top="32" bottom="16">
                <div className="cmds-docs-table-patterns cmds-docs-table-patterns-rows" style={{
                    border: '1px solid var(--cmds-docs-color-border)',
                    minWidth: '860px',
                    padding: '32px 24px',
                    pointerEvents: 'none',
                    position: 'relative',
                }}>
                    <div style={{
                        left: '140px',
                        position: 'absolute',
                        top: '11px',
                    }}>
                        <TooltipPopover
                            type="infotip"
                            id="table-docs-rows-resting-name-popover"
                            width="auto"
                            arrowPosition="bottom-center"
                        >
                            Name
                        </TooltipPopover>
                    </div>
                    <div style={{
                        position: 'absolute',
                        right: '14px',
                        top: '11px',
                        zIndex: '1',
                    }}>
                        <TooltipPopover
                            type="infotip"
                            id="table-docs-rows-resting-menu-popover"
                            width="auto"
                            arrowPosition="bottom-center"
                        >
                            Actions
                        </TooltipPopover>
                    </div>
                    <Table id="table-docs-rows-resting" density="x-compact">
                        <thead>
                            <tr>
                                <Th width="16px">
                                    <span className="cmds-docs-visuallyhidden">Select</span>
                                </Th>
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
                            {tableData.slice(2, 4).map((item, i) => (
                                <Tr
                                    key={`example-row-resting-state-${i}`}
                                    onSelect={() => onSelectChange(item.id)}
                                    isSelectable={true}
                                    isSelectableVisible={false}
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
                                    }
                                    id={item.id}
                                    actions={tableActionsData}
                                    href={item.href}
                                    label={item.campaignName}>
                                    <Td verticalAlign="middle">
                                            {item.campaignName}
                                    </Td>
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
            </Spacing>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <h3>Row hover or focus state</h3>
                    <ul>
                        <li>selection checkbox on the left of the row, outside the table</li>
                        <li>actions menu icon is outlined</li>
                        <li>primary action from the menu is shown in a button to the left of the menu</li>
                        <li>space is always reserved for the primary action in the button to appear next to the menu without covering text</li>
                    </ul>
                </div>
            </div>
            <Spacing top="32" bottom="32">
                <div className="cmds-docs-table-patterns cmds-docs-table-patterns-rows cmds-docs-table-patterns-rows--hover" style={{
                    border: '1px solid var(--cmds-docs-color-border)',
                    minWidth: '860px',
                    padding: '24px 24px 24px 56px',
                    pointerEvents: 'none',
                    position: 'relative',
                }}>
                    <div style={{
                        left: '-100px',
                        position: 'absolute',
                        top: '44px',
                    }}>
                        <TooltipPopover
                            type="infotip"
                            id="table-docs-rows-hover-checkbox-popover"
                            width="6.5rem"
                            arrowPosition="right-middle"
                            textAlign="center"
                        >
                            Selection checkbox
                        </TooltipPopover>
                    </div>
                    <div style={{
                        right: '106px',
                        position: 'absolute',
                        top: '3px',
                    }}>
                        <TooltipPopover
                            type="infotip"
                            id="table-docs-rows-hover-primary-action-popover"
                            width="auto"
                            arrowPosition="bottom-right"
                        >
                            Primary action
                        </TooltipPopover>
                    </div>
                    <div style={{
                        right: '12px',
                        position: 'absolute',
                        top: '-22px',
                    }}>
                        <TooltipPopover
                            type="infotip"
                            id="table-docs-rows-hover-menu-popover"
                            width="5.5rem"
                            arrowPosition="bottom-center"
                            textAlign="center"
                        >
                            Icon outlined
                        </TooltipPopover>
                    </div>
                    <div style={{
                        right: '28px',
                        position: 'absolute',
                        bottom: '-45px',
                    }}>
                        <TooltipPopover
                            type="infotip"
                            id="table-docs-rows-hover-reserved-space-popover"
                            width="10rem"
                            arrowPosition="top-center"
                            textAlign="center"
                        >
                            Space reserved for action on hover
                        </TooltipPopover>
                    </div>
                    <Table id="table-docs-rows-hover" density="x-compact">
                        <thead>
                            <tr>
                                <Th width="16px">
                                    <span className="cmds-docs-visuallyhidden">Select</span>
                                </Th>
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
                                    }
                                    id={item.id}
                                    actions={tableActionsData}
                                    href={item.href}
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
            </Spacing>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography cmds-docs-styled-links">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">States</h2>}
                        id="states"
                    />
                    <HeadingWithLink
                        component={<h3>Navigating data states</h3>}
                        id="navigating-data-states"
                    />
                    <p><Link to="/components/tabs/">Tabs</Link> are used to organise the same data type in different states, e.g. the different states of subscribers are <strong>Active</strong>, <strong>Unsubscribed</strong>, <strong>Bounced</strong> and <strong>Deleted</strong>.</p>
                    <HeadingWithLink
                        component={<h3>Empty states</h3>}
                        id="empty-states"
                    />
                    <p>The search and filters stay in place in the empty state. The message for the empty state is displayed in the area that normally houses the table.</p>
                </div>
            </div>
            <Spacing top="0" bottom="8">
                <div style={{
                    border: '1px solid var(--cmds-docs-color-border)',
                    minWidth: '860px',
                    padding: '32px',
                    pointerEvents: 'none',
                    position: 'relative',
                }}>
                    <div className="cmds-g-layout-pinned" style={{marginBottom: '16px', marginTop: '8px'}}>
                        <div style={{width: '50%'}}>
                            <Input
                                value=""
                                id="table-docs-search"
                                label="Search"
                                hideLabel={true}
                                placeholder="Search"
                                onChange={() => {}}
                                onBlur={() => {}}
                                iconSlotRight={<SearchIcon size="16" />}
                                connectRight={
                                    <Select
                                        defaultValue="All campaigns"
                                        label="Campaign type"
                                        hideLabel={true}
                                        id="table-docs-search-select"
                                    >
                                        <option>All campaigns</option>
                                        <option>Draft campaigns</option>
                                        <option>Sent campaigns</option>
                                        <option>Deleted campaigns</option>
                                    </Select>
                                }
                            />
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
                    <div style={{border: '1px solid #d2d7df', borderRadius: '3px', padding: '6rem', textAlign: 'center'}}>
                        <p style={{fontWeight: 700, marginBottom: '16px'}}>You haven’t created any campaigns</p>
                        <p style={{fontSize: '14px'}}>Once you create campaigns they will appear here</p>
                    </div>
                </div>
            </Spacing>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography cmds-docs-styled-links">
                    <HeadingWithLink
                        component={<h3>Loading states</h3>}
                        id="loading-states"
                    />
                    <p>For the table’s loading state, we load the search, filters, and headers of the table, since we already know about the table structure prior to data being loaded.</p>
                    <Spacing bottom="8">
                        <p>While data in the table is loading, we show the approximate shape of the data with <Link to="/components/skeleton-loader">Skeleton loaders</Link> to indicate to the customer that something is happening – it does not need to be exact.</p>
                    </Spacing>
                </div>
            </div>
            <Spacing top="0" bottom="32">
                <div style={{
                    border: '1px solid var(--cmds-docs-color-border)',
                    minWidth: '860px',
                    padding: '32px',
                    pointerEvents: 'none',
                    position: 'relative',
                }}>
                    <div className="cmds-g-layout-pinned" style={{marginBottom: '48px', marginTop: '8px'}}>
                        <div style={{width: '50%'}}>
                            <Input
                                value=""
                                id="table-docs-search"
                                label="Search"
                                hideLabel={true}
                                placeholder="Search"
                                onChange={() => {}}
                                onBlur={() => {}}
                                iconSlotRight={<SearchIcon size="16" />}
                                connectRight={
                                    <Select
                                        defaultValue="Draft campaigns"
                                        label="Campaign type"
                                        hideLabel={true}
                                        id="table-docs-search-select"
                                    >
                                        <option>All campaigns</option>
                                        <option>Draft campaigns</option>
                                        <option>Sent campaigns</option>
                                        <option>Deleted campaigns</option>
                                    </Select>
                                }
                            />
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
                                    <Th width="16px">
                                        <span className="cmds-docs-visuallyhidden">Select</span>
                                    </Th>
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
                                {tableData.slice(0, 4).map((item, i) => (
                                    <Tr
                                        key={`example-loading-${i}`}
                                        onSelect={() => onSelectChange(item.id)}
                                        isSelectable={true}
                                        isSelectableVisible={selectedTableRows.length >= 1 ? true : undefined}
                                        isSelected={selectedTableRows.includes(item.id) ? true : false}
                                        isActionsHidden={selectedTableRows.length > 0}
                                        id={item.id}
                                        actions={tableActionsData}
                                        href={item.href}
                                        label={item.campaignName}>
                                        <Td verticalAlign="middle">
                                            <SkeletonLoaderItem width="80%" />
                                        </Td>
                                        <Td
                                            verticalAlign="middle"
                                            textAlign="right">
                                            <div style={{display: 'flex', justifyContent: 'flex-end'}}>
                                                <SkeletonLoaderItem width="80%" />
                                            </div>
                                        </Td>
                                        <Td
                                            verticalAlign="middle"
                                            textAlign="right">
                                            <div style={{display: 'flex', justifyContent: 'flex-end'}}>
                                                <SkeletonLoaderItem width="80%" />
                                            </div>
                                        </Td>
                                        <Td
                                            verticalAlign="middle"
                                            textAlign="right">
                                            <div style={{display: 'flex', justifyContent: 'flex-end'}}>
                                                <SkeletonLoaderItem width="80%" />
                                            </div>
                                        </Td>
                                        <Td
                                            verticalAlign="middle"
                                            textAlign="right"
                                            className="c-campaigns-table-sent">
                                            <div style={{display: 'flex', justifyContent: 'flex-end'}}>
                                                <SkeletonLoaderItem width="80%" />
                                            </div>
                                        </Td>
                                    </Tr>
                                ))}
                            </tbody>
                        </Table>
                    </div>
                </div>
            </Spacing>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography cmds-docs-styled-links">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Behaviour</h2>}
                        id="states"
                    />
                    <HeadingWithLink
                        component={<h3>Select and deselect</h3>}
                        id="select-deselect"
                    />
                    <p>When <strong>1 checkbox is selected</strong>, all checkboxes become visible and the row is selected.</p>
                    <p>When a row is selected, the actions menu in the row is no longer visible. The action bar appears, and the copy indicates the number of items selected with the action <strong>Select all</strong>. This action will select only what is visible in the current rendered view (including during a search result or when filters are applied).</p>
                </div>
            </div>
            <Spacing top="0" bottom="0">
                <div className="cmds-docs-table-patterns" style={{
                    border: '1px solid var(--cmds-docs-color-border)',
                    minWidth: '860px',
                    padding: '32px 32px 32px 56px',
                    pointerEvents: 'none',
                    position: 'relative',
                }}>
                    <div style={{marginBottom: '36px'}}>
                        <ActionBar
                            descriptionSlot={
                                <React.Fragment>
                                    <div>1 campaign selected</div>
                                    <div>
                                        <Button
                                            appearance="link"
                                            onClick={() => {
                                                console.log('Clicked the action');
                                            }}>
                                            Select all
                                        </Button>
                                    </div>
                                </React.Fragment>
                            }
                            actionSlot={[
                                <ActionBarButton
                                    icon={<CopyIcon size="base" />}
                                    text="Copy"
                                    onClick={() => {
                                        console.log('Copy button clicked');
                                    }}
                                />,
                                <ActionBarButton
                                    icon={<DeleteIcon size="base" />}
                                    text="Delete"
                                    onClick={() => {
                                        console.log('Delete button clicked');
                                    }}
                                />
                            ]}
                        />
                    </div>
                    <Table id="table-docs-action-bar" density="x-compact">
                        <thead>
                            <tr>
                                <Th width="16px">
                                    <span className="cmds-docs-visuallyhidden">Select</span>
                                </Th>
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
                            {tableData.slice(3, 6).map((item, i) => (
                                <Tr
                                    key={`example-select-${i}`}
                                    onSelect={() => onSelectChange(item.id)}
                                    isSelectable={true}
                                    isSelectableVisible={true}
                                    isActionsHidden={true}
                                    isSelected={i === 1 ? true : false}
                                    id={item.id}
                                    actions={tableActionsData}
                                    href={item.href}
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
            </Spacing>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography cmds-docs-styled-links">
                    <p>When <strong>more than 1 checkbox is selected</strong>, the action in the action bar is <strong>Deselect all</strong>. The action bar copy updates depending on how many rows are selected.</p>
                </div>
            </div>
            <Spacing top="0" bottom="8">
                <div className="cmds-docs-table-patterns" style={{
                    border: '1px solid var(--cmds-docs-color-border)',
                    padding: '32px 32px 32px 56px',
                    pointerEvents: 'none',
                    position: 'relative',
                }}>
                    <div style={{marginBottom: '36px'}}>
                        <ActionBar
                            descriptionSlot={
                                <React.Fragment>
                                    <div>2 campaigns selected</div>
                                    <div>
                                        <Button
                                            appearance="link"
                                            onClick={() => {
                                                console.log('Clicked the action');
                                            }}>
                                            Deselect all
                                        </Button>
                                    </div>
                                </React.Fragment>
                            }
                            actionSlot={[
                                <ActionBarButton
                                    icon={<CopyIcon size="base" />}
                                    text="Copy"
                                    onClick={() => {
                                        console.log('Copy button clicked');
                                    }}
                                />,
                                <ActionBarButton
                                    icon={<DeleteIcon size="base" />}
                                    text="Delete"
                                    onClick={() => {
                                        console.log('Delete button clicked');
                                    }}
                                />
                            ]}
                        />
                    </div>
                    <Table id="table-docs-action-bar" density="x-compact">
                        <thead>
                            <tr>
                                <Th width="16px">
                                    <span className="cmds-docs-visuallyhidden">Select</span>
                                </Th>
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
                            {tableData.slice(3, 6).map((item, i) => (
                                <Tr
                                    key={`example-deselect-${i}`}
                                    onSelect={() => onSelectChange(item.id)}
                                    isSelectable={true}
                                    isSelectableVisible={true}
                                    isActionsHidden={true}
                                    isSelected={i >= 1 ? true : false}
                                    id={item.id}
                                    actions={tableActionsData}
                                    href={item.href}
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
            </Spacing>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography cmds-docs-styled-links">
                    <HeadingWithLink
                        component={<h3>Multiple row select</h3>}
                        id="row-selection"
                    />
                    <Spacing bottom="32">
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
                    <Spacing bottom="16">
                        <p>Dates in tables are relative. Dates follow <Link to="/writing/dates-and-times#date-formats">Date formats</Link> unless there is a good reason not to. For example, exact dates and times hold extreme importance in scheduling a campaign.</p>
                    </Spacing>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Actions</h2>}
                        id="actions"
                    />
                    <HeadingWithLink
                        component={<h3>Action confirmation</h3>}
                        id="action-confirmation"
                    />
                    <p>When the user has taken a destructive action, an <Link to="/ui-patterns/dialogs#alert-dialog">alert dialog</Link> is displayed, asking the user to confirm their action.</p>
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
                    <p>When a process is occurring in the background, we communicate updates with <Link to="/components/toast/">Toast</Link> and snackbar messaging.</p>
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
            <Spacing top="32" bottom="0">
                <div className="cmds-docs-table-patterns" style={{
                    border: '1px solid var(--cmds-docs-color-border)',
                    minWidth: '860px',
                    padding: '32px 32px 32px 56px',
                    pointerEvents: 'none',
                    position: 'relative',
                }}>
                    <div style={{
                        right: '86px',
                        position: 'absolute',
                        top: '-40px',
                    }}>
                        <TooltipPopover
                            type="infotip"
                            id="table-docs-action-bar-bulk-actions-popover"
                            width="16rem"
                            arrowPosition="bottom-center"
                            textAlign="center"
                        >
                            Compare action disabled when only 1 campaign is selected
                        </TooltipPopover>
                    </div>
                    <div style={{marginBottom: '36px'}}>
                        <ActionBar
                            descriptionSlot={
                                <React.Fragment>
                                    <div>1 campaign selected</div>
                                    <div>
                                        <Button
                                            appearance="link"
                                            onClick={() => {
                                                console.log('Clicked the action');
                                            }}>
                                            Select all
                                        </Button>
                                    </div>
                                </React.Fragment>
                            }
                            actionSlot={[
                                <ActionBarButton
                                    icon={<CopyIcon size="base" />}
                                    text="Copy"
                                    onClick={() => {
                                        console.log('Copy button clicked');
                                    }}
                                />,
                                <ActionBarButton
                                    icon={<DeleteIcon size="base" />}
                                    text="Delete"
                                    onClick={() => {
                                        console.log('Delete button clicked');
                                    }}
                                />,
                                <ActionBarButton
                                    icon={CompareIcon}
                                    text="Compare"
                                    onClick={() => {
                                        console.log('Compare button clicked');
                                    }}
                                    disabled={true}
                                />,
                                <ActionBarButton
                                    icon={<TagIcon size="base" />}
                                    text="Tag"
                                    onClick={() => {
                                        console.log('Tag button clicked');
                                    }}
                                />
                            ]}
                        />
                    </div>
                    <Table id="table-docs-action-bar" density="x-compact">
                        <thead>
                            <tr>
                                <Th width="16px">
                                    <span className="cmds-docs-visuallyhidden">Select</span>
                                </Th>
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
                            {tableData.slice(3, 6).map((item, i) => (
                                <Tr
                                    key={`example-bulk-actions-${i}`}
                                    onSelect={() => onSelectChange(item.id)}
                                    isSelectable={true}
                                    isSelectableVisible={true}
                                    isActionsHidden={true}
                                    isSelected={i === 1 ? true : false}
                                    id={item.id}
                                    actions={tableActionsData}
                                    href={item.href}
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
            </Spacing>
        </div>
    );
};

export {Tables};
