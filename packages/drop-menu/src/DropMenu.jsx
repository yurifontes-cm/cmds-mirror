import React, {PureComponent} from 'react';
import {domClickOutside} from '@cm-utils/dom-click-outside';
import {Item} from './Item';

import PropTypes from 'prop-types';
import classNames from 'classnames';
import './DropMenu.scss';

/**
 * DropMenbu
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
                if (child.type !== Item.type) {
                    error = new Error('`' + componentName + '` children should be of type `Item`.');
                }
            });
            return error;
        },
        /**
         * Renderable toggle element which opens the menu. (Usually a button)
         */
        toggle: PropTypes.node.isRequired,
        /**
         * Setting this prop will turn this to be an uncontrolled component.
         */
        isOpen: PropTypes.bool,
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
        onChanged: PropTypes.func,
        /**
         * Sets the width of the drop-menu. The default size is 250 pixels.
         */
        width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    };

    constructor(props) {
        super(props);
        this.state = {
            isOpen: false,
        };
    }

    clickOutside = e => {
        domClickOutside(['.cmds-tooltip__inner'], this.closeMenu)(e);
    };

    closeMenu = () => {
        this.setState({isOpen: false});
        document.removeEventListener('click', this.clickOutside);
    };

    toggleMenu = () => {
        this.setState(({isOpen}) => {
            if (isOpen) {
                document.removeEventListener('click', this.clickOutside);
            } else {
                document.addEventListener('click', this.clickOutside);
            }
            return {isOpen: !isOpen};
        });
    };

    onItemSelected = child => () => {
        const {onChanged} = this.props;

        if (onChanged) {
            onChanged(child);
        }
        this.toggleMenu();
    };

    render() {
        const {children, className, position, width, toggle, isOpen: propOpen} = this.props;
        const isOpen = propOpen || this.state.isOpen;

        const classList = classNames(
            {
                'cmds-drop-menu': true,
                [`cmds-drop-menu--${position}`]: position,
            },
            className
        );

        return (
            <div className={classList}>
                <div onClick={this.toggleMenu}>{toggle}</div>
                <div className="cmds-drop-menu__inner">
                    {isOpen && (
                        <ul className="cmds-drop-menu__box"
                            onBlur={this.toggleMenu}
                            role="tooltip"
                            style={{width}}>
                            {React.Children.map(children, child => {
                                return React.cloneElement(child, {onClick: this.onItemSelected(child.props.children)});
                            })}
                        </ul>
                    )}
                </div>
            </div>
        );
    }
}

export {DropMenu};
