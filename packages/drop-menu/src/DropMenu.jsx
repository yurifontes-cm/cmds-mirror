import React, {PureComponent} from 'react';
import {domClickOutside} from '@cm-utils/dom-click-outside';
import {Item} from './Item';
import './DropMenu.scss';

import PropTypes from 'prop-types';
import classNames from 'classnames';

/**
 * A Drop Menu is a transient view that appears above other content onscreen when you tap a control or in an area.
 * You can dismiss this view by pressing escape or clicking outside of the transient menu.
 * A Drop menu is usually used to provide user with a list of available actions/menu at a given context.
 */
class DropMenu extends PureComponent {
    static propTypes = {
        /**
         * Child elements. It takes in the Item element.
         */
        children: (props, propName, componentName) => {
            const prop = props[propName];
            let error = null;

            React.Children.forEach(prop, child => {
                if (child.type !== Item) {
                    error = new Error(`'${componentName}' children is ${child.type} should be of type '${Item.type}'.`);
                }
            });
            return error;
        },
        /**
         * Renderable toggle element which opens the menu. (Usually a button)
         */
        trigger: PropTypes.node.isRequired,
        /**
         * The id of this element. Set this especially when you have multiple drop-menus in a page.
         * for qa-hook and click outside.
         */
        id: PropTypes.string.isRequired,
        /**
         * Setting this prop will turn this to be an uncontrolled component.
         */
        isActive: PropTypes.bool,
        /**
         * Specifies the position of the drop-menu relative to the toggle element.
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
         * Handler which is called when the user selects an item from the menu. optional.
         */
        onChange: PropTypes.func,
        /**
         * Sets the width of the drop-menu. The default size is 250 pixels.
         */
        width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    };

    constructor(props) {
        super(props);
        this.state = {
            isActive: false,
            highlightedIndex: 0,
        };
    }

    triggerRef = null;

    clickOutside = e => {
        const {id} = this.props;

        domClickOutside(id ? [`#${id}`] : ['.cmds-drop-menu__inner', '.cmds-drop-menu'], this.closeMenu)(e);
    };

    closeMenu = () => {
        this.setState({isActive: false});
        document.removeEventListener('click', this.clickOutside);
    };

    openMenu = () => {
        this.setState({isActive: true, highlightedIndex: 0});
        document.addEventListener('click', this.clickOutside);
    };

    toggleMenu = () => {
        if (this.triggerRef.current) {
            this.triggerRef.current.focus();
        }
        const isActive = this.props.isActive || this.state.isActive;

        if (isActive) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    };

    onItemSelected = itemContent => () => {
        const {onChange} = this.props;

        if (onChange) {
            onChange(React.Children.toArray(itemContent)[0]);
        }
        this.toggleMenu();
    };

    handleKeyDown = itemCount => event => {
        const code = event.key || event.code;
        const isActive = this.props.isActive || this.state.isActive;

        if (!isActive) {
            return;
        }

        switch (code) {
            case 'ArrowUp':
                this.setState(({highlightedIndex}) => ({
                    highlightedIndex: highlightedIndex - 1 >= 0 ? highlightedIndex - 1 : itemCount - 1,
                }));
                event.preventDefault();
                break;
            case 'ArrowDown':
                this.setState(({highlightedIndex}) => ({
                    highlightedIndex: (highlightedIndex + 1) % itemCount,
                }));
                event.preventDefault();
                break;
            case 'Escape':
            case 'Tab':
                this.closeMenu();
                break;
            default:
        }
    };

    handleMouseEnter = index => () => {
        this.setState({highlightedIndex: index});
    };

    render() {
        const {children, id, className, position, width, trigger, isActive: propActive} = this.props;
        const {highlightedIndex} = this.state;
        const isActive = propActive || this.state.isActive;
        const triggerId = `drop-menu-trigger-${id}`;
        const itemCount = React.Children.count(children);

        const classList = classNames(
            {
                'cmds-drop-menu': true,
                [`cmds-drop-menu--${position}`]: position,
                [`qa-drop-menu-${id}`]: true,
            },
            className
        );

        return (
            <div className={classList}
                id={id}
                onKeyDown={this.handleKeyDown(itemCount)}
                qa-hook={`qa-hook-drop-menu-${id}`}>
                {trigger &&
                    React.cloneElement(trigger, {
                        ref: node => {
                            this.triggerRef = node;
                        },
                        onClick: this.toggleMenu,
                        'qa-hook': `qa-hook-${triggerId}`,
                        'aria-haspopup': true,
                        'aria-controls': triggerId,
                        'aria-expanded': isActive,
                    })}
                <div className="cmds-drop-menu__inner">
                    {isActive && (
                        <ul aria-labelledby={triggerId}
                            className="cmds-drop-menu__box"
                            role="menu"
                            style={{width}}>
                            {React.Children.map(children, (item, index) => {
                                return React.cloneElement(item, {
                                    onMouseEnter: this.handleMouseEnter(index),
                                    isHighlighted: index === highlightedIndex,
                                    onClick: this.onItemSelected(item.props.children),
                                    tabIndex: -1,
                                });
                            })}
                        </ul>
                    )}
                </div>
            </div>
        );
    }
}

export {DropMenu};
