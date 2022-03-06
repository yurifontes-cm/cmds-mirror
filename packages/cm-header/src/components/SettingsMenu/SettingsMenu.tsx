import React, {useState, useEffect, useRef, useContext} from 'react';
import {GlobalHotKeys, HotKeys} from 'react-hotkeys';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {DropDownMenu} from '../DropDownMenu/DropDownMenu';
import {DropDownMenuItem} from '../DropDownMenu/DropDownMenuItem';
import {usePrevious} from '@cm-utils/use-previous';
import {ActiveLayerContext} from '../../ActiveLayerContext';
import {CogIcon} from './CogIcon';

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
                <button id="cm-header-settings-menu-trigger" style={{display: 'flex', alignItems: 'center', gap: '8px', color: 'white', height: '20px', textShadow: '0 0 2px rgb(0 0 0 / 90%)'}} type="button" ref={trigger} onClick={toggleActive}><CogIcon /> Settings</button>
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
                                key={`settings-menu-3`}
                                keyName={`settings-menu-3`}
                                activeItem={''}
                                link={`/analytics-api`}
                                hasDivider={true}
                                name={`Analytics & API`}
                                qaHook={`qa-drop-down-menu-list-link-analytics-api`}
                            />
                            <DropDownMenuItem
                                id={`settings-menu-templates`}
                                key={`settings-menu-4`}
                                keyName={`settings-menu-4`}
                                activeItem={''}
                                link={`/templates`}
                                name={`Templates`}
                                qaHook={`qa-drop-down-menu-list-link-my-templates`}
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