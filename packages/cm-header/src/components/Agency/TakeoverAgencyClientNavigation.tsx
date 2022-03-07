import React, {useContext, useEffect, useRef, useState} from 'react';
import {OpenDropdownIcon} from '@cmds/icon';
import {SearchInput, Input} from '@cmds/input';
import {getFilteredClients} from '../../CmHeaderUtils';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';
import {CollapsedMenuList} from '../CollapsedMenu';
import {ActiveLayerContext} from '../../ActiveLayerContext';
import './TakeoverAgencyClientNavigation.scss';

const CLIENT_FILTER_THRESHOLD = 10;

const TakeoverAgencyClientNavigation = () => {
    const {clients = [], clientName, clientId, permissions} = useContext(HeaderUserDataContext);

    const {setHeaderLayer} = useContext(ActiveLayerContext);

    const [isActive, setIsActive] = useState(false);

    const [searchFilter, setSearchFilter] = useState('');

    const {admin} = permissions as any;

    useEffect(() => {
        setHeaderLayer(isActive);
    }, [isActive]);

    const handleFilter = (event: React.FormEvent<HTMLInputElement>) => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        setSearchFilter(value);
    };

    const navigateToClient = (event?: React.KeyboardEvent) => {
        if (event?.key !== 'Enter') {
            return;
        }

        event!.preventDefault();
        const filteredClients = getFilteredClients(clients!, searchFilter);

        if (filteredClients.length === 1) {
            const [filteredClient] = filteredClients;

            const {id} = filteredClient;

            window.location.assign(`/?ID=${id}`);
        }
    };

    const clientAmount = clients.length;
    const isOnlyClient = clientAmount === 1 || clientAmount === 0;

    const shouldShowClientSwitcher = admin || clientAmount > 1;
    const clientFilterEnabled = clientAmount > CLIENT_FILTER_THRESHOLD;

    const filteredClientLinks = getFilteredClients(clients, searchFilter).map(({name, id}) => {
        return {name, id, link: `/?ID=${id}`, qaHook: `qa-clients-clientmenu-${id}`, isActive: id === clientId};
    });

    return shouldShowClientSwitcher ? (
        <div className="cmds-takeover-agency-client-navigation">
            {isOnlyClient ? (
                <h1 className="cmds-takeover-agency-client-navigation__client-name cmds-g-truncate">{clientName}</h1>
            ) : (
                <React.Fragment>
                    <button
                        className="cmds-takeover-agency-client-navigation__trigger qa-takeover-agency-client-navigation-trigger"
                        onClick={() => setIsActive(!isActive)}>
                            <span className="cmds-g-truncate">{clientName}</span>
                            <OpenDropdownIcon size="small" isInlineBlock={true} />
                    </button>
                    {isActive ? (
                        <CollapsedMenuList
                            appearance="light"
                            title="Clients"
                            topSlot={
                                clientFilterEnabled ? (
                                    <SearchInput
                                        id="client-filter-search"
                                        label="Search for a client"
                                        hideLabel={true}
                                        onChange={handleFilter}
                                        value={searchFilter}
                                        onClear={() => setSearchFilter('')}
                                        onKeyPress={navigateToClient}
                                    />
                                ) : null
                            }
                            links={filteredClientLinks}
                            onClose={() => {
                                setIsActive(false);
                                setSearchFilter('');
                            }}
                        />
                    ) : null}
                </React.Fragment>
            )}
        </div>
    ) : null;
};

export {TakeoverAgencyClientNavigation};
