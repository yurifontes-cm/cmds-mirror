import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

import './Item.scss';

interface Props {
    className?: string;
    isHighlighted?: boolean;
    tabIndex?: number;
    onMouseEnter?: (event: React.MouseEvent<HTMLElement>) => void;
    onClick?: (event: React.MouseEvent<HTMLElement> | React.KeyboardEvent) => void;
}

class Item extends PureComponent<Props> {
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
        onMouseEnter: PropTypes.func
    };

    render = () => {
        const {children, onClick, isHighlighted, className, tabIndex, onMouseEnter} = this.props;

        const classList = classNames(
            {
                'cmds-overflow-menu__item': true,
                'cmds-overflow-menu__item--highlighted': isHighlighted
            },
            className
        );

        return (
            <li className={classList} onClick={onClick} onKeyPress={onClick} onMouseEnter={onMouseEnter} role="none" tabIndex={tabIndex}>
                <a role="menuitem">{children}</a>
            </li>
        );
    };
}

export {Item};
