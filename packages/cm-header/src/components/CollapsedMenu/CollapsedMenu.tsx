import React, {useState, useRef, useLayoutEffect} from 'react';
import {Button} from '@cmds/button';
import {CloseIcon} from '@cmds/icon';
import {HamburgerIcon} from '../HamburgerIcon';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import classNames from 'classnames';
import './CollapsedMenu.scss';

interface CollapsedMenuProps {
    links: any[];
}
const CollapsedMenu = ({links}: CollapsedMenuProps) => {
    const [isMenuActive, setMenuActive] = useState(false);
    const collapsedMenu = useRef<HTMLLinkElement>(null);

    useLayoutEffect(() => {
        function handleClassList() {
            if (collapsedMenu.current !== null) {
                setTimeout(() => {
                    collapsedMenu.current.classList.add('is-menu-active');
                }, 100);
            }
        }

        if (isMenuActive) {
            handleClassList();
        }
    }, [isMenuActive]);

    return (
        <div className="cmds-collapsed-menu">
            <button
                id="cmds-collapsed-menu-trigger"
                style={{color: '#fff'}}
                type="button"
                onClick={() => {
                    setMenuActive(!isMenuActive);
                }}>
                <HamburgerIcon />
            </button>
            {isMenuActive ? (
                <ReactClickOutside
                    callback={() => {
                        setMenuActive(false);
                    }}
                    id="collapsed-navigation-panel"
                    excludeIds={['cmds-collapsed-menu-trigger']}>
                    <div ref={collapsedMenu} className="cmds-collapsed-menu__content">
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
                                        title={name}>
                                        <span>{name}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <div className="cmds-collapsed-menu__close-button">
                            <Button id="close-nav" isIconOnly={true} onClick={() => setMenuActive(false)}>
                                <CloseIcon size="base" />
                            </Button>
                        </div>
                    </div>
                </ReactClickOutside>
            ) : null}
        </div>
    );
};

export {CollapsedMenu};
