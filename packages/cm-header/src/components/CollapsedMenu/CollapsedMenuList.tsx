import React, {useRef, useLayoutEffect, useContext} from 'react';
import FocusLock from 'react-focus-lock';
import classNames from 'classnames';
import {CloseIcon} from '@cmds/icon';
import {ActivePageContext} from '../../ActivePageContext';

import './CollapsedMenuList.scss';

interface CollapsedMenuProps {
    links: any[];
    onClose: () => void;
    bannerSlot?: React.ReactNode;
}
const CollapsedMenuList = ({links, onClose, bannerSlot}: CollapsedMenuProps) => {
    const {activePage} = useContext(ActivePageContext);
    const collapsedMenu = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        function handleClassList() {
            setTimeout(() => {
                if (collapsedMenu.current !== null) {
                    collapsedMenu.current.classList.add('cmds-collapsed-menu-list--is-active');
                }
            }, 100);
        }

        function handleBodyScrollHidden() {
            const body = document.querySelector('body');

            if (body) {
                body.style.overflow = 'hidden';
            }
        }

        function handleBodyScrollAuto(){
            const body = document.querySelector('body');

            if (body) {
                body.style.overflow = 'visible';
            }

        }

        handleClassList();
        handleBodyScrollHidden();

        return () => {
            handleBodyScrollAuto();
        }
    }, []);

    return (
        <FocusLock>
            <div ref={collapsedMenu} className="cmds-collapsed-menu-list">
                <ul>
                    {links.map(({name, link, id, qaOverride}: any) => (
                        <li key={`collapsed-site-navigation-${id}`} className="cmds-collapsed-menu-list__item">
                            <a
                                className={classNames({
                                    'cmds-collapsed-menu-list__item-link': true,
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
                <div className="cmds-collapsed-menu-list__banner-slot cmds-g-layout-horizontal-center">
                    {bannerSlot}
                </div>
                <button
                    autoFocus={true}
                    id="close-nav"
                    className="cmds-collapsed-menu-list__close-button"
                    onClick={onClose}>
                    <CloseIcon size="base" />
                </button>
            </div>
        </FocusLock>
    );
};

export {CollapsedMenuList};
