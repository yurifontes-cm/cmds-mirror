import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Tabs.scss';

interface Props {
    activeTab?: number | string;
    children: React.ReactNode | React.ReactNode[];
    label: string;
    onSelect?: (index: number, tabId?: string) => void;
    appearance: 'bright' | 'dark' | 'lozenge' | 'lozenge-unbordered';
    id: string;
    qaOverride?: string;
    version?: 'legacy' | 'current' | 'next';
}

type State = {
    currentIndex: number;
};

class Tabs extends PureComponent<Props, State> {
    static propTypes = {
        /**
         * The index of the active Tab, if required.
         */
        activeTab: PropTypes.number,
        /**
         * Adds visual styling to the component.
         */
        appearance: PropTypes.oneOf(['bright', 'dark', 'lozenge']),
        /**
         * Conents of the Tabs. Must be the `Tab` component.
         */
        children: PropTypes.node.isRequired,
        /**
         * A unique identifier for the component. Required for a qa hook.
         */
        id: PropTypes.string,
        /**
         * Descriptive label for the component.
         */
        label: PropTypes.string.isRequired,
        /**
         * A function that is called when a Tab is selected.
         */
        onSelect: PropTypes.func,
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
         */
        qaOverride: PropTypes.string,
        /**
         * Provides a way to manage visual breaking changes.
         */
        version: PropTypes.oneOf(['legacy', 'current', 'next']),
    };

    constructor(props: Props) {
        super(props);

        this.state = {
            currentIndex: 0,
        };
    }

    onTabSelect = (index: number, tabId: string) => () => {
        const {onSelect} = this.props;

        if (onSelect) {
            onSelect(index, tabId);
        }

        this.setState({currentIndex: index});
    };

    render() {
        const {activeTab, children, id, label, appearance = '', qaOverride, version = 'current'} = this.props;
        const {currentIndex} = this.state;

        const currentTab = activeTab === undefined ? currentIndex : activeTab;

        return (
            <div
                className={classNames(
                    {
                        [`cmds-tabs--version-${version}`]: true,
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
                                aria-controls={`tab-${tabId}`}
                                aria-selected={ariaSelected}
                                key={`item-${tabId}`}
                                className={classNames({
                                    'cmds-tabs__tab': true,
                                    'is-active': isCurrentTab,
                                })}
                                role="tab">
                               <input
                                   className="cmds-tabs__input cmds-g-visuallyhidden"
                                   id={`input-${tabId}`}
                                   name={label}
                                   tabIndex={tabindex}
                                   type="radio"
                                   onClick={this.onTabSelect(index, tabId)}
                                />
                                <label className="cmds-tabs__label" htmlFor={`input-${tabId}`}>
                                    <div
                                        id={`tab-name-${tabId}`} className={classNames({
                                            'cmds-tabs__title': true,
                                            [`qa-tab-${tabId}`]: true,
                                    })} title={title}>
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
}

export {Tabs};
