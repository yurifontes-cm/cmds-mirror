import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {ReactToggleActive} from '@cm-utils/react-toggle-active';
import {ReactKeyControls} from '@cm-utils/react-key-controls';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {Avatar} from './Avatar';

import {MemberMenu} from './MemberMenu';
import {I18N, ACCOUNT_TYPES} from '../CmHeader.constants';
import {Pill} from './Pill';
import {GENERAL_LINKS} from '../CMHeader.links';

const MEMBER_MENU_ID = {
    [ACCOUNT_TYPES.direct]: 'menu-button',
    [ACCOUNT_TYPES.agency]: 'agency-account-menu',
};

class MemberNavigation extends PureComponent {
    render() {
        const {active, accountType, billingPlanSelected, billingPlanSource, email, name} = this.props;

        return (
            <ul className="c-nav-main c-nav-main--sub">
                {!billingPlanSelected &&
                    ACCOUNT_TYPES.direct === accountType && (
                    <li>
                        <Pill link={`${GENERAL_LINKS.BILLING_PLAN}${billingPlanSource}`}
                            text={I18N.UPGRADE} />
                    </li>
                )}
                <li>
                    <a
                        className={classNames({
                            'c-nav-main__link': true,
                            'c-nav-main__link--double-right-spacing': true,
                            'qa-drop-down-menu-list-link-help': true,
                        })}
                        href={GENERAL_LINKS.HELP}
                        rel="noopener"
                        target="_blank"
                    >
                        {I18N.HELP}
                    </a>
                </li>
                <li>
                    <ReactToggleActive>
                        {({activeKey, toggleActive}) => {
                            return (
                                <div className="c-drop-down-menu-container js-menu-button"
                                    id={MEMBER_MENU_ID[accountType]}>
                                    <Avatar email={email}
                                        isActive={!activeKey.default}
                                        name={name}
                                        onClick={toggleActive()} />

                                    {!activeKey.default && (
                                        <ReactClickOutside callback={toggleActive()}
                                            excludeIds={[MEMBER_MENU_ID[accountType]]}>
                                            <ReactKeyControls
                                                keyMap={{
                                                    esc: toggleActive(),
                                                    escape: toggleActive(),
                                                }}
                                            >
                                                <div>
                                                    <MemberMenu accountType={accountType}
                                                        active={active} />
                                                </div>
                                            </ReactKeyControls>
                                        </ReactClickOutside>
                                    )}
                                </div>
                            );
                        }}
                    </ReactToggleActive>
                </li>
            </ul>
        );
    }
}

export {MemberNavigation};
