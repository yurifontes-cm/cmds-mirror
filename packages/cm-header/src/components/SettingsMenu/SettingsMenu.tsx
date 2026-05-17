import React, {useState, useEffect, useRef, useContext} from 'react';
import {DropDownMenu} from '../DropDownMenu/DropDownMenu';
import {DropDownMenuItem} from '../DropDownMenu/DropDownMenuItem';
import {ActiveLayerContext} from '../../ActiveLayerContext';
import {ActivePageContext} from '../../ActivePageContext';
import {AgencySecondaryLink} from '../../CmHeader.paths';
import './SettingsMenu.scss';
import {MenuButton} from '../MenuButton';
import {SettingsMenuTrigger} from './SettingsMenuTrigger';

interface SettingsMenuProps {
    links: AgencySecondaryLink[];
}

const SettingsMenu = ({links}: SettingsMenuProps) => {
    const {activePage} = useContext(ActivePageContext);
    const {setHeaderLayer} = useContext(ActiveLayerContext);

    const isActive = ['templates', 'client-settings'].includes(activePage);

    return (
        <MenuButton
            className="qa-settings-menu cmds-settings-menu-button"
            id="settings-menu"
            onToggleMenu={(isOpen) => {
                setHeaderLayer(isOpen);
            }}
            triggerSlot={<SettingsMenuTrigger isActive={isActive} />}>
            <DropDownMenu
                id="dropdown-menu-settings"
                offsetTop={-3}
                offsetRight={-11}
                arrowOffsetRight={15}
                position="right">
                <ul>
                    {links.map((settingsLink, settingsLinkIndex) => {
                        return (
                            <DropDownMenuItem
                                id={settingsLink.id}
                                key={`settings-menu-${settingsLinkIndex}`}
                                keyName={`settings-menu-${settingsLinkIndex}`}
                                activeItem={activePage}
                                link={settingsLink.link}
                                hasDivider={settingsLink.divider && settingsLinkIndex !== links.length - 1}
                                name={settingsLink.name}
                                qaHook={`qa-drop-down-menu-list-link-${settingsLink.qaHook}`}
                            />
                        );
                    })}
                </ul>
            </DropDownMenu>
        </MenuButton>
    );
};

export {SettingsMenu};
