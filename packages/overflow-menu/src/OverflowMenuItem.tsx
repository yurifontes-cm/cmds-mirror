import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {HotKeys} from 'react-hotkeys';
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
     * Allows you to add an icon to the left of the component’s text.
     */
    iconSlot?: React.ReactNode | React.ReactNode[];
    /**
     * Used to generate qa-hook (passed by the parent component)
     */
    parentId?: string;
    /**
     * Used to generate qa-hook
     */
    id: string;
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

    handleEnter = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const {onClose = () => {}, href, onClick = () => {}} = this.props;

        onClick(event as any);
        onClose();
    }

    render = () => {
        const {
            children,
            href,
            iconSlot,
            isDestructiveAction,
            onClick,
            parentId,
            id,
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
                <HotKeys keyMap={{ENTER: ['Enter']}} handlers={{ENTER: this.handleEnter}}>
                    <Tag
                        className={`cmds-overflow-menu__item-inner qa-${parentId}-item-${id}`}
                        href={href && href !== '#' ? href : undefined}
                        onClick={this.handleClick}
                        onKeyUp={(event: any) => {
                            event.preventDefault();
                        }}
                        role="menuitem"
                        tabIndex={-1}
                    >
                        {iconSlot && (
                            <span className="cmds-overflow-menu__item-icon">
                                {iconSlot}
                            </span>
                        )}
                        <span className="cmds-overflow-menu__item-text">{children}</span>
                    </Tag>
                </HotKeys>
            </li>
        );
    };
}

export {OverflowMenuItem};
