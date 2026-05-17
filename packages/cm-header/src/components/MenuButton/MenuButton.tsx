import React, {useState, useEffect, useRef} from 'react';
import classNames from 'classnames';
import {HotKeys} from 'react-hotkeys';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {usePrevious} from '@cm-utils/use-previous';
import './MenuButton.scss';

import {
    focusFirstLetterElement,
    focusNextElementInList,
    focusPreviousElementInList,
    focusFirstElement,
} from '../../CmHeaderUtils';

interface MenuButtonProps {
    className?: string;
    children: React.ReactNode;
    triggerSlot: React.ReactNode;
    onToggleMenu?: (isOpen: boolean) => void;
    id: string;
}

const MenuButton = ({children, id, triggerSlot, className, onToggleMenu = () => {}}: MenuButtonProps) => {
    const menuPanel = useRef(null);
    const trigger = useRef(null);

    const [isActive, setActive] = useState(false);

    const prevActive = usePrevious(isActive);

    useEffect(() => {
        onToggleMenu(isActive);

        // if it's going to false, set focus to the trigger
        if (isActive === false && prevActive === true) {
            const target = trigger!.current!;

            (target as HTMLButtonElement).focus();
        }
    }, [isActive]);

    const toggleMenu = () => {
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
    };

    return (
        <div
            className={classNames(
                {
                    'cmds-menu-button': true,
                    'qa-settings-menu-button': true,
                },
                className
            )}>
            <HotKeys
                keyMap={{CLOSE: ['Tab', 'Shift+Tab', 'Escape'], OPEN: ['ArrowDown', 'Enter', 'Space']}}
                handlers={{OPEN: enterMenu, CLOSE: closeMenu}}>
                {React.cloneElement(triggerSlot as React.ReactElement, {
                    id: `cm-header-menu-button-trigger-${id}`,
                    type: 'button',
                    onClick: toggleMenu,
                    ref: trigger,
                })}
            </HotKeys>
            {isActive ? (
                <ReactClickOutside
                    id="cmds-menu-button-clicker"
                    excludeSelectors={[`#cm-header-menu-button-trigger-${id}`]}
                    callback={toggleMenu}>
                    <HotKeys
                        handlers={
                            {
                                CLOSE: toggleMenu,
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
                            <div className="cmds-menu-button__popup qa-menu-button-popup">{children}</div>
                        </div>
                    </HotKeys>
                </ReactClickOutside>
            ) : null}
        </div>
    );
};

export {MenuButton};
