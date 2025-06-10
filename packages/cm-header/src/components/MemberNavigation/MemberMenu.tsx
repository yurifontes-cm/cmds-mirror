import React, {useContext} from 'react';
import {DropDownMenu} from '../DropDownMenu/DropDownMenu';
import {MemberNavigationLink} from '../../CmHeader.paths';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';
import {ActivePageContext} from '../../ActivePageContext';
import {DropDownMenuItem} from '../DropDownMenu/DropDownMenuItem';
import {EmittedEvents} from '../../CmHeader.types';
import './MemberMenu.scss';

interface MemberMenuProps {
    links: MemberNavigationLink[];
    onClickMenu: () => void;
    onEventEmitted: (eventName: EmittedEvents) => void;
}

const MemberMenu = ({links, onClickMenu, onEventEmitted}: MemberMenuProps) => {
    const {activePage} = useContext(ActivePageContext);
    const {accountType} = useContext(HeaderUserDataContext);

    return (
        <div className="cmds-member-menu">
            <DropDownMenu
                id="menu-button-target-2"
                offsetTop={accountType !== 'Direct' ? -14 : undefined}
                position="right">
                <ul>
                    {links.map(({id, link, divider, name, qaHook, onClick}, index) => {
                        return (
                            <DropDownMenuItem
                                onClick={onClick}
                                onClickMenu={onClickMenu}
                                id={id}
                                key={`member-menu-${index}`}
                                keyName={`member-menu-${index}`}
                                activeItem={activePage}
                                link={link}
                                hasDivider={divider}
                                name={name}
                                qaHook={`qa-drop-down-menu-list-link-${qaHook ? qaHook : name}`}
                        />
                        )
                    }

                    )}
                </ul>
            </DropDownMenu>
        </div>
    );
};

export {MemberMenu};
