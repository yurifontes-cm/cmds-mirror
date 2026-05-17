import React, {Component} from 'react';
import {DropDownMenu} from '../DropDownMenu/DropDownMenu';
import {Client} from '../../CmHeader.types';
import {SearchFilter} from '../SearchFilter/SearchFilter';
import {getFilteredClients} from '../../CmHeaderUtils';
import {HotKeys} from 'react-hotkeys';
import {DropDownMenuItem} from '../DropDownMenu/DropDownMenuItem';

import './AgencyClientMenu.scss';

interface AgencyClientMenuProps {
    clients: Client[];
    clientId: string;
    id: string;
    innerRef?: any;
    searchFilter?: string;
    handleFilter: (event: React.FormEvent<HTMLInputElement>) => void;
}

interface AgencyClientMenuState {
    searchFilter?: string;
}

const CLIENT_FILTER_THRESHOLD = 10;

class AgencyClientMenuBase extends Component<AgencyClientMenuProps, AgencyClientMenuState> {
    navigateToClient = (event?: KeyboardEvent) => {
        event!.preventDefault();

        const {clients, searchFilter} = this.props;

        const filteredClients = getFilteredClients(clients, searchFilter);

        if (filteredClients.length === 1) {
            const [filteredClient] = filteredClients;

            const {id} = filteredClient;

            window.location.assign(`/?ID=${id}`);
        }
    };

    render() {
        const {clients, clientId, id: dropDownMenuId, innerRef, searchFilter, handleFilter} = this.props;

        const clientAmount = clients.length;
        const clientFilterEnabled = clientAmount > CLIENT_FILTER_THRESHOLD;

        const filteredClients = getFilteredClients(clients, searchFilter);

        const getParameterizedLink = (id: string) => {
            const params = new URLSearchParams();

            params.append('ID', id);
            params.append('switcher', 'true');

            if (searchFilter) {
                params.append('filtered', 'true');
            }

            return `/?${params.toString()}`;
        };

        return (
            <DropDownMenu offsetLeft={16} offsetTop={-16} id="menu-button-target-1">
                <div ref={innerRef}>
                    {clientFilterEnabled && (
                        <HotKeys keyMap={{NAVIGATE: ['Enter']}} handlers={{NAVIGATE: this.navigateToClient}}>
                            <SearchFilter
                                onChange={handleFilter}
                                filterText={searchFilter}
                                results={clientAmount}
                                autoFocus={true}
                            />
                        </HotKeys>
                    )}
                    <HotKeys
                        keyMap={{SPACE: ['Space']}}
                        handlers={{
                            SPACE: (event?: KeyboardEvent) => {
                                event!.preventDefault();
                            },
                        }}>
                        <ul className="cmds-header__client-filter qa-filter-results">
                            {filteredClients.map(({id, name}) => (
                                <DropDownMenuItem
                                    activeItem={clientId}
                                    id={id}
                                    name={name}
                                    key={`${dropDownMenuId}-clientmenu-${id}`}
                                    keyName={`${dropDownMenuId}-clientmenu-${id}`}
                                    role="presentation"
                                    link={getParameterizedLink(id)}
                                    qaHook={`qa-${dropDownMenuId}-clientmenu-${id}`}
                                />
                            ))}
                        </ul>
                    </HotKeys>
                </div>
            </DropDownMenu>
        );
    }
}

const AgencyClientMenu = React.forwardRef<HTMLDivElement, AgencyClientMenuProps>((props, ref) => (
    <AgencyClientMenuBase {...props} innerRef={ref} />
));

export {AgencyClientMenu};
