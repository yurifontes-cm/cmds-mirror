import React, {useEffect, useState, useContext} from 'react';
import {HamburgerIcon} from '../Icons';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {CollapsedMenuList} from './CollapsedMenuList';
import {ActiveLayerContext} from '../../ActiveLayerContext';
import './CollapsedMenu.scss';

interface CollapsedMenuProps {
    links: any[];
}
const CollapsedMenu = ({links}: CollapsedMenuProps) => {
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
                    <CollapsedMenuList links={links} onClose={() => setMenuActive(false)} />
                </ReactClickOutside>
            ) : null}
        </div>
    );
};

export {CollapsedMenu};
