import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {Divider} from '@cmds/divider';
import {HotKeys} from 'react-hotkeys';
import './OverflowMenuItem.scss';

interface Props {
    /**
     * Contents of the menu item.
     */
    children: string;
    /**
     * Allows a CSS class to be applied to the component.
     */
    className?: string;
    /**
     * A `href` value for the location the component links to.
     */
    href?: string;
    /**
     * Adds a divider underneath the item it is applied to.
     */
    hasDivider?: boolean;
    /**
     * Allows you to add an icon to the left of the component’s text.
     */
    iconSlot?: React.ReactNode;
    /**
     * Signals if the link (`href`) should open in a new tab/window.
     */
    isLinkNewWindow?: boolean;
    /**
     * The identifier for the parent component. Used to generate a qa-hook (passed by the parent component).
     */
    parentId?: string;
    /**
     * A unique identifier for the component. Adds a qa hook.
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
    };

    handleEnter = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const {onClose = () => {}, href, onClick = () => {}} = this.props;

        onClick(event as any);
        onClose();
    };

    render = () => {
        const {children, hasDivider, href, iconSlot, isDestructiveAction, isLinkNewWindow, onClick, parentId, id} = this.props;

        const Tag = onClick ? 'button' : 'a';

        const classList = classNames({
            'cmds-overflow-menu__item': true,
            'is-destructive': isDestructiveAction,
        });

        const isValidLink = href && href !== '#';

        return (
            <li className={classList} role="none">
                <HotKeys keyMap={{ENTER: ['Enter']}} handlers={{ENTER: this.handleEnter}}>
                    <Tag
                        className={`cmds-overflow-menu__item-inner qa-${parentId}-item-${id}`}
                        href={isValidLink ? href : undefined}
                        target={(isValidLink && isLinkNewWindow) ? '_blank' : '_self'}
                        onClick={this.handleClick}
                        onKeyUp={(event: any) => {
                            event.preventDefault();
                        }}
                        role="menuitem"
                        tabIndex={-1}>
                        {iconSlot && <span className="cmds-overflow-menu__item-icon">{iconSlot}</span>}
                        <span className="cmds-overflow-menu__item-text">{children}</span>
                    </Tag>
                </HotKeys>
                {hasDivider && <Divider />}
            </li>
        );
    };
}

export {OverflowMenuItem};
