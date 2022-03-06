import React, {useState, useEffect, useRef, useContext} from 'react';
import {GlobalHotKeys, HotKeys} from 'react-hotkeys';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {DropDownMenu} from '../DropDownMenu/DropDownMenu';
import {DropDownMenuItem} from '../DropDownMenu/DropDownMenuItem';
import {usePrevious} from '@cm-utils/use-previous';
import {ActiveLayerContext} from '../../ActiveLayerContext';

import {
    focusFirstLetterElement,
    focusNextElementInList,
    focusPreviousElementInList,
    focusFirstElement,
} from '../../CmHeaderUtils';

interface SettingsMenuProps {
    permissions: {
        [key: string]: any;
    }
}
const SettingsMenu = ({permissions}: SettingsMenuProps) => {

    const {setHeaderLayer} = useContext(ActiveLayerContext);

    // todo close on tab/ shift tab from button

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

    return (
        <div>
            <HotKeys
                keyMap={{CLOSE: ['Tab', 'Shift+Tab'], OPEN: ['ArrowDown', 'Enter', 'Space']}} handlers={{OPEN: enterMenu, CLOSE: () => {
 setActive(false);
}}}>
                <button id="cm-header-settings-menu-trigger" style={{color: 'white', width: '20px', height: '20px'}} type="button" ref={trigger} onClick={toggleActive}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-settings"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/></svg></button>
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
                        offsetTop={16}
                        position="right">
                        <ul>
                            <DropDownMenuItem
                                id={`settings-menu-client-details`}
                                key={`settings-menu-0`}
                                keyName={`settings-menu-0`}
                                activeItem={''}
                                link={`/client-details`}
                                hasDivider={false}
                                name={`Client deatils`}
                                qaHook={`qa-drop-down-menu-list-link-client-details`}
                            />
                            <DropDownMenuItem
                                id={`settings-menu-users`}
                                key={`settings-menu-1`}
                                keyName={`settings-menu-1`}
                                activeItem={''}
                                link={`/users`}
                                hasDivider={false}
                                name={`Users`}
                                qaHook={`qa-drop-down-menu-list-link-users`}
                            />
                            <DropDownMenuItem
                                id={`settings-menu-email-setup`}
                                key={`settings-menu-2`}
                                keyName={`settings-menu-2`}
                                activeItem={''}
                                link={`/email-setup`}
                                hasDivider={false}
                                name={`Email setup`}
                                qaHook={`qa-drop-down-menu-list-link-email-setup`}
                            />
                            <DropDownMenuItem
                                id={`settings-menu-analytics-api`}
                                key={`settings-menu-2`}
                                keyName={`settings-menu-2`}
                                activeItem={''}
                                link={`/analytics-api`}
                                hasDivider={false}
                                name={`Analytics & API`}
                                qaHook={`qa-drop-down-menu-list-link-analytics-api`}
                            />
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