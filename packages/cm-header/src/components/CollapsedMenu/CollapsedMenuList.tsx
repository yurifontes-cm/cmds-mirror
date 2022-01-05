import React, {useRef, useLayoutEffect, useContext} from 'react';
import FocusLock from 'react-focus-lock';
import classNames from 'classnames';
import {Button} from '@cmds/button';
import {CloseIcon} from '@cmds/icon';
import {ActivePageContext} from '../../ActivePageContext';
import './CollapsedMenu.scss';

interface CollapsedMenuProps {
    links: any[];
    onClose: () => void;
}
const CollapsedMenuList = ({links, onClose}: CollapsedMenuProps) => {
    const {activePage} = useContext(ActivePageContext);
    const collapsedMenu = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        function handleClassList() {
            setTimeout(() => {
                if (collapsedMenu.current !== null) {
                    collapsedMenu.current.classList.add('is-menu-active');
                }
            }, 100);
        }

        handleClassList();
    }, []);

    return (
        <div ref={collapsedMenu} className="cmds-collapsed-menu__content">
            <FocusLock>
                <ul>
                    {links.map(({name, link, id, qaOverride}: any) => (
                        <li
                            key={`collapsed-site-navigation-${id}`}
                            className="cmds-collapsed-menu__item"
                        >
                            <a
                                className={classNames({
                                    'cmds-collapsed-menu__item-link': true,
                                    [`qa-collapsed-nav-main-link-${qaOverride ?? name}`]: true,
                                    'is-active': id === activePage,
                                })}
                                href={link}
                                title={name}>
                                <span>{name}</span>
                            </a>
                        </li>
                    ))}
                </ul>
                <button
                    autoFocus={true}
                    id="close-nav"
                    className="cmds-collapsed-menu__close-button"
                    onClick={onClose}
                >
                    <CloseIcon size="base" />
                </button>
            </FocusLock>
        </div>
    );
};

export {CollapsedMenuList};
