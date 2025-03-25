import React, {useContext} from 'react';
import {DropDownMenu} from '../DropDownMenu/DropDownMenu';
import {MemberNavigationLink} from '../../CmHeader.paths';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';
import {ActivePageContext} from '../../ActivePageContext';
import {DropDownMenuItem} from '../DropDownMenu/DropDownMenuItem';
import './MemberMenu.scss';

const MemberMenu = ({links, onClickMenu}: {links: MemberNavigationLink[], onClickMenu: () => void}) => {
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
