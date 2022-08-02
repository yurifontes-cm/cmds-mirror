import React, {useState, useEffect} from 'react';
import classNames from 'classnames';
import './Tabs.scss';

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
    }, [activeTabId])

    return (
        <div
            className={classNames({
            'cmds-tabfilters': true,
            [`qa-tabfilters-${id}`]: !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        })}>
             <ul className="cmds-tabfilters__button-list">
                {tabs.map(({id: tabId, label, supplementaryText}, index) => {
                    return (
                        <li key={tabId}>
                            <button
                                className={classNames({
                                    'cmds-tabfilters__button': true,
                                    // either there isn't one set, so its the first, or you've explicitly called this id
                                    'is-active': index === 0 && currentlySelectedTab === '' || currentlySelectedTab === tabId,
                                    [`qa-cmds-tabfilters-${id}-${tabId}`]: true,
                                    [`qa-cmds-tabfilters-button`]: true,
                                })}
                                type="button"
                                onClick={() => {
                                setSelectedTab(tabId);
                                // emit
                                onSelect(tabId);
                            }}>
                                <span>{label}</span> {supplementaryText && <span>{supplementaryText}</span>}
                            </button>
                        </li>
                    )
                })}
             </ul>
             <div className="cmds-tabfilters__content" aria-live="polite">
                {children}
             </div>

        </div>
    )
}

export {TabFilters};