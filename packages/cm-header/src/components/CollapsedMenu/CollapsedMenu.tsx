import React, {useEffect, useState, useContext} from 'react';
import {HamburgerIcon} from '../Icons';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {BaseLink, CollapsedMenuList} from './CollapsedMenuList';
import {ActiveLayerContext} from '../../ActiveLayerContext';
import './CollapsedMenu.scss';

interface CollapsedMenuProps {
    links: BaseLink[];
    secondaryLinks?: any[];
    title?: string;
}
const CollapsedMenu = ({links, secondaryLinks, title}: CollapsedMenuProps) => {
    const [isMenuActive, setMenuActive] = useState(false);
    const {setHeaderLayer} = useContext(ActiveLayerContext);

    useEffect(() => {
        setHeaderLayer(isMenuActive);
    }, [isMenuActive]);

    return (
        <div className="cmds-collapsed-menu">
            <button
                id="cmds-collapsed-menu__trigger"
                className="cmds-collapsed-menu__trigger"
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
                    <CollapsedMenuList
                        title={title}
                        links={links}
                        secondaryLinks={secondaryLinks}
                        onClose={() => setMenuActive(false)}
                    />
                </ReactClickOutside>
            ) : null}
        </div>
    );
};

export {CollapsedMenu};
