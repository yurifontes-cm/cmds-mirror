import React, {PureComponent} from 'react';
import {DropDownMenu} from './DropDownMenu';
import classNames from 'classnames';
import {memberNavigationLinks} from '../CmHeader.paths';
import {ActivePage, AccountType, Permissions} from '../CmHeader.types';

interface MemberMenuProps {
    active: ActivePage;
    accountType: AccountType;
    permissions: Permissions;
}

const MemberMenu = ({accountType, active, permissions}: MemberMenuProps) => (
    <div style={{position: 'relative'}}>
        <DropDownMenu id="menu-button-target-2" offsetTop={accountType !== 'Direct' ? -14 : undefined} position="right">
            <ul>
                {memberNavigationLinks
                    .filter(({accountType: itemAccountType, permissions: linkPermissions, exclusions}) => {
                        const isSameLinkType = !itemAccountType || itemAccountType === accountType;

                        const hasAccess =
                            permissions.admin ||
                            linkPermissions.every((permission) => {
                                return permissions[permission] as boolean;
                            });

                        const isExcluded = exclusions.some((exclusion) => {
                            return permissions[exclusion] as boolean;
                        });

                        return isSameLinkType && hasAccess && !isExcluded;
                    })
                    .map(({id, link, divider, name, qaHook}, index) => (
                        <li
                            className={classNames({
                                'cmds-header__drop-down-menu-divider': divider,
                                'cmds-header__drop-down-menu-item': true,
                            })}
                            key={`member-menu-${index}`}>
                            <a
                                className={classNames({
                                    'cmds-header__drop-down-menu-link': true,
                                    'is-active': id === active,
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

export {MemberMenu};
