import React, {Component} from 'react';
import {DropDownMenu} from './DropDownMenu';
import classNames from 'classnames';
import {CLIENT_FILTER_THRESHOLD} from '../CmHeader.constants';
import {Client} from '../CmHeader.types';
import {SearchFilter} from './SearchFilter';

interface Props {
    clients: Client[];
    clientId: string;
}

interface State {
    searchFilter?: string;
}

class AgencyClientMenu extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            searchFilter: undefined
        };
    }

    handleChange = (event: React.FormEvent<HTMLInputElement>) => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        this.setState(() => ({searchFilter: value}));
    };

    render() {
        const {clients, clientId} = this.props;

        const {searchFilter} = this.state;
        const clientAmount = clients.length;
        const clientFilterEnabled = clientAmount > CLIENT_FILTER_THRESHOLD;

        const filteredClients = searchFilter === undefined ? clients : clients.filter(({name}) => name.includes(searchFilter));

        return (
            <DropDownMenu className="c-drop-down-menu--agency-admin c-drop-down-menu-container__target" id="menu-button-target-1">
                <div>
                    {clientFilterEnabled && <SearchFilter onChange={this.handleChange} filterText={searchFilter} results={clientAmount} />}
                    <ul className="c-drop-down-menu__list c-drop-down-menu__list--filter js-menu-button-filter-results qa-filter-results">
                        {filteredClients.map(({id, name}) => (
                            <li className="c-drop-down-menu__list-item" key={`clientmenu-${id}`} role="presentation">
                                <a
                                    className={classNames({
                                        'c-drop-down-menu__link': true,
                                        'is-active': clientId === id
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
