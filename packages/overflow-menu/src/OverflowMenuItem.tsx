import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

import './OverflowMenuItem.scss';

interface Props {
    children: string;
    className?: string;
    href?: string;
    isActive?: boolean;
    isDestructiveAction?: boolean;
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
    onClose: () => void;
}

class OverflowMenuItem extends PureComponent<Props> {

    handleClick = (event: React.MouseEvent<HTMLElement>) => {
        const {onClose, href, onClick = () => {}} = this.props;

        onClick(event);
        onClose();
    }

    render = () => {
        const {
            children,
            className,
            href,
            isDestructiveAction,
            onClick,
        } = this.props;

        const Tag = onClick ? 'button' : 'a';

        const classList = classNames(
            {
                'cmds-overflow-menu__item': true,
                'is-destructive': isDestructiveAction,
            }
        );

        return (
            <li
                className={classList}
                role="none"
            >
                <Tag
                    className="cmds-overflow-menu__item-inner"
                    href={href && !onClick ? href : undefined}
                    onClick={this.handleClick}
                    role="menuitem"
                    tabIndex={-1}
                >
                    {children}
                </Tag>
            </li>
        );
    };
}

export {OverflowMenuItem};
