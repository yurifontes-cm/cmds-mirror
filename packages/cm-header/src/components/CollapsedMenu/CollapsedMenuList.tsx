import React, {useRef, useLayoutEffect, useContext} from 'react';
import FocusLock from 'react-focus-lock';
import classNames from 'classnames';
import {CloseIcon} from '@cmds/icon';
import {ActivePageContext} from '../../ActivePageContext';

import './CollapsedMenuList.scss';

interface CollapsedMenuProps {
    links: any[];
    secondaryLinks?: any[];
    title?: string;
    onClose: () => void;
    bannerSlot?: React.ReactNode;
}
const CollapsedMenuList = ({links, onClose, bannerSlot, secondaryLinks, title}: CollapsedMenuProps) => {
    const {activePage} = useContext(ActivePageContext);
    const collapsedMenu = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        function handleStyles() {
            setTimeout(() => {
                if (collapsedMenu.current !== null) {
                    collapsedMenu.current.classList.add('cmds-collapsed-menu-list--is-active');
                }

                const body = document.querySelector('body');

                if (body) {
                    body.classList.add('cmds-small-screen-overflow-hidden');
                }
            }, 100);
        }

        function handleBodyScrollAuto() {
            const body = document.querySelector('body');

            if (body) {
                body.classList.remove('cmds-small-screen-overflow-hidden');
            }
        }

        handleStyles();

        return () => {
            handleBodyScrollAuto();
        };
    }, []);

    return (
        <FocusLock>
            <div ref={collapsedMenu} className="cmds-collapsed-menu-list">
                <div>
                    {title ? <h1 className="cmds-collapsed-menu-list__title">{title}</h1> : null}
                    <ul className="cmds-collapsed-menu-list__primary-links">
                        {links.map(({name, link, id, qaOverride}: any) => (
                            <li
                                key={`collapsed-site-navigation-primary-${id}`}
                                className="cmds-collapsed-menu-list__item">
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
                    {secondaryLinks !== undefined ? (
                        <ul className="cmds-collapsed-menu-list__secondary-links">
                            {secondaryLinks.map(({name, link, id, qaOverride}: any) => (
                                <li
                                    key={`collapsed-site-navigation-secondary-${id}`}
                                    className="cmds-collapsed-menu-list__item">
                                    <a
                                        className={classNames({
                                            'cmds-collapsed-menu-list__item-link': true,
                                            [`qa-collapsed-nav-secondary-link-${qaOverride ?? name}`]: true,
                                            'is-active': id === activePage,
                                        })}
                                        href={link}
                                        title={name}>
                                        <span>{name}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    ) : null}
                </div>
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
