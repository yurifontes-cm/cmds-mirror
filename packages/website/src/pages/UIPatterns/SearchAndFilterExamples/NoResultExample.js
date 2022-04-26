import React from 'react';
import {Table, Th, Tr, Td} from '@cmds/table';
import {tableActionsData, tableData} from './../TableData';

import {FilterButton} from '@cmds/button';
import {SearchInput} from '@cmds/input';
import {Select} from '@cmds/select';
import {TagIcon, ListIcon, ThumbnailIcon} from '@cmds/icon';

const NoResultExample = () => {
    return (
        <div style={{
            border: '1px solid var(--cmds-docs-color-border)',
            padding: '32px',
            pointerEvents: 'none',
            position: 'relative',
        }}>
            <div className="cmds-g-layout-pinned" style={{marginBottom: '16px', marginTop: '8px'}}>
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
                    <FilterButton
                        isFilterActive={true}
                        id="filter-tag-button"
                        iconSlot={
                            <TagIcon size="20" />
                        }
                    >
                        Tags (2)
                    </FilterButton>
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
                <p style={{fontWeight: 700, marginBottom: '16px'}}>Sorry, no campaigns match these filters</p>
                <p style={{fontSize: '14px'}}>Try different criteria</p>
            </div>
        </div>
    );
};

export {NoResultExample};