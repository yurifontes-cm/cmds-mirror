import React, {useContext} from 'react';
import {DropDownMenu} from '../DropDownMenu/DropDownMenu';
import classNames from 'classnames';
import {MemberNavigationLink, memberNavigationLinks} from '../../CmHeader.paths';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';
import {ActivePageContext} from '../../ActivePageContext';
import {DropDownMenuItem} from '../DropDownMenu/DropDownMenuItem';

const MemberMenu = ({links}: {links: MemberNavigationLink[]}) => {
    const {activePage} = useContext(ActivePageContext);
    const {accountType} = useContext(HeaderUserDataContext);

    return (
        <div style={{position: 'relative'}}>
            <DropDownMenu
                id="menu-button-target-2"
                offsetTop={accountType !== 'Direct' ? -14 : undefined}
                position="right">
                <ul>
                    {links.map(({id, link, divider, name, qaHook}, index) => (
                        <DropDownMenuItem
                            id={id}
                            key={`member-menu-${index}`}
                            keyName={`member-menu-${index}`}
                            activeItem={activePage}
                            link={link}
                            hasDivider={divider}
                            name={name}
                            qaHook={`qa-drop-down-menu-list-link-${qaHook ? qaHook : name}`}
                        />
                    ))}
                </ul>
            </DropDownMenu>
        </div>
    );
};

export {MemberMenu};
