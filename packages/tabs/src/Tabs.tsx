import React, {useState, useRef} from 'react';
import classNames from 'classnames';
import './Tabs.scss';

/**
 * Takes a domNode and returns an array of focusable elements. Excludes disabled, and anything with a negative tabIndex
 * @param domNode HTML Element
 */
const getFocusableElements = (domNode: HTMLElement) => {
    return Array.from(domNode.querySelectorAll('input, select, textarea, a:not(.is-disabled), button:not([disabled]):not([tabindex="-1"]), [tabindex]:not([disabled]):not([tabindex="-1"]'));
};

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
    const tablistRef = useRef(null);

    const onTabSelect = (index: number, tabId: string) => () => {
        if (onSelect) {
            onSelect(index, tabId);
        }

        setTabState({currentIndex: index});
    };

    const {currentIndex} = tabState;

    const currentTab = activeTab === undefined ? currentIndex : activeTab;

    const focusPrevTab = (domNode: HTMLElement) => {
        const focusableElements = getFocusableElements(domNode);
        const {activeElement} = document;
        const [firstFocusableElement] = focusableElements;

        const currentIndex = focusableElements.findIndex((el) => el === activeElement);

        if (currentIndex === -1) {
            return;
        }

        if (currentIndex === 0) {
            const [nextFocusableElement] = focusableElements.slice(-1);

            (nextFocusableElement as HTMLElement).focus();
            return;
        }

        const nextFocusableElement = focusableElements[currentIndex - 1];

        (nextFocusableElement as HTMLElement).focus();
    }

    const focusNextTab = (domNode: HTMLElement) => {
        const focusableElements = getFocusableElements(domNode);
        const {activeElement} = document;
        const [firstFocusableElement] = focusableElements;

        const currentIndex = focusableElements.findIndex((el) => el === activeElement);

        if (currentIndex === focusableElements.length - 1) {
            (firstFocusableElement as HTMLElement).focus();
            return;
        }

        const nextFocusableElement = focusableElements[currentIndex + 1];

        (nextFocusableElement as HTMLElement).focus();
    }

    const focusNextElement = (domNode: HTMLElement) => {
        const getFocusableElementsExcludingTab = (domNode: HTMLElement) => {
            return Array.from(domNode.querySelectorAll('input, select, textarea, a:not(.is-disabled), button:not([disabled]):not([tabindex="-1"]):not([role="tab"])'));
        };

        const focusableElements = getFocusableElementsExcludingTab(domNode);
        const {activeElement} = document;
        const [firstFocusableElement] = focusableElements;
        console.log('hi',focusableElements)

        const currentIndex = focusableElements.findIndex((el) => el === activeElement);

        if (currentIndex === focusableElements.length - 1) {
            (firstFocusableElement as HTMLElement).focus();
            return;
        }

        const nextFocusableElement = focusableElements[currentIndex + 1];

        (nextFocusableElement as HTMLElement).focus();
    }

    const handleKeys = (event: React.KeyboardEvent) => {
        const tablist = tablistRef.current;
        const body = document.querySelector('body');

        if (tablist) {
            if (event.key === 'ArrowLeft') {
                focusPrevTab(tablist);
            }
            if (event.key === 'ArrowRight') {
                focusNextTab(tablist);
            }
            if (event.key === 'Tab') {
                if (body) {
                    console.log('ioatjhigjliaj')
                    focusNextElement(body);
                }
            }
        }
    }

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
            <div aria-label={label} className="cmds-tabs__tab-list" role="tablist" ref={tablistRef}>
                {React.Children.toArray(children).map((tab, index: number) => {
                    const {props} = tab as React.ReactElement;
                    const {id: tabId, supplementaryText, title} = props;
                    const isCurrentTab = index === currentTab || tabId === currentTab;
                    const ariaSelected = isCurrentTab ? 'true' : 'false';

                    return (
                        <button
                            key={`item-${tabId}`}
                            className={classNames({
                                'cmds-tabs__tab': true,
                                'is-active': isCurrentTab,
                            })}
                            id={`button-${tabId}`}
                            tabIndex={0}
                            onClick={onTabSelect(index, tabId)}
                            role="tab"
                            aria-controls={`tab-${tabId}`}
                            aria-selected={ariaSelected}
                            onKeyDown={handleKeys}
                        >
                            <span className="cmds-tabs__tab-inner">
                                <span
                                    id={`tab-name-${tabId}`}
                                    className={classNames({
                                        'cmds-tabs__title': true,
                                        [`qa-tab-${tabId}`]: true,
                                    })}
                                    title={title}
                                >
                                    {title}
                                </span>
                                {supplementaryText && (
                                    <span className="cmds-tabs__supplementary">{supplementaryText}</span>
                                )}
                            </span>
                        </button>
                    );
                })}
            </div>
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
