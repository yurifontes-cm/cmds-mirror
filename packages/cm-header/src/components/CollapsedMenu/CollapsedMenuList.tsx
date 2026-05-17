import React, {useLayoutEffect, useContext, useState} from 'react';
import FocusLock from 'react-focus-lock';
import classNames from 'classnames';
import {CloseIcon} from '@cmds/icon';
import {Divider} from '@cmds/divider';
import {ActivePageContext} from '../../ActivePageContext';

import './CollapsedMenuList.scss';

export type BaseLink = {
    link: string;
    id: string;
    name: string;
    qaHook?: string;
    isActive?: boolean;
};

interface CollapsedMenuProps {
    links: BaseLink[];
    secondaryLinks?: any[];
    title?: string;
    onClose: () => void;
    bannerSlot?: React.ReactNode;
    topSlot?: React.ReactNode;
    // Only affects agency menus
    appearance?: 'light' | 'dark';
}

const CollapsedMenuList = ({
    links,
    onClose,
    bannerSlot,
    secondaryLinks,
    title,
    topSlot,
    appearance = 'dark',
}: CollapsedMenuProps) => {
    const {activePage} = useContext(ActivePageContext);
    const [isMenuActive, setMenuIsActive] = useState(false);

    useLayoutEffect(() => {
        function handleStyles() {
            setTimeout(() => {
                // Need to trigger the active in the timeout so the animation triggers
                // We are using state instead of adding to the div through .classList.add()
                // so it keeps active whilst link items change/on re-render
                setMenuIsActive(true);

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

    const hasSecondaryLinks = secondaryLinks !== undefined && secondaryLinks.length > 0;
    const shouldFancyAnimate = links.length + (secondaryLinks?.length ?? 0) < 11;

    return (
        <FocusLock>
            <div
                className={classNames({
                    'cmds-collapsed-menu-list': true,
                    'cmds-collapsed-menu-list--is-active': isMenuActive,
                    [`cmds-collapsed-menu-list--${appearance}`]: !!appearance,
                    'cmds-collapsed-menu-list--fancy-animate': shouldFancyAnimate,
                })}>
                <div>
                    {title ? <h1 className="cmds-collapsed-menu-list__title cmds-g-truncate">{title}</h1> : null}
                    {topSlot ? <div className="cmds-collapsed-menu-list__top-slot">{topSlot}</div> : null}
                    <ul className="cmds-collapsed-menu-list__links">
                        {links.map(({name, link, id, qaOverride, onClick, qaHook, isActive}: any) => (
                            <li
                                key={`collapsed-site-navigation-primary-${id}`}
                                className="cmds-collapsed-menu-list__item">
                                <a
                                    className={classNames({
                                        'cmds-collapsed-menu-list__item-link': true,
                                        [`qa-collapsed-nav-main-link-${qaOverride ?? qaHook}`]: true,
                                        [`qa-drop-down-menu-list-link-${qaHook}`]: true,
                                        'is-active': id === activePage || isActive,
                                    })}
                                    onClick={
                                        onClick
                                            ? (event) => {
                                                  event.preventDefault();
                                                  onClick();
                                                  onClose();
                                              }
                                            : undefined
                                    }
                                    href={link}
                                    title={name}>
                                    <span>{name}</span>
                                </a>
                            </li>
                        ))}
                        {hasSecondaryLinks ? (
                            <React.Fragment>
                                {secondaryLinks.map(
                                    ({name, link, id, qaOverride, icon}: any, secondaryIndex: number) => (
                                        <li
                                            key={`collapsed-site-navigation-secondary-${id}`}
                                            className={classNames({
                                                'cmds-collapsed-menu-list__item': true,
                                                [`cmds-collapsed-menu-list__item-first-item`]: secondaryIndex === 0,
                                            })}>
                                            <a
                                                className={classNames({
                                                    'cmds-collapsed-menu-list__item-link': true,
                                                    [`qa-collapsed-nav-secondary-link-${qaOverride ?? name}`]: true,
                                                    'cmds-collapsed-menu-list__item-with-icon': icon ? true : false,
                                                    'is-active': id === activePage,
                                                })}
                                                href={link}
                                                title={name}>
                                                {icon ? (
                                                    <span className="cmds-collapsed-menu-list__item-icon">{icon}</span>
                                                ) : null}
                                                <span>{name}</span>
                                            </a>
                                        </li>
                                    )
                                )}
                            </React.Fragment>
                        ) : null}
                    </ul>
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
