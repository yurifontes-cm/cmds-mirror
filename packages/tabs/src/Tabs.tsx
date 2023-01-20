import React, {useState} from 'react';
import classNames from 'classnames';
import './Tabs.scss';

interface TabsProps {
    /**
     * The index of the active Tab, if required.
     */
    activeTab?: number | string;
    /**
     * Contents of the Tabs. Must be the `Tab` component.
     */
    children: React.ReactNode | React.ReactNode[];
    /**
     * Descriptive label for the component.
     */
    label: string;
    /**
     * A function that is called when a Tab is selected.
     */
    onSelect?: (index: number, tabId?: string) => void;
    /**
     * Adds visual styling to the component.
     */
    appearance: 'dark' | 'lozenge' | 'lozenge-unbordered';
    /**
     * A unique identifier for the component. Required for a qa hook.
     */
    id: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

type TabsState = {
    currentIndex: number;
};

const Tabs = ({activeTab, children, label, onSelect, appearance, id, qaOverride}: TabsProps) => {
    const [tabState, setTabState] = useState({currentIndex: 0});

    const onTabSelect = (index: number, tabId: string) => () => {
        if (onSelect) {
            onSelect(index, tabId);
        }

        setTabState({currentIndex: index});
    };

    const {currentIndex} = tabState;

    const currentTab = activeTab === undefined ? currentIndex : activeTab;

    return (
        <div
            className={classNames(
                {
                    [`cmds-tabs--appearance-${appearance}`]: appearance,
                    'cmds-tabs--appearance-lozenge': appearance === 'lozenge' || appearance === 'lozenge-unbordered',
                    [`qa-tabs-${id}`]: id && !qaOverride,
                    [`qa-${qaOverride}`]: qaOverride,
                },
                'cmds-tabs'
            )}>
            <ul aria-label={label} className="cmds-tabs__tab-list" role="tablist">
                {React.Children.toArray(children).map((tab, index: number) => {
                    const {props} = tab as React.ReactElement;
                    const {id: tabId, supplementaryText, title} = props;
                    const isCurrentTab = index === currentTab || tabId === currentTab;
                    const ariaSelected = isCurrentTab ? 'true' : 'false';
                    const tabindex = isCurrentTab ? undefined : -1;

                    return (
                        <li
                            role="presentation"
                            key={`item-${tabId}`}
                            className={classNames({
                                'cmds-tabs__tab': true,
                                'is-active': isCurrentTab,
                            })}>
                            <input
                                className="cmds-tabs__input cmds-g-visuallyhidden"
                                id={`input-${tabId}`}
                                name={label}
                                tabIndex={tabindex}
                                type="radio"
                                onClick={onTabSelect(index, tabId)}
                                role="tab"
                                aria-controls={`tab-${tabId}`}
                                aria-selected={ariaSelected}
                                aria-label={title}
                            />
                            <label
                                className="cmds-tabs__label"
                                htmlFor={`input-${tabId}`}
                                role="presentation"
                            >
                                <div
                                    id={`tab-name-${tabId}`}
                                    className={classNames({
                                        'cmds-tabs__title': true,
                                        [`qa-tab-${tabId}`]: true,
                                    })}
                                    title={title}
                                >
                                    {title}
                                </div>
                                {supplementaryText && (
                                    <span className="cmds-tabs__supplementary">{supplementaryText}</span>
                                )}
                            </label>
                        </li>
                    );
                })}
            </ul>
            {React.Children.toArray(children).map((item, index) => {
                const {props} = item as React.ReactElement;
                const {id: tabId} = props;

                const isCurrentTab = index === currentTab || tabId === currentTab;

                return isCurrentTab ? (
                    <React.Fragment key={tabId}>{item}</React.Fragment>
                ) : null
            })}
        </div>
    );
}

export {Tabs};
