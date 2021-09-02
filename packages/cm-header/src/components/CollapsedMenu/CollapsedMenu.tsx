import React, {useState} from 'react';
import {HamburgerIcon} from '../HamburgerIcon';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {CollapsedMenuList} from './CollapsedMenuList';
import './CollapsedMenu.scss';

interface CollapsedMenuProps {
    links: any[];
}
const CollapsedMenu = ({links}: CollapsedMenuProps) => {
    const [isMenuActive, setMenuActive] = useState(false);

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
                    <CollapsedMenuList links={links} onClose={() => setMenuActive(false)} />
                </ReactClickOutside>
            ) : null}
        </div>
    );
};

export {CollapsedMenu};
