import React, {useState, useEffect} from 'react';
import classNames from 'classnames';
import './TabFilters.scss';

export interface TabFilterItem {
    label: string;
    supplementaryText?: string;
    id: string;
}

interface TabFiltersProps {
    activeTabId?: string;
    id: string;
    children: React.ReactNode;
    onSelect: (tabId: string) => void;
    tabs: TabFilterItem[];
    qaOverride?: string;
}

const TabFilters = ({id, children, tabs, onSelect, activeTabId, qaOverride}: TabFiltersProps) => {

    const [currentlySelectedTab, setSelectedTab] = useState('');

    useEffect(() => {
        if (activeTabId) {
            setSelectedTab(activeTabId);
        }
    }, [activeTabId]);

    return (
        <div
            className={classNames({
            'cmds-tab-filters': true,
            [`qa-tab-filters-${id}`]: !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        })}>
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
                                    // either there isn't one set, so its the first, or you've explicitly called this id
                                    'is-active': index === 0 && currentlySelectedTab === '' || currentlySelectedTab === tabId,
                                    [`qa-tab-filters-${id}-${tabId}`]: true,
                                    [`qa-tab-filters-button`]: true,
                                })} htmlFor={`input-${tabId}`}>
                                <span className="cmds-tab-filters__title">{label}</span> {supplementaryText && <span className="cmds-tab-filters__supplementary-text">{supplementaryText}</span>}
                            </label>
                        </li>
                    )
                })}
             </ul>
             <div className="cmds-tab-filters__content" aria-live="polite">
                {children}
             </div>

        </div>
    )
}

export {TabFilters};