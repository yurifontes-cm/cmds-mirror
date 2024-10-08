import React, {FormEvent, useRef} from 'react';
import classNames from 'classnames';
import {Select as SolarSelect} from '@solar/react-select';
import {TabFilterItem} from './TabFilterItemDataType';
import './TabFilters.scss';

import {
    focusPrevTab,
    focusNextTab,
} from './tabsUtils';

const focusableElements = (domNode: HTMLElement) => {
    return Array.from(domNode.querySelectorAll('input, select, textarea, a:not(.is-disabled), button:not([disabled]):not([tabindex="-1"]), [tabindex]:not([disabled]):not([tabindex="-1"]'));
}

interface TabFiltersProps {
    /**
     * The id of the currently activeTab.
     */
    activeTabId: string;
    /**
     * The id the TabFilters, used for qa-hooks and grouping the tabs.
     */
    id: string;
    /**
     * Handler for changing tabs.
     */
    onSelect: (tabId: string) => void;
    /**
     * List of tabs to display.
     */
    tabs: TabFilterItem[];
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

const TabFilters = ({id, tabs, onSelect, activeTabId, qaOverride}: TabFiltersProps) => {
    const tablistRef = useRef(null);

    const handleKeys = (event: React.KeyboardEvent) => {
        const tablist = tablistRef.current;
        const tabSelector = '.js-cmds-tab-filters-tab';

        if (tablist) {
            if (event.key === 'ArrowLeft') {
                focusPrevTab(tablist, tabSelector);
            }
            if (event.key === 'ArrowRight') {
                focusNextTab(tablist, tabSelector);
            }
        }
    }

    return (
        <div
            className={classNames({
                'cmds-tab-filters': true,
                [`qa-tab-filters-${id}`]: !qaOverride,
                [`qa-${qaOverride}`]: qaOverride,
                'cmds-tab-filters--many': tabs.length > 4,
            })}>
            <div className="cmds-tab-filters__tabs">
                <div className="cmds-tab-filters__tab-list" ref={tablistRef}>
                    {tabs.map(({id: tabId, label, supplementaryText}, index) => {
                        const isTabActive = activeTabId === tabId;
                        const tabindex = isTabActive ? undefined : -1;

                        return (
                            <button
                                key={tabId}
                                className={classNames({
                                    'cmds-tab-filters__tab': true,
                                    'is-active': isTabActive,
                                    [`qa-tab-filters-${id}-${tabId}`]: true,
                                    [`qa-tab-filters-button`]: true,
                                    'js-cmds-tab-filters-tab': true,
                                })}
                                id={`button-${tabId}`}
                                onClick={() => {
                                    onSelect(tabId);
                                }}
                                onKeyDown={handleKeys}
                                tabIndex={tabindex}
                            >
                                <span className="cmds-tab-filters__tab-inner">
                                    <span className="cmds-tab-filters__title">
                                        {label}
                                    </span>
                                    {supplementaryText && (
                                        <span className="cmds-tab-filters__supplementary-text">
                                            {supplementaryText}
                                        </span>
                                    )}
                                </span>
                            </button>
                        );
                    })}
                </div>
                <SolarSelect
                    className="cmds-tab-filters__select"
                    id="tab-filters-select"
                    value={activeTabId}
                    onChange={(event: FormEvent<HTMLSelectElement>) => {
                        onSelect(event.currentTarget.value);
                    }}>
                    {tabs.map(({id: tabId, label, supplementaryText}, index) => {
                        return (
                            <option value={tabId} key={tabId} id={`option-${tabId}`}>
                                {label}
                                {supplementaryText ? ` - ${supplementaryText}` : null}
                            </option>
                        );
                    })}
                </SolarSelect>
            </div>
        </div>
    );
};

export {TabFilters};
