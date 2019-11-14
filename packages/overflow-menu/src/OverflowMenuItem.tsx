import React, {PureComponent} from 'react';
import classNames from 'classnames';
import './OverflowMenuItem.scss';

interface Props {
    /**
     * Child elements.
     */
    children: string;
    /**
     * Provides class names to the component.
     */
    className?: string;
    /**
     * A `href` value for the location the component links to.
     */
    href?: string;
    /**
     * Signals if the action is a destructive action and should be highlighted.
     */
    isDestructiveAction?: boolean;
    /**
     * A function that calls when the component is clicked.
     */
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
    /**
     * A function that closes the menu.
     */
    onClose?: () => void;
}

class OverflowMenuItem extends PureComponent<Props> {

    handleClick = (event: React.MouseEvent<HTMLElement>) => {
        const {onClose = () => {}, href, onClick = () => {}} = this.props;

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
