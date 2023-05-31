import React, {useRef, useState, useEffect, useLayoutEffect} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {OverflowMenuItem, OverflowMenuItemProps} from './OverflowMenuItem';
import {OverflowIcon} from '@cmds/icon';
import {GlobalHotKeys, HotKeys} from 'react-hotkeys';
import {useStateWithCallback} from './useStateWithCallback';
import {generateOffsetStyles, getMenuCollisionStyles, SEEK_KEYS, getViewportData, getViewportDirection, getVerticalDirection, getHorizontalDirection} from './overflowUtils';
import classNames from 'classnames';

import {
    focusFirstElement,
    focusLastElement,
    focusNextElementInList,
    focusPreviousElementInList,
    focusFirstLetterElement,
} from './focusUtils';

import './OverflowMenu.scss';

export type Position =
    | 'bottom-center'
    | 'bottom-left'
    | 'bottom-right'
    | 'left-middle'
    | 'right-middle'
    | 'top-center'
    | 'top-left'
    | 'top-right';

export interface OverflowMenuProps {
    children: React.ReactElement<OverflowMenuItemProps>[] | React.ReactNode;
    id: string;
    isActive?: boolean;
    menuTitle?: string;
    offsetHorizontal?: number;
    offsetVertical?: number;
    onOpen?: () => void;
    onClose?: () => void;
    position: Position;
    qaOverride?: string;
    buttonSlot?: React.ReactElement<HTMLButtonElement>;
    isDisabled?: boolean;
    minWidth?: string;
    shouldFocusTriggerOnMenuItemSelect?: boolean;
}

const prependId = (str: string) => `overflow-menu-${str}`;

const OverflowMenuNew = ({
    buttonSlot,
    children,
    id,
    isActive,
    isDisabled,
    menuTitle,
    minWidth,
    offsetHorizontal,
    offsetVertical,
    onOpen = () => {},
    onClose = () => {},
    position = 'bottom-left',
    qaOverride,
    shouldFocusTriggerOnMenuItemSelect = true,
}: OverflowMenuProps) => {

    // refs
    const triggerRef = useRef(null);
    const popupRef = useRef(null);

    // states
    const [isPopupActive, setPopupActive] = useStateWithCallback(false);
    const [pickerVerticalDirection, setPickerVerticalDirection] = useState('bottom');
    const [pickerHorizontalDirection, setPickerHorizontalDirection] = useState('left');

    const [collisions, setCollisions] = useState({
        bottom: false,
        top: false,
    });

    // functions

    const setPopupInActive = () => {
        setPopupActive(false);
    }

    const activeProperty = isActive || isPopupActive;

    const closeWithFocus = () => {
        setPopupInActive();
        const triggerButton = triggerRef.current;

        if (triggerButton) {
            (triggerButton as HTMLButtonElement).focus();
        }
    }

    const openMenu = (): void => {
        onOpen();
        setPopupActive(true);
    }

    const toggleMenu = (): void => {

        if (activeProperty) {
            setPopupActive(false);
        } else {
            openMenu();
        }
    };

    const closeMenu = (shouldFocus: Boolean) => (): void => {
        onClose();
        if (!shouldFocus) {
            setPopupInActive();
            return;
        }

        closeWithFocus();
    };

    const openMenuFocusLast = (event: KeyboardEvent): void => {
        event!.preventDefault();

        setPopupActive(() => {
            return true;
        }, () => {
            const menu = popupRef.current;

            if (menu) {
                focusLastElement(menu);
            }
        });
    };

    const openMenuKeys = (event: KeyboardEvent): void => {
        event!.preventDefault();

        onOpen();

        setPopupActive(() => {
            return true;
        }, () => {
            const menu = popupRef.current;

            if (menu) {
                focusFirstElement(menu);
            }
        });
    };

    /**
     * Moves focus to the next menu item with a label that starts with the typed character if such an menu item exists.
     * Otherwise, focus does not move.
     */
    const seekItem = (event: KeyboardEvent) => {
        const {key} = event;

        const menu = popupRef.current;

        if (menu) {
            focusFirstLetterElement(menu, key);
        }
    };

    /**
     * Moves focus to the first menu item.
     */
    const toFirstItem = () => {
        const menu = popupRef.current;

        if (menu) {
            focusFirstElement(menu);
        }
    };

     /**
     * 	Moves focus to the last menu item.
     */
     const toLastItem = () => {
        const menu = popupRef.current;

        if (menu) {
            focusLastElement(menu);
        }
    };

    /**
     * Moves focus to the next menu item.
     * If focus is on the last menu item, moves focus to the first menu item.
     */
    const downMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = popupRef.current;

        if (menu) {
            focusNextElementInList(menu);
        }
    };

    const preventScroll = (event?: KeyboardEvent) => {
        event!.preventDefault();
    };

     /**
     * Moves focus to the previous menu item.
     * If focus is on the first menu item, moves focus to the last menu item.
     */
     const upMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = popupRef.current;

        if (menu) {
            focusPreviousElementInList(menu);
        }
    };

   const onSelect = (event?: KeyboardEvent) => {
        // don't prevent default, but close menu
        setPopupActive(false);
    };

    // effects

    const getViewportDirections = () => {

        const popupElement = popupRef.current;

        const triggerElement = triggerRef.current;

        if (!popupElement || !triggerElement) {
            return undefined;
        }

        const viewportData = getViewportData(popupElement, triggerElement);

        const {hasSpaceLeft, hasSpaceRight, hasSpaceBottom, hasSpaceTop} = viewportData;

        const vertical = getVerticalDirection({hasSpaceTop, hasSpaceBottom});

        const horizontal = getHorizontalDirection({hasSpaceLeft, hasSpaceRight});

        return {
            vertical,
            horizontal,
        };
    }

    useLayoutEffect(() => {

        const viewportDirections = getViewportDirections();

        console.log('active property changed');

        if (viewportDirections) {
            const {vertical, horizontal} = viewportDirections;

            setPickerHorizontalDirection(horizontal);
            setPickerVerticalDirection(vertical);
        }

    }, [activeProperty]);

    const prependedId = prependId(id);

    const triggerId = `trigger-${prependedId}`;

    const classList = classNames({
        'cmds-overflow-menu': true,
        [`cmds-overflow-menu--${position}`]: position,
        [`qa-overflow-menu qa-${prependedId}`]: id && !qaOverride,
        [`cmds-overflow-menu--viewport-${pickerVerticalDirection}`]: pickerVerticalDirection,
        [`cmds-overflow-menu--viewport-${pickerHorizontalDirection}`]: pickerHorizontalDirection,
        [`qa-${qaOverride}`]: qaOverride,
    });

    const handlers = {
          CLOSE: closeMenu(true),
          DOWN: downMenu,
          UP: upMenu,
          FIRST: toFirstItem,
          LAST: toLastItem,
          SEEK: seekItem,
          SPACE: preventScroll,
          SELECT: onSelect,
      };

    const overflowMenuOffsetStyle = generateOffsetStyles({offsetHorizontal, offsetVertical, position, collisions});

    const buttonProps = {
        ref: triggerRef,
        disabled: isDisabled ? true : undefined,
        'aria-haspopup': true,
        'aria-controls': prependedId,
        'aria-expanded': isActive,
        onKeyUp: (event: React.KeyboardEvent<HTMLButtonElement>) => {
            event.preventDefault();
        },
        onKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>) => {
            if (['Enter', 'ArrowDown', ' ', 'Spacebar'].includes(event.key)) {
                event.preventDefault();
                openMenuKeys(event as any);
            }
            if (event.key === 'ArrowUp') {
                event.preventDefault();
                openMenuFocusLast(event as any);
            }
        },
        onClick: toggleMenu,
        className: classNames(
            {
                [`qa-button-${triggerId}`]: true,
                'is-active': activeProperty,
            },
            'cmds-overflow-menu__trigger js-overflow-menu-trigger cmds-button cmds-button--none cmds-button--icon-only'
        ),
        id: triggerId,
    };

    const overflowMenuStyle = minWidth ? {minWidth} : {};

    return (
        <div className={classList} id={prependedId}>
            {buttonSlot ? (
                <React.Fragment>
                    {React.cloneElement(buttonSlot, {
                        ...buttonProps,
                        type: 'button',
                        className: classNames(
                            {
                                [`qa-button-${triggerId}`]: true,
                                'is-active': isActive,
                                'cmds-overflow-menu__trigger': !buttonSlot.props.className,
                                [`${buttonSlot.props.className}`]: buttonSlot.props.className,
                            },
                            `js-overflow-menu-trigger cmds-button cmds-button--none cmds-button--icon-only`
                        ),
                    })}
                </React.Fragment>
            ) : (
                <button {...buttonProps} type="button">
                    <span className="cmds-button__inner">
                        <span className="cmds-button__svg-title">
                            Additional actions {menuTitle && `for ${menuTitle}`}
                        </span>
                        <span className="cmds-button__text-wrapper">
                            <OverflowIcon isExactSize={true} size="16" />
                        </span>
                    </span>
                </button>
            )}
            {activeProperty && (
                <ReactClickOutside
                    id={`click-overflow-menu-${id}`} callback={() => {
                    setPopupActive(false)
                    }}>
                    <GlobalHotKeys
                        handlers={{CLOSE: closeMenu(true), CLOSE_NO_FOCUS: () => {
                        setPopupActive(false)
                        }}}
                        keyMap={{CLOSE: ['esc', 'Escape'], CLOSE_NO_FOCUS: ['Tab', 'Shift+Tab']}}>
                        <HotKeys
                            handlers={handlers as {[key: string]: (event?: KeyboardEvent) => void}}
                            keyMap={{
                                CLOSE: ['esc', 'Escape', 'Tab', 'Shift+Tab'],
                                DOWN: ['ArrowDown'],
                                SPACE: ['Space'],
                                SELECT: ['Enter'],
                                UP: ['ArrowUp'],
                                LAST: ['End'],
                                FIRST: ['Home'],
                                SEEK: SEEK_KEYS,
                            }}>
                            <div
                                ref={popupRef}
                                className="cmds-overflow-menu__inner"
                                style={{
                                    ...overflowMenuOffsetStyle,
                                    ...getMenuCollisionStyles(collisions),
                                }}>
                                <ul aria-labelledby={prependedId} className="cmds-overflow-menu__box" role="menu" style={overflowMenuStyle}>
                                    {React.Children.toArray(children).map((overflowItem: any, index: number) => {
                                        return (
                                            <li key={`${id}-${index}`} className={classNames({'cmds-overflow-menu__item': true})} role="none">{React.cloneElement(overflowItem, {
                                            onClose: closeMenu(shouldFocusTriggerOnMenuItemSelect),
                                            parentId: prependId(id),
                                        })}</li>);
                                    })}
                                </ul>
                            </div>
                        </HotKeys>
                    </GlobalHotKeys>
                </ReactClickOutside>
            )}
        </div>
    );

}

export {OverflowMenuNew};