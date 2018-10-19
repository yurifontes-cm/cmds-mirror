import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

import './Item.scss';

class Item extends PureComponent {
    static propTypes = {
        /**
         * Highlights the item.
         */
        isHighlighted: PropTypes.bool,

        /**
         * The tabindex of the item.
         */
        tabIndex: PropTypes.number,

        /**
         * Behaviour for on mouse enter
         */
        onMouseEnter: PropTypes.func,
    };

    render = () => {
        const {children, onClick, isHighlighted, className, tabIndex, onMouseEnter} = this.props;

        const classList = classNames(
            {
                'cmds-drop-menu__item': true,
                'cmds-drop-menu__item--highlighted': isHighlighted,
            },
            className
        );

        return (
            <li className={classList}
                onClick={onClick}
                onKeyPress={onClick}
                onMouseEnter={onMouseEnter}
                role="none"
                tabIndex={tabIndex}>
                <a role="menuitem">{children}</a>
            </li>
        );
    };
}

export {Item};
