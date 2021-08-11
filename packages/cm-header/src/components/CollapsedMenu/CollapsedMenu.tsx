import React, {useState} from 'react';
import {HamburgerIcon} from '../HamburgerIcon';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import classNames from 'classnames';
import './CollapsedMenu.scss';

interface CollapsedMenuProps {
    links: any[];
}
const CollapsedMenu = ({links}: CollapsedMenuProps) => {

    const [isMenuActive, setMenuActive] = useState(false);

    // add hidden text

    return (
        <div className="cmds-collapsed-menu">

            <button
                id="cmds-collapsed-menu-trigger"
                style={{color: '#fff'}}
                type="button" onClick={() => {
                setMenuActive(!isMenuActive);
            }}><HamburgerIcon /></button>
            {isMenuActive ? (
            <ReactClickOutside
                callback={() => {
                    setMenuActive(false);
                }}
                id="collapsed-navigation-panel"
                excludeIds={['cmds-collapsed-menu-trigger']}
        >
            <div className="cmds-collapsed-menu__content">
                <ul>
                   {links.map(({name, link, id, qaOverride}: any) => (
                        <li key={`collapsed-site-navigation-${id}`}>
                            <a
                                className={classNames({
                                    'cmds-collapsed-menu__link': true,
                                    [`qa-collapsed-nav-main-link-${qaOverride ?? name}`]: true,
                                    'is-active': false,
                                })}
                                href={link}
                                title={name}
                            >
                                <span>{name}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div></ReactClickOutside>) : null}
        </div>
    );
}

export {CollapsedMenu};