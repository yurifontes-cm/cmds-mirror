import React from 'react';
import {SearchInput} from '@cmds/input';
import {Select} from '@cmds/select';
import {TooltipPopover} from '@cmds/tooltip';

const InputExample = () => {
    return (
        <div style={{
            border: '1px solid var(--cmds-docs-color-border)',
            padding: '32px',
            pointerEvents: 'none',
            position: 'relative',
        }}>
            <div className="cmds-g-layout-pinned" style={{marginBottom: '8px', marginTop: '8px'}}>
                <div style={{
                    left: '246px',
                    position: 'absolute',
                    top: '-31px',
                    zIndex: '1',
                }}>
                    <TooltipPopover
                        type="infotip"
                        id="search-docs-input-cross-popover"
                        width="170px"
                        arrowPosition="bottom-center"
                        textAlign="center"
                    >
                        Cross button will clear the input
                    </TooltipPopover>
                </div>
                <div style={{width: '522px'}}>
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
    );
};

export {InputExample};