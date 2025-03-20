import React from 'react';

import {FilterButton} from '@cmds/button';
import {InlineDialog} from '@cmds/inline-dialog';
import {SearchInput} from '@cmds/input';
import {Select} from '@cmds/select';
import {Checkbox} from '@cmds/checkbox';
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
            <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small" style={{position: 'relative'}}>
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
                <FilterButton
                    isFilterActive={true}
                    id="filter-tag-button"
                    iconSlot={<TagIcon size="20" />}
                >
                    2022
                </FilterButton>
                <div style={{position: 'absolute', left: '474px', top: '216px'}}>
                    <InlineDialog
                        autofocus={false}
                        isDialogControlledOpen={true}
                        id="tag-filter-inline-dialog"
                        contentSlot={
                            <div style={{padding: '24px'}}>
                                <div style={{paddingBottom: '8px'}}>
                                    Campaigns tagged as
                                </div>
                                <div style={{paddingBottom: '8px'}}>
                                    <Checkbox
                                        id="2022"
                                        name="filter-tags-options"
                                        onChange={() => {}}
                                        label="2022"
                                        checked={true}
                                    />
                                </div>
                                <div style={{paddingBottom: '8px'}}>
                                    <Checkbox
                                        id="bread-talks"
                                        name="filter-tags-options"
                                        onChange={() => {}}
                                        label="Bread Talks"
                                    />
                                </div>
                                <Checkbox
                                    id="devcamp"
                                    name="filter-tags-options"
                                    onChange={() => {}}
                                    label="Devcamp"
                                />
                            </div>
                        }
                    />
                </div>
            </div>
        </div>
    );
};

export {InlineDialogExample};