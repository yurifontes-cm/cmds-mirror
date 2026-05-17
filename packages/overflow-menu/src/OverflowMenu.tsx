import React, {useRef, useState, useEffect, useLayoutEffect, KeyboardEvent} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {OverflowMenuItemProps} from './OverflowMenuItem';
import {OverflowIcon} from '@cmds/icon';
import {OverflowMenuPopup} from './OverflowMenuPopup';
import {GlobalHotKeys, HotKeys} from 'react-hotkeys';
import {useStateWithCallback} from './useStateWithCallback';
import {SEEK_KEYS, getViewportDirections} from './overflowUtils';
import classNames from 'classnames';

import './OverflowMenu.scss';

import {
    focusFirstElement,
    focusLastElement,
    focusNextElementInList,
    focusPreviousElementInList,
    focusFirstLetterElement,
} from './focusUtils';

import './OverflowMenu.scss';

export type Position = 'left' | 'right';

export interface OverflowMenuProps {
    /**
     * Allows a custom button to be used for the menu. If a component is used it must have `ref` available.
     */
    buttonSlot?: React.ReactElement<HTMLButtonElement>;
    /**
     * Contents of the Overflow menu. Must be the `OverflowMenuItem` component.
     */
    children: React.ReactElement<OverflowMenuItemProps>[] | React.ReactNode;
    /**
     * A unique identifier for the component. Important to be unique so that only one menu can be open at a time on a single page.
     */
    id: string;
    /**
     * Signals if the component is active and the menu is open. Note: The isActive prop can be controlled programattically, this is not recommended, and will disable the keyboard management.
     */
    isActive?: boolean;
    /**
     * Signals if the component is disabled.
     */
    isDisabled?: boolean;
    /**
     * Description of the menu for accessibility `aria-label` (e.g., Georgie’s campaign, Chris’s list, Ryan’s subscribers). The SR (screenreader) will output “Additional actions for Georgie’s campaign”.
     */
    menuTitle?: string;
    /**
     * Sets the minimum width of the OverflowMenu, which is `255px` by default.
     */
    minWidth?: string;
    /**
     * Callback for when the OverflowMenu opens.
     */
    onOpen?: () => void;
    /**
     * Callback for when the OverflowMenu closes.
     */
    onClose?: () => void;
    /**
     * Specifies the position of the overflow menu relative to the menu trigger.
     */
    position: Position;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

const prependId = (str: string) => `overflow-menu-${str}`;

const OverflowMenu = ({
    buttonSlot,
    children,
    id,
    isActive,
    isDisabled,
    menuTitle,
    minWidth,
    onOpen = () => {},
    onClose = () => {},
    position = 'left',
    qaOverride,
}: OverflowMenuProps) => {
    // refs
    const triggerRef = useRef(null);
    const popupRef = useRef(null);
    const buttonHeightRef = useRef(32); // default to 32px

    // states
    const [isPopupActive, setPopupActive] = useStateWithCallback(false);
    const [pickerVerticalDirection, setPickerVerticalDirection] = useState('bottom');
    const [pickerHorizontalDirection, setPickerHorizontalDirection] = useState('left');
    const [availableSpace, setAvailableSpace] = useState({
        hasSpaceTop: true,
        hasSpaceBottom: true,
        hasSpaceLeft: true,
        hasSpaceRight: true,
    });

    const activeProperty = isActive || isPopupActive;

    // functions
    const setPopupInActive = () => {
        onClose();
        setPopupActive(false);
    };

    const closeWithFocus = () => {
        setPopupInActive();
        const triggerButton = triggerRef.current;

        if (triggerButton) {
            (triggerButton as HTMLButtonElement).focus();
        }
    };

    const openMenu = (): void => {
        onOpen();
        setPopupActive(true);
    };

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

        setPopupActive(
            () => {
                return true;
            },
            () => {
                const menu = popupRef.current;

                if (menu) {
                    focusLastElement(menu);
                }
            }
        );
    };

    const openMenuKeys = (event: KeyboardEvent): void => {
        event!.preventDefault();

        onOpen();

        setPopupActive(
            () => {
                return true;
            },
            () => {
                const menu = popupRef.current;

                if (menu) {
                    focusFirstElement(menu);
                }
            }
        );
    };

    const handleButtonKeyUp = (event: KeyboardEvent) => {
        event.preventDefault();
    };

    const handleButtonKeyDown = (event: KeyboardEvent) => {
        if (['Enter', 'ArrowDown', ' ', 'Spacebar'].includes(event.key)) {
            event.preventDefault();
            openMenuKeys(event);
        }
        if (event.key === 'ArrowUp') {
            event.preventDefault();
            openMenuFocusLast(event);
        }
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

    const onSelect = () => {
        // don't prevent default, but close menu
        setPopupActive(false);
    };

    // effects
    useLayoutEffect(() => {
        const popupElement = popupRef.current;

        const triggerElement = triggerRef.current;

        const viewportDirections = getViewportDirections(popupElement, triggerElement);

        if (viewportDirections) {
            const {vertical, horizontal, hasSpaceBottom, hasSpaceLeft, hasSpaceRight, hasSpaceTop} = viewportDirections;

            setPickerHorizontalDirection(horizontal);
            setPickerVerticalDirection(vertical);

            setAvailableSpace({hasSpaceBottom, hasSpaceLeft, hasSpaceRight, hasSpaceTop});
        }
    }, [activeProperty]);

    const prependedId = prependId(id);

    const triggerId = `trigger-${prependedId}`;

    const {hasSpaceLeft, hasSpaceBottom, hasSpaceRight, hasSpaceTop} = availableSpace;

    const classList = classNames({
        'cmds-overflow-menu': true,
        'is-active': activeProperty,
        [`cmds-overflow-menu--default-position-${position}`]: position,
        [`cmds-overflow-menu--available-space-top`]: hasSpaceTop,
        [`cmds-overflow-menu--available-space-bottom`]: hasSpaceBottom,
        [`cmds-overflow-menu--available-space-right`]: hasSpaceRight,
        [`cmds-overflow-menu--available-space-left`]: hasSpaceLeft,
        [`cmds-overflow-menu--viewport-${pickerVerticalDirection}`]: pickerVerticalDirection,
        [`cmds-overflow-menu--viewport-${pickerHorizontalDirection}`]: pickerHorizontalDirection,
        [`qa-${qaOverride}`]: qaOverride,
        [`qa-overflow-menu qa-${prependedId}`]: id && !qaOverride,
        [`js-overflow-menu-${prependedId}`]: true,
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

    const buttonProps = {
        ref: triggerRef,
        disabled: isDisabled ? true : undefined,
        'aria-haspopup': true,
        'aria-controls': prependedId,
        'aria-expanded': activeProperty,
        onKeyUp: handleButtonKeyUp,
        onKeyDown: handleButtonKeyDown,
        onClick: toggleMenu,
        className: classNames(
            {
                [`qa-button-${triggerId}`]: true,
                'is-active': activeProperty,
                [`js-overflow-menu-trigger-${prependedId}`]: true,
            },
            'cmds-overflow-menu__trigger js-overflow-menu-trigger cmds-button cmds-button--none cmds-button--icon-only'
        ),
        id: triggerId,
    };

    useEffect(() => {
        if (buttonSlot && triggerRef && triggerRef.current) {
            // detect its height
            const buttonDimensions = (triggerRef.current as HTMLElement).getBoundingClientRect();

            const buttonHeight = buttonDimensions.height;

            buttonHeightRef.current = buttonHeight;
        }
    }, [triggerRef]);

    const overflowMenuMinWidthStyle = minWidth ? {'--cmds-interface-overflow-menu-popup-width': minWidth} : {};

    const overflowMenuStyle = {
        ...overflowMenuMinWidthStyle,
        '--cmds-overflow-menu-trigger-calculated-height': `${buttonHeightRef.current}px`,
    };

    return (
        <div className={classList} id={prependedId} style={overflowMenuStyle as React.CSSProperties}>
            {buttonSlot ? (
                <React.Fragment>
                    {React.cloneElement(buttonSlot, {
                        ...buttonProps,
                        type: 'button',
                        className: classNames(
                            {
                                [`qa-button-${triggerId}`]: true,
                                'is-active': activeProperty,
                                'cmds-overflow-menu__trigger': !buttonSlot.props.className,
                                [`${buttonSlot.props.className}`]: buttonSlot.props.className,
                                [`js-overflow-menu-trigger-${prependedId}`]: true,
                            },
                            `cmds-button cmds-button--none cmds-button--icon-only`
                        ),
                    })}
                </React.Fragment>
            ) : (
                <button {...buttonProps} type="button">
                    <span className="cmds-button__inner">
                        <span className="cmds-g-visuallyhidden">
                            Additional actions {menuTitle && `for ${menuTitle}`}
                        </span>
                        <span className="cmds-button__text-wrapper">
                            <OverflowIcon
                                color={'var(--cmds-g-color-text-primary, $cmds-g-color-text-primary)'}
                                isExactSize={true}
                                size="16"
                            />
                        </span>
                    </span>
                </button>
            )}
            {activeProperty && (
                <ReactClickOutside
                    excludeSelectors={[`.js-overflow-menu-trigger-${prependedId}`]}
                    id={`click-overflow-menu-${id}`}
                    callback={() => {
                        onClose();
                        setPopupActive(false);
                    }}>
                    <GlobalHotKeys
                        handlers={{
                            CLOSE: closeMenu(true),
                            CLOSE_NO_FOCUS: () => {
                                setPopupActive(false);
                            },
                        }}
                        keyMap={{CLOSE: ['esc', 'Escape'], CLOSE_NO_FOCUS: ['Tab', 'Shift+Tab']}}>
                        <HotKeys
                            handlers={handlers as {[key: string]: (event?: any) => void}}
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
                            <OverflowMenuPopup ref={popupRef}>
                                <ul aria-labelledby={prependedId} role="menu">
                                    {React.Children.toArray(children).map((overflowItem: any, index: number) => {
                                        return (
                                            <li
                                                key={`${id}-${index}`}
                                                className={classNames({'cmds-overflow-menu__item': true})}
                                                role="none">
                                                {React.cloneElement(overflowItem, {
                                                    onClose: closeMenu(false),
                                                    parentId: prependId(id),
                                                })}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </OverflowMenuPopup>
                        </HotKeys>
                    </GlobalHotKeys>
                </ReactClickOutside>
            )}
        </div>
    );
};

export {OverflowMenu};
