import React, {PureComponent} from 'react';
import {domClickOutside} from '@cm-utils/dom-click-outside';
import {OverflowMenuItem} from './OverflowMenuItem';
import './OverflowMenu.scss';
import {OverflowIcon} from '@cmds/icon';
import {GlobalHotKeys} from 'react-hotkeys';

import PropTypes from 'prop-types';
import classNames from 'classnames';

type Position = 'bottom-center' | 'bottom-left' | 'bottom-right' | 'left-middle' | 'right-middle' | 'top-center' | 'top-left' | 'top-right';

const prependId = (str: string) => `overflow-menu-${str}`;

// eslint-disable-next-line compat/compat
const getFocusableElements = (domNode: HTMLElement) => Array.from(domNode.querySelectorAll('a:not(.is-disabled), button:not([disabled])'));

interface OffsetStyle {
    offsetHorizontal?: number;
    offsetVertical?: number;
    position: Position;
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

    const offsetStyles = {...offsetStyleMap};

    return Object.keys(offsetStyles).length > 0 ? offsetStyles : {};
};

interface Props {
    children: React.ReactElement<OverflowMenuItem>[] | JSX.Element[];
    id: string;
    isActive?: boolean;
    offsetHorizontal?: number;
    offsetVertical?: number;
    position: Position;
}

type State = {
    isActive: boolean;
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
         * Signals if the menu is active.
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
            'top-right'
        ]),
    };

    constructor(props: Props) {
        super(props);
        this.state = {
            isActive: false,
        };

        this.overflowMenu = React.createRef();
        this.trigger = React.createRef();
    }

    componentDidUpdate(prevProps: Props, prevState: State) {
        const {isActive: prevActive} = prevState;
        const {isActive} = this.state;

        if (isActive === true && prevActive === false) {
            
            const menu = this.overflowMenu.current
            const focusableElements = getFocusableElements(menu);
            const [firstFocusableEl] = focusableElements;

            (firstFocusableEl as HTMLElement).focus();
        }
    }

    clickOutside = (e: MouseEvent): void => {
        const {id} = this.props;

        const prependedId = prependId(id);

        domClickOutside(id ? [`#${prependedId}`] : ['.cmds-overflow-menu__inner', '.cmds-overflow-menu'], this.closeMenu)(e);
    };

    closeMenu = (): void => {
        this.setState({isActive: false});
        document.removeEventListener('click', this.clickOutside);
        const {trigger} = this;
        const {current} = trigger;

        current.focus();
    };

    openMenu = (): void => {
        this.setState({isActive: true});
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

    downMenu = (event: React.KeyboardEvent) => {
        event.preventDefault();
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

    upMenu = (event: React.KeyboardEvent) => {
        event.preventDefault();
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
        const isActive = propActive || this.state.isActive;
        const prependedId = prependId(id);

        const triggerId = `trigger-${prependedId}`;

        const classList = classNames(
            {
                'cmds-overflow-menu': true,
                [`cmds-overflow-menu--${position}`]: position,
                [`qa-overflow-menu qa-${prependedId}`]: true
            }
        );

        const handlers = {
            CLOSE: this.closeMenu,
            DOWN: this.downMenu,
            UP: this.upMenu,
        }

        const overflowMenuOffsetStyle = generateOffsetStyles({offsetHorizontal, offsetVertical, position});

        return (
            <div className={classList} id={prependedId}>
                
                <button 
                    aria-haspopup={true}
                    aria-controls={prependedId}
                    aria-expanded={isActive}
                    aria-live="polite"
                    onClick={this.toggleMenu}
                    ref={this.trigger}
                    className={classNames('cmds-button cmds-button--none cmds-button--icon-only', {
                        [`qa-button-${triggerId}`]: true,
                        'cmds-overflow-menu__trigger': true,
                        'is-active': isActive,
                    })}
                    id={triggerId}>

                        <span className="cmds-button__inner">
                            <span className="cmds-button__svg-title">Trigger menu navigation</span>
                            <span className="cmds-button__text-wrapper">
                                <OverflowIcon size="16" />
                            </span>
                        </span>
                    </button>
                    
                    {isActive && (
                        <GlobalHotKeys handlers={handlers} keyMap={{
                            CLOSE: ["esc", "Escape", "Tab", "Shift+Tab"],
                            DOWN: ["ArrowDown"],
                            UP: ["ArrowUp"]
                        }}>
                            <div ref={this.overflowMenu} className="cmds-overflow-menu__inner" style={overflowMenuOffsetStyle}>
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
