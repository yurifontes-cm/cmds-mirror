import React, {Component} from 'react';
import {DropDownMenu} from './DropDownMenu';
import classNames from 'classnames';
import {CLIENT_FILTER_THRESHOLD} from '../CmHeader.constants';
import {Client} from '../CmHeader.types';
import {SearchFilter} from './SearchFilter';

interface AgencyClientMenuProps {
    clients: Client[];
    clientId: string;
    id: string;
}

interface AgencyClientMenuState {
    searchFilter?: string;
}

class AgencyClientMenu extends Component<AgencyClientMenuProps, AgencyClientMenuState> {
    constructor(props: AgencyClientMenuProps) {
        super(props);
        this.state = {
            searchFilter: undefined,
        };
    }

    handleChange = (event: React.FormEvent<HTMLInputElement>) => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        this.setState(() => ({searchFilter: value}));
    };

    render() {
        const {clients, clientId, id: dropDownMenuId} = this.props;

        const {searchFilter} = this.state;
        const clientAmount = clients.length;
        const clientFilterEnabled = clientAmount > CLIENT_FILTER_THRESHOLD;

        const filteredClients =
            searchFilter === undefined ? clients : clients.filter(({name}) => name.includes(searchFilter));

        return (
            <DropDownMenu offsetLeft={16} offsetTop={-16} id="menu-button-target-1">
                <div>
                    {clientFilterEnabled && (
                        <SearchFilter onChange={this.handleChange} filterText={searchFilter} results={clientAmount} />
                    )}
                    <ul className="cmds-header__client-filter qa-filter-results">
                        {filteredClients.map(({id, name}) => (
                            <li key={`${dropDownMenuId}-clientmenu-${id}`} role="presentation">
                                <a
                                    className={classNames({
                                        'cmds-header__drop-down-menu-link': true,
                                        'is-active': clientId === id,
                                    })}
                                    href={`/?ID=${id}`}
                                    tabIndex={0}>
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
