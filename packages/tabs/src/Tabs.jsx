import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Tabs.scss';

/**
 * Tabs are used to quickly navigate between views within the same context.
 */
class Tabs extends PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            currentIndex: 0,
        }
    }

    onTabSelect = index => () => {
        const {
            onSelect,
            resetState,
        } = this.props;

        if (onSelect) {
            onSelect(index);
        }

        if (resetState) {
            resetState();
        }

        this.setState({currentIndex: index})
    }

    static propTypes = {
        /**
         * Tabs are used to quickly navigate between views within the same context.
         */
        isActive: PropTypes.bool,
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Descriptive label for the component.
         */
        label: PropTypes.string.isRequired,
    };

    static defaultProps = {

    }

    render() {
        const {
            children,
            id,
            label
        } = this.props;
        const {currentIndex} = this.state;

        return (
            <div className="cmds-tabs">
                <ul
                    aria-label={label}
                    className="cmds-tabs__tab-list"
                    role="tablist"
                >
                    {React.Children.toArray(children).map((tab, index) => {
                        const {children: grandChildren, id, title, supplementaryText} = tab.props;
                        const [content] = grandChildren;
                        const ariaSelected = index === currentIndex ? 'true' : 'false';
                        const tabStyles = index === currentIndex ? 'cmds-tabs__tab is-active' : 'cmds-tabs__tab';
                        const tabindex = index === currentIndex ? '' : '-1';

                        return (
                            <li
                                aria-controls={`tab-${id}`}
                                aria-selected={ariaSelected}
                                className={tabStyles}
                                key={`item-${id}`}
                                onClick={this.onTabSelect(
                                    index,
                                    content
                                )}
                                role="tab"
                            >
                                <input
                                    className="cmds-tabs__input cmds-g-visuallyhidden"
                                    id={`input-${id}`}
                                    name={label}
                                    tabIndex={tabindex}
                                    type="radio"
                                />
                                <label
                                    className="cmds-tabs__label"
                                    htmlFor={`tab-${id}`}
                                >
                                    <div
                                        className="cmds-tabs__title"
                                        title={title}
                                    >
                                        {title}
                                    </div>
                                    {supplementaryText && <span className="cmds-tabs__supplementary">{supplementaryText}</span>}
                                </label>
                            </li>
                        );
                    })}
                </ul>
                {React.Children.toArray(children)[currentIndex]}
            </div>
        );
    };
};

export {Tabs};