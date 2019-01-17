import React, {Component} from 'react';
import {DropDownMenu} from './DropDownMenu';
import classNames from 'classnames';
import {CLIENT_FILTER_THRESHOLD} from '../CmHeader.constants';
import {Client} from '../CmHeader.types';

interface Props {
    clients: Client[],
    clientId: string
}

interface State {
    searchFilter: string | null,
}

class AgencyClientMenu extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            searchFilter: null,
        };
    }

    handleChange = (e: any) => {
        const {target} = e;
        const {value} = target;

        this.setState(() => ({searchFilter: value}));
    };

    render() {
        const {clients, clientId} = this.props;

        const {searchFilter} = this.state;
        const clientAmount = clients.length;
        const clientFilterEnabled = clientAmount > CLIENT_FILTER_THRESHOLD;

        const filteredClients = searchFilter === null ? clients : clients.filter(({name}) => name.includes(searchFilter));

        return (
            <DropDownMenu className="c-drop-down-menu--agency-admin c-drop-down-menu-container__target"
                id="menu-button-target-1">
                <div>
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
                                    className="c-search-input__input u-normalize-search-inputs js-menu-button-filter-input qa-search-filter"
                                    id="client-switcher-filter"
                                    onChange={this.handleChange}
                                    placeholder="Search for a client"
                                    tabIndex={-1}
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
                    <ul className="c-drop-down-menu__list c-drop-down-menu__list--filter js-menu-button-filter-results qa-filter-results">
                        {filteredClients.map(({id, name}) => (
                            <li className="c-drop-down-menu__list-item"
                                key={`clientmenu-${id}`}
                                role="presentation">
                                <a
                                    className={classNames({
                                        'c-drop-down-menu__link': true,
                                        'is-active': clientId === id,
                                    })}
                                    href={`/?ID=${id}`}
                                    tabIndex={0}
                                >
                                    {name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </DropDownMenu>
        );
    }
}

export {AgencyClientMenu};
