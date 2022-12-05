import React from 'react';
import classNames from 'classnames';
import {Select as SolarSelect} from '@solar/react-select';
import './TabFilters.scss';

export interface TabFilterItem {
    label: string;
    supplementaryText?: string;
    id: string;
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
     * Conents of the Tabs. TabFilters expects this to be something dynamic. Like a table with differing data.
     */
    children: React.ReactNode;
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

const TabFilters = ({id, children, tabs, onSelect, activeTabId, qaOverride}: TabFiltersProps) => {
    return (
        <div
            className={classNames({
                'cmds-tab-filters': true,
                [`qa-tab-filters-${id}`]: !qaOverride,
                [`qa-${qaOverride}`]: qaOverride,
                'cmds-tab-filters--many': tabs.length > 4,
            })}>
            <div className="cmds-tab-filters__tabs">
                <ul className="cmds-tab-filters__button-list">
                    {tabs.map(({id: tabId, label, supplementaryText}, index) => {
                        return (
                            <li key={tabId}>
                                <input
                                    className="cmds-tab-filters__input cmds-g-visuallyhidden"
                                    id={`input-${tabId}`}
                                    name={`cmds-tab-filters-${id}`}
                                    type="radio"
                                    onClick={() => {
                                        onSelect(tabId);
                                    }}
                                />
                                <label
                                    className={classNames({
                                        'cmds-tab-filters__button': true,
                                        'is-active': activeTabId === tabId,
                                        [`qa-tab-filters-${id}-${tabId}`]: true,
                                        [`qa-tab-filters-button`]: true,
                                    })}
                                    htmlFor={`input-${tabId}`}>
                                    <span className="cmds-tab-filters__title">{label}</span>{' '}
                                    {supplementaryText && (
                                        <span className="cmds-tab-filters__supplementary-text">
                                            {supplementaryText}
                                        </span>
                                    )}
                                </label>
                            </li>
                        );
                    })}
                </ul>
                <SolarSelect
                    className="cmds-tab-filters__select"
                    value={activeTabId}
                    onChange={(event) => {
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
            <div className="cmds-tab-filters__content" aria-live="polite">
                {children}
            </div>
        </div>
    );
};

export {TabFilters};
