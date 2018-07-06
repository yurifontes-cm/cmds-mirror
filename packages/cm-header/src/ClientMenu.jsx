import React, {Component} from 'react';
import {Icon} from '@cmds/icon';
import classNames from 'classnames';

const ClientMenuItem = ({name, id, isActive}) => {
    return (
        <li className="c-drop-down-menu__list-item"
            role="presentation">
            <a
                className={classNames({
                    'c-drop-down-menu__link': true,
                    'is-active': isActive,
                })}
                href={`/?ID=${id}`}
                tabIndex="0"
            >
                {name}
            </a>
        </li>
    );
};

const CLIENT_FILTER_THRESHOLD = 10;

class ClientMenu extends Component {

    constructor() {
        super();
        this.state = {
            searchFilter: null,
        };
    }

    handleChange = e => {
        const {target} = e;
        const {value} = target;

        this.setState(() => ({searchFilter: value}));

    }

    render() {
        const {clients, clientId} = this.props;

        const {searchFilter} = this.state;
        const clientAmount = clients.length;
        const clientFilterEnabled = clientAmount > CLIENT_FILTER_THRESHOLD;

        const filteredClients = searchFilter === null ? clients : clients.filter(({name}) => name.includes(searchFilter));

        return (
            <div
                className="c-drop-down-menu c-drop-down-menu--agency-admin c-drop-down-menu-container__target is-visible"
                id="menu-button-target-1"
            >
                {clientFilterEnabled && (
                    <div className="c-drop-down-menu__filter">
                        <div className="c-search-input c-search-input--icon-right">
                            <label className="c-search-input__label h-hide-visually"
                                htmlFor="client-switcher-filter">
                                Filter the client list; use the up and down arrow keys to navigate
                            </label>
                            <input
                                aria-autocomplete="list"
                                autoComplete="off"
                                className="c-search-input__input  u-normalize-search-inputs  js-menu-button-filter-input"
                                id="client-switcher-filter"
                                onChange={this.handleChange}
                                placeholder="Search for a client"
                                tabIndex="-1"
                                type="search"
                                value={searchFilter || ''}
                            />
                            <strong aria-live="polite"
                                className="h-hide-visually js-menu-button-filter-counter"
                                role="status">
                                {clientAmount} results are available.
                            </strong>
                            <span className="c-search-input__icon" />
                        </div>
                    </div>
                )}
                <ul className="c-drop-down-menu__list  js-menu-button-filter-results">
                    {filteredClients.map(({id, name}) => (<ClientMenuItem id={id}
                        isActive={clientId === id}
                        key={id}
                        name={name} />))}
                </ul>
                <span className="c-drop-down-menu__arrow">
                    <Icon className="c-drop-down-menu__arrow-svg"
                        viewBox="0 0 12 6">
                        <polygon points="6 0 12 6 0 6" />
                    </Icon>
                    <span className="c-drop-down-menu__arrow-svg-overlap" />
                </span>
            </div>
        );
    }
}

export {ClientMenu};
