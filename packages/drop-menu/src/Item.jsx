import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

import './Item.scss';

class Item extends PureComponent {
    static propTypes = {
        /**
         * Hides the item.
         */
        isHidden: PropTypes.bool,
        /**
         * Disables the item.
         */
        isDisabled: PropTypes.bool,
        /**
         * The tabindex of the item.
         */
        tabIndex: PropTypes.number,
    };

    render = () => {
        const {children, onClick, isDisabled, isHidden, className, tabIndex} = this.props;

        const classList = classNames(
            {
                'cmds-drop-menu__item': true,
                'cmds-drop-menu__item--disabled': isDisabled,
                'cmds-drop-menu__item--hidden': isHidden,
            },
            className
        );

        return (
            <li className={classList}
                onClick={onClick}
                onKeyPress={onClick}
                tabIndex={tabIndex}>
                {children}
            </li>
        );
    };
}

export {Item};
