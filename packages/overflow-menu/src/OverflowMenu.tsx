import React, {PureComponent} from 'react';
import {domClickOutside} from '@cm-utils/dom-click-outside';
import {OverflowMenuItem, OverflowMenuItemProps} from './OverflowMenuItem';
import './OverflowMenu.scss';
import {OverflowIcon} from '@cmds/icon';
import {GlobalHotKeys, HotKeys} from 'react-hotkeys';

import {
    focusFirstElement,
    focusLastElement,
    focusNextElementInList,
    focusPreviousElementInList,
    focusFirstLetterElement,
} from './focusUtils';

import PropTypes from 'prop-types';
import classNames from 'classnames';

type Position =
    | 'bottom-center'
    | 'bottom-left'
    | 'bottom-right'
    | 'left-middle'
    | 'right-middle'
    | 'top-center'
    | 'top-left'
    | 'top-right';

const prependId = (str: string) => `overflow-menu-${str}`;

interface OffsetStyle {
    offsetHorizontal?: number;
    offsetVertical?: number;
    position: Position;
    collisions?: Collisions;
}

interface Collisions {
    bottom: boolean;
    top: boolean;
}

interface DirectionDictionary {
    [key: string]: object;
}

const generateOffsetStyles = ({offsetHorizontal, offsetVertical, position}: OffsetStyle) => {
    if (!offsetHorizontal && !offsetVertical) {
        return {};
    }

    const getPositionDirection = () => {
        const directions: DirectionDictionary = {
            'top-left': {right: [`${offsetHorizontal}px`], marginBottom: [`${offsetVertical}px`]},
            'bottom-left': {right: [`${offsetHorizontal}px`], marginTop: [`${offsetVertical}px`]},
            'bottom-right': {left: [`${offsetHorizontal}px`], marginTop: [`${offsetVertical}px`]},
            'top-right': {left: [`${offsetHorizontal}px`], marginBottom: [`${offsetVertical}px`]},
            'bottom-center': {marginTop: [`${offsetVertical}px`], marginLeft: [`${offsetHorizontal}px`]},
            'top-center': {marginBottom: [`${offsetVertical}px`], marginLeft: [`${offsetHorizontal}px`]},
        };

        return directions[position] || {};
    };

    const offsetStyleMap = getPositionDirection();

    const offsetStyles = {
        ...offsetStyleMap,
    };

    return Object.keys(offsetStyles).length > 0 ? offsetStyles : {};
};

// we may want  to export this from something like css internal
enum SpazingSizes {
    Auto = 'auto',
    None = '0px',
    Tiny = '8px',
    Small = '16px',
    Base = '24px',
    Large = '48px',
    XLarge = '64px',
    XXLarge = '96px',
}

const getMenuCollisionStyles = (collisions: Collisions) => {
    const {bottom, top} = collisions;

    return bottom
        ? {
              bottom: SpazingSizes.Large,
              top: SpazingSizes.Auto,
          }
        : {};
};

interface Props {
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
    version?: 'legacy' | 'current' | 'next';
    shouldFocusTriggerOnMenuItemSelect?: boolean;
}

type State = {
    isActive: boolean;
    collisions: Collisions;
};

class OverflowMenu extends PureComponent<Props, State> {
    overflowMenu: any;
    trigger: any;
    static propTypes = {
        /**
         * Allows a custom button to be used for the menu.
         */
        buttonSlot: PropTypes.node,
        /**
         * Contents of the Overflow menu. Must be the `OverflowMenuItem` component.
         */
        children: PropTypes.node.isRequired,
        /**
         * A unique identifier for the component. Important to be unique so that only one menu can be open at a time on a single page.
         */
        id: PropTypes.string.isRequired,
        /**
         * Signals if the component is active and the menu is open. Note: The isActive prop can be controlled programattically, this is not recommended, and will disable the keyboard management.
         */
        isActive: PropTypes.bool,
        /**
         * Signals if the component is disabled.
         */
        isDisabled: PropTypes.bool,
        /**
         * Description of the menu for accessibility `aria-label` (e.g., Georgie’s campaign, Chris’s list, Ryan’s subscribers). The SR (screenreader) will output “Additional actions for Georgie’s campaign”.
         */
        menuTitle: PropTypes.string,
        /**
         * Sets the minimum width of the OverflowMenu, which is `255px` by default.
         */
        minWidth: PropTypes.string,
        /**
         * Applies a horizontal offset (in pixels) for the open menu. Will apply relative to the menu trigger.
         */
        offsetHorizontal: PropTypes.number,
        /**
         * Applies a vertical offset (in pixels) for the open menu. Will apply relative to the menu trigger.
         */
        offsetVertical: PropTypes.number,
        /**
         * Callback for when the OverflowMenu opens.
         */
        onOpen: PropTypes.func,
        /**
         * Callback for when the OverflowMenu closes.
         */
        onClose: PropTypes.func,
        /**
         * Specifies the position of the overflow menu relative to the menu trigger.
         */
        position: PropTypes.oneOf([
            'bottom-center',
            'bottom-left',
            'bottom-right',
            'left-middle',
            'right-middle',
            'top-center',
            'top-left',
            'top-right',
        ]),
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
         */
        qaOverride: PropTypes.string,
        /**
         * Provides a way to manage visual breaking changes.
         */
        version: PropTypes.oneOf(['legacy', 'current', 'next']),
        /**
         * Signals if we should focus on the trigger after clicking menu item. By default true based on W3C guidelines
         */
        shouldFocusTriggerOnMenuItemSelect: PropTypes.bool,
    };

    isComponentMounted = false;

    constructor(props: Props) {
        super(props);
        this.state = {
            isActive: false,
            collisions: {
                bottom: false,
                top: false,
            },
        };

        this.overflowMenu = React.createRef();
        this.trigger = React.createRef();
    }

    componentDidUpdate(prevProps: Props, prevState: State) {
        this.isComponentMounted = true;

        const {isActive: prevActive} = prevState;
        const {isActive} = this.state;
        const {overflowMenu, trigger} = this;
        const {offsetHorizontal} = this.props;

        // when menu switches between closed and open, focus first focusable element
        // when the menu switches, check if there is available space and report it
        if (isActive === true && prevActive === false) {
            const {current: menu} = overflowMenu;
            const {current: sourceButton} = trigger;

            const dimensions = menu.getBoundingClientRect();

            const triggerDimensions = sourceButton.getBoundingClientRect();

            const {top} = triggerDimensions;

            const {left, width, height} = dimensions;

            const COLLISION_BUFFER = 48;

            const offsetBuffer = offsetHorizontal || 0;

            const bufferedHeight = COLLISION_BUFFER + height + offsetBuffer;

            const collisions = {
                top: top - bufferedHeight < 0,
                bottom: window.innerHeight < top + bufferedHeight,
            };

            this.setCollisionSpace(collisions);
        }
    }

    componentWillUnmount() {
        this.isComponentMounted = false;
    }

    setCollisionSpace = (collisions: Collisions) => {
        this.setState((currentState) => {
            return {
                ...currentState,
                collisions,
            };
        });
    };

    clickOutside = (e: MouseEvent): void => {
        const {id} = this.props;
        const {isActive} = this.state;

        const prependedId = prependId(id);

        if (isActive) {
            domClickOutside(
                id ? [`#${prependedId}`] : ['.cmds-overflow-menu__inner', '.cmds-overflow-menu'],
                this.closeWithoutFocus
            )(e);
        }
    };

    closeWithoutFocus = () => {
        const {onClose = () => {}} = this.props;

        onClose();

        if (this.isComponentMounted) {
            this.setState(() => {
                return {
                    isActive: false,
                };
            });
        }
    };

    closeMenu = (shouldFocusTriggerOnMenuItemSelect: Boolean) => (): void => {

        const {onClose = () => {}} = this.props;

        onClose();

        if (!shouldFocusTriggerOnMenuItemSelect) {
            this.closeWithoutFocus();
            return;
        }

        this.setState(
            () => {
                return {
                    isActive: false,
                };
            },
            () => {
                const {trigger} = this;
                const {current: sourceButton} = trigger;

                sourceButton.focus();
                document.removeEventListener('click', this.clickOutside);
            }
        );
    };

    // SPACEBAR ON THE LEFT ONE
    // CLICK ON THE RIGHT ONE
    // FOCUS IS STILL ON THE LEFT ONE
    // HITTING DOWN NOW OPENS BOTH

    openMenu = (): void => {

        const {onOpen = () => {}} = this.props;

        onOpen();

        this.setState(
            () => {
                return {
                    isActive: true,
                };
            },
            () => {
                document.addEventListener('click', this.clickOutside);
            }
        );
    };

    openMenuFocusLast = (event: KeyboardEvent): void => {
        event!.preventDefault();
        document.addEventListener('click', this.clickOutside);

        this.setState(
            () => {
                return {
                    isActive: true,
                };
            },
            () => {
                const menu = this.overflowMenu.current;

                focusLastElement(menu);
            }
        );
    };

    openMenuKeys = (event: KeyboardEvent): void => {
        event!.preventDefault();
        const {onOpen = () => {}} = this.props;

        onOpen();
        document.addEventListener('click', this.clickOutside);

        this.setState(
            () => {
                return {
                    isActive: true,
                };
            },
            () => {
                const menu = this.overflowMenu.current;

                focusFirstElement(menu);
            }
        );
    };

    toggleMenu = (): void => {
        const isActive = this.props.isActive || this.state.isActive;

        if (isActive) {
            this.closeWithoutFocus();
        } else {
            this.openMenu();
        }
    };

    /**
     * Moves focus to the next menu item with a label that starts with the typed character if such an menu item exists.
     * Otherwise, focus does not move.
     */
    seekItem = (event: KeyboardEvent) => {
        const menu = this.overflowMenu.current;
        const {key} = event;

        focusFirstLetterElement(menu, key);
    };

    /**
     * Moves focus to the first menu item.
     */
    toFirstItem = () => {
        const menu = this.overflowMenu.current;

        focusFirstElement(menu);
    };

    /**
     * 	Moves focus to the last menu item.
     */
    toLastItem = () => {
        const menu = this.overflowMenu.current;

        focusLastElement(menu);
    };

    /**
     * Moves focus to the next menu item.
     * If focus is on the last menu item, moves focus to the first menu item.
     */
    downMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = this.overflowMenu.current;

        focusNextElementInList(menu);
    };

    preventScroll = (event?: KeyboardEvent) => {
        event!.preventDefault();
    };

    /**
     * Moves focus to the previous menu item.
     * If focus is on the first menu item, moves focus to the last menu item.
     */
    upMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = this.overflowMenu.current;

        focusPreviousElementInList(menu);
    };

    onSelect = (event?: KeyboardEvent) => {
        // don't prevent default, but close menu
        this.setState(() => {
            return {
                isActive: false,
            };
        });
    };

    static defaultProps = {
        position: 'bottom-left',
    };

    render() {
        const {
            buttonSlot,
            isDisabled,
            children,
            id,
            isActive: propActive,
            menuTitle,
            minWidth,
            offsetHorizontal,
            offsetVertical,
            position,
            qaOverride,
            version = 'current',
            shouldFocusTriggerOnMenuItemSelect = true,
        } = this.props;
        const {collisions} = this.state;
        const isActive = propActive || this.state.isActive;
        const prependedId = prependId(id);

        const triggerId = `trigger-${prependedId}`;

        const classList = classNames({
            'cmds-overflow-menu': true,
            [`cmds-overflow-menu--version-${version}`]: true,
            [`cmds-overflow-menu--${position}`]: position,
            [`qa-overflow-menu qa-${prependedId}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        });

        const handlers = !propActive
            ? {
                  CLOSE: this.closeMenu(true),
                  DOWN: this.downMenu,
                  UP: this.upMenu,
                  FIRST: this.toFirstItem,
                  LAST: this.toLastItem,
                  SEEK: this.seekItem,
                  SPACE: this.preventScroll,
                  SELECT: this.onSelect,
              }
            : {};

        const overflowMenuOffsetStyle = generateOffsetStyles({offsetHorizontal, offsetVertical, position, collisions});

        const buttonProps = {
            ref: this.trigger,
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
                    this.openMenuKeys(event as any);
                }
                if (event.key === 'ArrowUp') {
                    event.preventDefault();
                    this.openMenuFocusLast(event as any);
                }
            },
            onClick: this.toggleMenu,
            className: classNames(
                {
                    [`qa-button-${triggerId}`]: true,
                    'is-active': isActive,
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
                                <OverflowIcon size="16" />
                            </span>
                        </span>
                    </button>
                )}
                {isActive && (
                    <GlobalHotKeys
                        handlers={{CLOSE: this.closeMenu(true), CLOSE_NO_FOCUS: this.closeWithoutFocus}}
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
                            <div
                                ref={this.overflowMenu}
                                className="cmds-overflow-menu__inner"
                                style={{
                                    ...overflowMenuOffsetStyle,
                                    ...getMenuCollisionStyles(collisions),
                                }}>
                                <ul aria-labelledby={prependedId} className="cmds-overflow-menu__box" role="menu" style={overflowMenuStyle}>
                                    {React.Children.toArray(children).map((overflowItem: any, index: number) => {
                                        return (
                                            <li key={`${id}-${index}`} className={classNames({'cmds-overflow-menu__item': true})} role="none">{React.cloneElement(overflowItem, {
                                            onClose: this.closeMenu(shouldFocusTriggerOnMenuItemSelect),
                                            parentId: prependId(id),
                                        })}</li>);
                                    })}
                                </ul>
                            </div>
                        </HotKeys>
                    </GlobalHotKeys>
                )}
            </div>
        );
    }
}

export {OverflowMenu};
