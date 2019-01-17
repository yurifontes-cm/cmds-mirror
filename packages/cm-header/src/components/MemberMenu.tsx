import React, {PureComponent} from 'react';
import {DropDownMenu} from './DropDownMenu';
import classNames from 'classnames';
import {memberNavigationLinks} from '../CmHeader.paths';
import {ActivePage, AccountType} from '../CmHeader.types';

interface Props {
    active: ActivePage;
    accountType: AccountType;
}

class MemberMenu extends PureComponent<Props> {
    render() {
        const {accountType, active} = this.props;

        return (
            <DropDownMenu id="menu-button-target-2" position="right">
                <ul>
                    {memberNavigationLinks
                        .filter(({accountType: itemAccountType}) => {
                            return !itemAccountType || itemAccountType === accountType;
                        })
                        .map(({id, link, divider, name, qaHook}, index) => (
                            <li
                                className={classNames({
                                    'c-drop-down-menu__divider': divider,
                                    'c-drop-down-menu__list-item': true
                                })}
                                key={`member-menu-${index}`}
                            >
                                <a
                                    className={classNames({
                                        'c-drop-down-menu__link': true,
                                        'is-active': id === active,
                                        [`qa-drop-down-menu-list-link-${qaHook ? qaHook : name}`]: true
                                    })}
                                    href={link}
                                    tabIndex={0}
                                >
                                    {name}
                                </a>
                            </li>
                        ))}
                </ul>
            </DropDownMenu>
        );
    }
}

export {MemberMenu};
