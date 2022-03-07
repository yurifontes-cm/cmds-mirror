import React, {useState, useEffect, useRef, useContext} from 'react';
import {GlobalHotKeys, HotKeys} from 'react-hotkeys';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {DropDownMenu} from '../DropDownMenu/DropDownMenu';
import {DropDownMenuItem} from '../DropDownMenu/DropDownMenuItem';
import {usePrevious} from '@cm-utils/use-previous';
import {ActiveLayerContext} from '../../ActiveLayerContext';
import {ActivePageContext} from '../../ActivePageContext';
import {AgencySecondaryLink} from '../../CmHeader.paths';
import {CogIcon} from './CogIcon';
import './SettingsMenu.scss';

import {
    focusFirstLetterElement,
    focusNextElementInList,
    focusPreviousElementInList,
    focusFirstElement,
} from '../../CmHeaderUtils';

interface SettingsMenuProps {
    links: AgencySecondaryLink[];
}
const SettingsMenu = ({links}: SettingsMenuProps) => {
    const {activePage} = useContext(ActivePageContext);
    const {setHeaderLayer} = useContext(ActiveLayerContext);

    const menuPanel = useRef(null);
    const trigger = useRef(null);

    const [isActive, setActive] = useState(false);

    const prevActive = usePrevious(isActive);

    useEffect(() => {
        setHeaderLayer(isActive);
        // if it's going to false, set focus to the trigger
        if (isActive === false && prevActive === true) {
            const target = trigger!.current!;

            (target as HTMLElement).focus();
        }
    }, [isActive]);

    const toggleActive = (event: any) => {
        setActive(!isActive);
    };

    const seekItem = (event: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current!;
        const {key} = event;

        focusFirstLetterElement(menu, key);
    };

    const downMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current!;

        focusNextElementInList(menu);
    };

    /**
     * Necessary to stop the menu losing focus if space is pressed while the menu is focused
     */
    const preventScroll = (event?: KeyboardEvent) => {
        event!.preventDefault();
    };

    const enterMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();

        setActive(true);

        const menu = menuPanel.current!;

        focusFirstElement(menu!);
    };

    const upMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current;

        focusPreviousElementInList(menu!);
    };

    const closeMenu = () => {
        setActive(false);
    }

    return (
        <div className="cmds-settings-menu">
            <HotKeys
                keyMap={{CLOSE: ['Tab', 'Shift+Tab'],
                OPEN: ['ArrowDown', 'Enter', 'Space']}}
                handlers={{OPEN: enterMenu, CLOSE: closeMenu}}>
                    <button
                        className="cmds-settings-menu__trigger"
                        id="cm-header-settings-menu-trigger"
                        type="button"
                        ref={trigger}
                        onClick={toggleActive}>
                        <CogIcon /> Settings
                    </button>
            </HotKeys>
            {isActive
        ? <ReactClickOutside
                id="member-navigation"
                excludeIds={['cm-header-settings-menu-trigger']}
                callback={toggleActive}>
        <HotKeys
            handlers={
                {
                    CLOSE: toggleActive,
                    UP: upMenu,
                    DOWN: downMenu,
                    SEEK: seekItem,
                    SPACE: preventScroll,
                } as {[key: string]: (event?: KeyboardEvent) => void}
            }
            keyMap={{
                CLOSE: ['esc', 'Escape', 'Tab', 'Shift+Tab'],
                SPACE: ['Space'],
                DOWN: ['ArrowDown'],
                UP: ['ArrowUp'],
                SEEK: [
                    'a',
                    'b',
                    'c',
                    'd',
                    'e',
                    'f',
                    'g',
                    'h',
                    'i',
                    'j',
                    'k',
                    'l',
                    'm',
                    'n',
                    'o',
                    'p',
                    'q',
                    'r',
                    's',
                    't',
                    'u',
                    'v',
                    'w',
                    'x',
                    'y',
                    'z',
                ],
            }}>
            <div ref={menuPanel}>
                <div style={{position: 'relative'}}>
                    <DropDownMenu
                        id="menu-button-target-3"
                        offsetTop={0}
                        position="right">
                        <ul>
                            {links.map((settingsLink, settingsLinkIndex) => {
                                return (
                                    <DropDownMenuItem
                                        id={`settings-menu-${settingsLink.id}`}
                                        key={`settings-menu-${settingsLinkIndex}`}
                                        keyName={`settings-menu-${settingsLinkIndex}`}
                                        activeItem={activePage}
                                        link={settingsLink.link}
                                        hasDivider={settingsLink.divider && settingsLinkIndex !== links.length - 1}
                                        name={settingsLink.name}
                                        qaHook={`qa-drop-down-menu-list-link-${settingsLink.qaHook}`}
                                    />
                                )
                            })}
                        </ul>
                    </DropDownMenu>
                </div>
            </div>
        </HotKeys>
    </ReactClickOutside> : null}
    </div>
    )
}

export {SettingsMenu};