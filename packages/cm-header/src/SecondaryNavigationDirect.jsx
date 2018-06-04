import React from 'react';
import {ClickOutside} from '@cmds/click-outside';
import {ToggleActive} from '@cmds/toggle-active';
import {KeyControls} from '@cmds/key-controls';
import {ArrowDownIcon} from '@cmds/icon';
import {Avatar} from './Avatar';
import {SecondaryMenu} from './SecondaryMenu';
import classNames from 'classnames';

const I18N = {
    ASSISTANCE_TEXT: 'Open the sub menu with the enter key and close it with the escape key; use the up and down arrow keys to navigate.',
    HELP: 'Help',
    UPGRADE: 'Upgrade',
};

const LINKS = {
    BILLING_PLAN: '/account/billing/plan?s=',
    HELP: '/help-doc/campus-home',
};

const SecondaryNavigationDirect = ({accountType, email, name, billingPlanSelected, billingPlanId}) => {
    return (
        <nav aria-label="Sub navigation"
            className="l-grid__item"
            role="navigation"
        >
            <ul className="c-nav-main c-nav-main--sub">
                {!billingPlanSelected && (
                    <li>
                        <a className="c-pill c-pill--primary c-pill--hover"
                            href={`${LINKS.BILLING_PLAN}${billingPlanId}`}
                        >
                            {I18N.UPGRADE}
                        </a>
                    </li>
                )}
                <li>
                    <a
                        className="c-nav-main__link c-nav-main__link--double-right-spacing
                                            qa-drop-down-menu-list-link-help"
                        href={LINKS.HELP}
                        rel="noopener"
                        target="_blank"
                    >
                        {I18N.HELP}
                    </a>
                </li>
                <li>
                    <div className="c-drop-down-menu-container js-menu-button">
                        <ToggleActive>
                            {({activeKey, toggleActive}) => {
                                return (
                                    <div>
                                        <button
                                            aria-haspopup="true"
                                            className={classNames({
                                                'c-drop-down-menu-container__trigger': true,
                                                'c-user-name-avatar': true,
                                                'is-visible': !activeKey.default,
                                            })}
                                            id="menu-button"
                                            onClick={toggleActive()}
                                        >
                                            <Avatar email={email}
                                                name={name}
                                            />
                                            <span className="h-hide-visually">{I18N.ASSISTANCE_TEXT}</span>
                                            <ArrowDownIcon className="c-user-name-avatar__arrow"
                                                size="8"
                                            />
                                        </button>
                                        {Boolean(!activeKey.default) && (
                                            <ClickOutside callback={toggleActive()}
                                                excludeIds={['menu-button']}
                                            >
                                                <KeyControls
                                                    keyMap={{
                                                        esc: toggleActive(),
                                                        escape: toggleActive(),
                                                    }}
                                                >
                                                    <SecondaryMenu accountType={accountType} />
                                                </KeyControls>
                                            </ClickOutside>
                                        )}
                                    </div>
                                );
                            }}
                        </ToggleActive>
                    </div>
                </li>
            </ul>
        </nav>
    );
};

export {SecondaryNavigationDirect};
