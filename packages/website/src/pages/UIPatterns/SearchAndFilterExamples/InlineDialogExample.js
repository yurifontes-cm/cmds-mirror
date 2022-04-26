import React from 'react';
import {tableActionsData, tableData} from './../TableData';

import {FilterButton} from '@cmds/button';
import {InlineDialog} from '@cmds/inline-dialog';
import {SearchInput} from '@cmds/input';
import {Select} from '@cmds/select';
import {Choice} from '@cmds/choice';
import {TagIcon} from '@cmds/icon';

import {TooltipPopover} from '@cmds/tooltip';

const InlineDialogExample = () => {
    return (
        <div style={{
            border: '1px solid var(--cmds-docs-color-border)',
            padding: '32px',
            pointerEvents: 'none',
            position: 'relative',
            height: '300px',
        }}>
            <div style={{
                left: '460px',
                position: 'absolute',
                top: '-43px',
                zIndex: '1',
            }}>
                <TooltipPopover
                    type="infotip"
                    id="search-docs-filter-button-popover"
                    width="170px"
                    arrowPosition="bottom-center"
                    textAlign="center"
                >
                    Filter button text updates in real time
                </TooltipPopover>
            </div>
            <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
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
                <InlineDialog
                    autofocus={false}
                    isDialogControlledOpen={true}
                    id="tag-filter-inline-dialog"
                    buttonSlot={
                        <FilterButton
                            isFilterActive={true}
                            id="filter-tag-button"
                            iconSlot={<TagIcon size="20" />}
                        >
                            2022
                        </FilterButton>
                    }
                    offset={{top: '50px', bottom: 'auto'}}
                    contentSlot={
                        <div style={{padding: '24px'}}>
                            <div style={{paddingBottom: '8px'}}>
                                Campaigns tagged as
                            </div>
                            <div style={{paddingBottom: '8px'}}>
                                <Choice
                                    id="2022"
                                    name="filter-tags-options"
                                    onChange={() => {}}
                                    type="checkbox"
                                    label="2022"
                                    checked={true}
                                />
                            </div>
                            <div style={{paddingBottom: '8px'}}>
                                <Choice
                                    id="bread-talks"
                                    name="filter-tags-options"
                                    onChange={() => {}}
                                    type="checkbox"
                                    label="Bread Talks"
                                />
                            </div>
                            <Choice
                                id="devcamp"
                                name="filter-tags-options"
                                onChange={() => {}}
                                type="checkbox"
                                label="Devcamp"
                            />
                        </div>
                    }
                />
            </div>
        </div>
    );
};

export {InlineDialogExample};