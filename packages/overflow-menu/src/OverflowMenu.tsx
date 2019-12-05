import React, {PureComponent} from 'react';
import {domClickOutside} from '@cm-utils/dom-click-outside';
import {OverflowMenuItem} from './OverflowMenuItem';
import './OverflowMenu.scss';
import {OverflowIcon} from '@cmds/icon';
import {GlobalHotKeys, HotKeys} from 'react-hotkeys';

import PropTypes from 'prop-types';
import classNames from 'classnames';
import 'es7-object-polyfill';

type Position = 'bottom-center' | 'bottom-left' | 'bottom-right' | 'left-middle' | 'right-middle' | 'top-center' | 'top-left' | 'top-right';

const prependId = (str: string) => `overflow-menu-${str}`;

// eslint-disable-next-line compat/compat
const getFocusableElements = (domNode: HTMLElement) => Array.from(domNode.querySelectorAll('a:not(.is-disabled), button:not([disabled])'));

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

    return bottom ? {
        bottom: SpazingSizes.Large,
        top: SpazingSizes.Auto,
    } : {};
}

interface Props {
    children: React.ReactElement<OverflowMenuItem>[] | React.ReactNode;
    id: string;
    isActive?: boolean;
    offsetHorizontal?: number;
    offsetVertical?: number;
    position: Position;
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
         * Child elements. Must be `<OverflowMenuItem>` component.
         */
        children: PropTypes.node.isRequired,
        /**
         * A unique identifier for the component. Important to be unique so that only one menu can be open at a time on a single page.
         */
        id: PropTypes.string.isRequired,
        /**
         * The isActive prop can be controlled programattically, this is not recommended, and will disable the keyboard management.
         */
        isActive: PropTypes.bool,
        /**
         * Applies a horizontal offset (in pixels) for the open menu. Will apply relative to the menu trigger.
         */
        offsetHorizontal: PropTypes.number,
        /**
         * Applies a vertical offset (in pixels) for the open menu. Will apply relative to the menu trigger.
         */
        offsetVertical: PropTypes.number,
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
    };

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
        const {isActive: prevActive} = prevState;
        const {isActive} = this.state;
        const {overflowMenu, trigger} = this;
        const {offsetHorizontal} = this.props;

        // if menu is switching to close, focus the source button
        if (isActive === false && prevActive === true) {
            const {current: sourceButton} = trigger;

            sourceButton.focus();
        }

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

    setCollisionSpace = (collisions: Collisions) => {
        this.setState((currentState) => {
           return {
            ...currentState,
            collisions,
           }
        });
    }


    clickOutside = (e: MouseEvent): void => {
        const {id} = this.props;

        const prependedId = prependId(id);

        domClickOutside(id ? [`#${prependedId}`] : ['.cmds-overflow-menu__inner', '.cmds-overflow-menu'], this.closeMenu)(e);
    };

    closeMenu = (): void => {
        this.setState({isActive: false});
        document.removeEventListener('click', this.clickOutside);
    };

    openMenu = (): void => {
        this.setState({isActive: true});
        document.addEventListener('click', this.clickOutside);
    };

    openMenuKeys = (): void => {
        this.setState(() => {
            return {
                isActive: true,
            }
        }, () => {
           this.toFirstItem();
        });
        document.addEventListener('click', this.clickOutside);
    };

    toggleMenu = (): void => {
        const isActive = this.props.isActive || this.state.isActive;

        if (isActive) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    };

    /**
     * Moves focus to the next menu item with a label that starts with the typed character if such an menu item exists.
     * Otherwise, focus does not move.
     */
    seekItem = (event: KeyboardEvent) => {
        const menu = this.overflowMenu.current
        const {key} = event;

        const {activeElement} = document;

        const focusableElements = getFocusableElements(menu);

        const currentIndex = focusableElements.findIndex((el) => el === activeElement);

        const remainingFocusableElements = focusableElements.slice(currentIndex + 1);

        const focusableTexts = remainingFocusableElements.map(item => item.textContent!.charAt(0).toLowerCase());

        const foundFocusableIndex = focusableTexts.findIndex(element => key === element);

        const nextIndex = foundFocusableIndex + currentIndex + 1;

        const nextFocusElement = focusableElements[nextIndex];

        (nextFocusElement as HTMLElement).focus();

    }

    /**
     * Moves focus to the first menu item.
     */
    toFirstItem = () => {
        const menu = this.overflowMenu.current

        const focusableElements = getFocusableElements(menu);

        const [firstFocusableEl] = focusableElements;

        (firstFocusableEl as HTMLElement).focus();
    }

    /**
     * 	Moves focus to the last menu item.
     */
    toLastItem = () => {
        const menu = this.overflowMenu.current

        const focusableElements = getFocusableElements(menu);

        const [lastFocusableEl] = focusableElements.slice(-1);

        (lastFocusableEl as HTMLElement).focus();
    }

    /**
     * Moves focus to the next menu item.
     * If focus is on the last menu item, moves focus to the first menu item.
     */
    downMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = this.overflowMenu.current

        const focusableElements = getFocusableElements(menu);

        const {activeElement} = document;

        const [firstFocusableEl] = focusableElements;

        const currentIndex = focusableElements.findIndex((el) => el === activeElement);

        if (currentIndex === -1) {
            (firstFocusableEl as HTMLElement).focus();
            return;
        }

        if (currentIndex === (focusableElements.length - 1)) {
            (firstFocusableEl as HTMLElement).focus();
            return;
        }

        const nextFocusableElement = focusableElements[currentIndex + 1];

        (nextFocusableElement as HTMLElement).focus();

    }

    /**
     * Moves focus to the previous menu item.
     * If focus is on the first menu item, moves focus to the last menu item.
     */
    upMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = this.overflowMenu.current

        const focusableElements = getFocusableElements(menu);

        const {activeElement} = document;

        const currentIndex = focusableElements.findIndex((el) => el === activeElement);

        if (currentIndex === -1) {
            return;
        }

        if (currentIndex === 0) {
            const [nextFocusableElement] = focusableElements.slice(-1);

            (nextFocusableElement as HTMLElement).focus();
            return;
        }

        const nextFocusableElement = focusableElements[currentIndex - 1];

        (nextFocusableElement as HTMLElement).focus();

    }

    static defaultProps = {
        position: 'bottom-left',
    }

    render() {
        const {children, id, isActive: propActive, offsetHorizontal, offsetVertical, position} = this.props;
        const {collisions} = this.state;
        const isActive = propActive || this.state.isActive;
        const prependedId = prependId(id);

        const triggerId = `trigger-${prependedId}`;

        const classList = classNames(
            {
                'cmds-overflow-menu': true,
                [`cmds-overflow-menu--${position}`]: position,
                [`qa-overflow-menu qa-${prependedId}`]: true,
            }
        );

        const handlers = !propActive ? {
            CLOSE: this.closeMenu,
            DOWN: this.downMenu,
            UP: this.upMenu,
            FIRST: this.toFirstItem,
            LAST: this.toLastItem,
            SEEK: this.seekItem,
        } : {}

        const overflowMenuOffsetStyle = generateOffsetStyles({offsetHorizontal, offsetVertical, position, collisions});

        return (
            <div className={classList} id={prependedId}>
                <HotKeys handlers={{ENTER_MENU: this.openMenuKeys}} keyMap={{ENTER_MENU: ['ArrowDown', 'Enter']}}>
                    <button
                        ref={this.trigger}
                        aria-haspopup={true}
                        aria-controls={prependedId}
                        aria-expanded={isActive}
                        aria-live="polite"
                        onClick={this.toggleMenu}
                        className={classNames({
                            [`qa-button-${triggerId}`]: true,
                            'is-active': isActive,
                        }, 'cmds-overflow-menu__trigger cmds-button cmds-button--none cmds-button--icon-only')}
                        id={triggerId}>
                            <span className="cmds-button__inner">
                                <span className="cmds-button__svg-title">Trigger menu navigation</span>
                                <span className="cmds-button__text-wrapper">
                                    <OverflowIcon size="16" />
                                </span>
                            </span>
                    </button>
                </HotKeys>

                {isActive && (
                    <GlobalHotKeys
                        handlers={handlers as {[key: string]: (event?: KeyboardEvent) => void}} keyMap={{
                        CLOSE: ['esc', 'Escape', 'Tab', 'Shift+Tab'],
                        DOWN: ['ArrowDown'],
                        UP: ['ArrowUp'],
                        LAST: ['End'],
                        FIRST: ['Home'],
                        SEEK: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'],
                    }}>
                        <div
                            ref={this.overflowMenu} className="cmds-overflow-menu__inner"
                            style={{
                                ...overflowMenuOffsetStyle,
                                ...getMenuCollisionStyles(collisions),
                            }}>
                            <ul
                                aria-labelledby={prependedId}
                                className="cmds-overflow-menu__box"
                                role="menu"
                            >
                                {React.Children.toArray(children).map((overflowItem: any, index: number) => {
                                    return React.cloneElement(overflowItem, {
                                        onClose: this.closeMenu,
                                        parentId: prependId(id),
                                    });
                                })}
                            </ul>
                        </div>
                    </GlobalHotKeys>
                )}
            </div>
        );
    }
}

export {OverflowMenu};
