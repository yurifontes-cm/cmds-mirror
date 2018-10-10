import React, {PureComponent} from 'react';
import {domClickOutside} from '@cm-utils/dom-click-outside';
import {Item} from './Item';
import './DropMenu.scss';

import PropTypes from 'prop-types';
import classNames from 'classnames';

/**
 * DropMenu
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
         * The id of this element. Set this when you have multiple drop-menus in a page.
         * So that clicking outside will be able to identify the specific drop menu.
         */
        id: PropTypes.string,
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
        };
    }

    clickOutside = e => {
        const {id} = this.props;

        domClickOutside(id ? [`#${id}`] : ['.cmds-drop-menu__inner', '.cmds-drop-menu'], this.closeMenu)(e);
    };

    closeMenu = () => {
        this.setState({isActive: false});
        document.removeEventListener('click', this.clickOutside);
    };

    toggleMenu = () => {
        this.setState(({isActive}) => {
            if (isActive) {
                document.removeEventListener('click', this.clickOutside);
            } else {
                document.addEventListener('click', this.clickOutside);
            }
            return {isActive: !isActive};
        });
    };

    onItemSelected = itemContent => () => {
        const {onChange} = this.props;

        if (onChange) {
            onChange(React.Children.toArray(itemContent)[0]);
        }
        this.toggleMenu();
    };

    render() {
        const {children, id, className, position, width, trigger, isActive: propActive} = this.props;
        const isActive = propActive || this.state.isActive;

        const classList = classNames(
            {
                'cmds-drop-menu': true,
                [`cmds-drop-menu--${position}`]: position,
            },
            className
        );

        return (
            <div className={classList}
                id={id}>
                {trigger && React.cloneElement(trigger, {onClick: this.toggleMenu})}
                <div className="cmds-drop-menu__inner">
                    {isActive && (
                        <ul aria-labelledby="menu-trigger"
                            className="cmds-drop-menu__box"
                            role="menu"
                            style={{width}}>
                            {React.Children.map(children, item => {
                                return React.cloneElement(item, {onClick: this.onItemSelected(item.props.children), tabIndex: 0});
                            })}
                        </ul>
                    )}
                </div>
            </div>
        );
    }
}

export {DropMenu};
