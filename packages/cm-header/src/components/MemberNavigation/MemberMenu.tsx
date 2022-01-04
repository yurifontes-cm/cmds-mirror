import React, {useContext} from 'react';
import {DropDownMenu} from '../DropDownMenu/DropDownMenu';
import classNames from 'classnames';
import {MemberNavigationLink, memberNavigationLinks} from '../../CmHeader.paths';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';
import {ActivePageContext} from '../../ActivePageContext';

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
                        <li
                            className={classNames({
                                'cmds-header__drop-down-menu-divider': divider,
                                'cmds-header__drop-down-menu-item': true,
                            })}
                            key={`member-menu-${index}`}>
                            <a
                                className={classNames({
                                    'cmds-header__drop-down-menu-link': true,
                                    'is-active': id === activePage,
                                    [`qa-drop-down-menu-list-link-${qaHook ? qaHook : name}`]: true,
                                })}
                                href={link}
                                tabIndex={0}>
                                {name}
                            </a>
                        </li>
                    ))}
                </ul>
            </DropDownMenu>
        </div>
    );
};

export {MemberMenu};
