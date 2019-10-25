import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {Box} from '@cmds/box';
import {Button} from '@cmds/button';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {OverflowIcon} from '@cmds/icon';
import {Spinner} from '@cmds/spinner';
import './Card.scss';

interface CardActionsData {
    id: string;
    name: string;
    onClick: () => void;
    isDestructiveAction?: boolean;
}

interface CardProps {
    actions?: CardActionsData[];
    children?: React.ReactNode | React.ReactNode[];
    href: string;
    iconSlot?: React.ReactNode | React.ReactNode[];
    id: string;
    isLoading?: boolean;
    subtitle?: string;
    thumbnailUrl?: string;
    title: string;
}
/**
 * A Card is a flexible container for a collection of actionable items.
 */
class Card extends PureComponent<CardProps> {
    static propTypes = {
        actions: PropTypes.shape({
            /**
             * A unique identifier for the action.
             */
            id: PropTypes.string.isRequired,
            /**
             * The name of the action.
             */
            name: PropTypes.string.isRequired,
            /**
             * A function that calls when clicked.
             */
            onClick: PropTypes.func.isRequired,
        }),
        children: PropTypes.node,
        href: PropTypes.string.isRequired,
        iconSlot: PropTypes.node,
        id: PropTypes.string,
        isLoading: PropTypes.bool,
        subtitle: PropTypes.string,
        title: PropTypes.string,
        thumbnailUrl: PropTypes.string,
    };

    render() {
        const {
            actions,
            children,
            href,
            iconSlot,
            id,
            isLoading,
            subtitle,
            thumbnailUrl,
            title,
        } = this.props;

        const hasActionsOrIcons = actions || iconSlot;

        const truncateTitle = (title: string) => {
            if (title.length >= 44) {
                return title.slice(0, 44);
            } else {
                return title;
            }
        }

        const requiresTruncation = (title: string) => {
            if (title.length >= 43) {
                return true;
            }
        }

        return (
            <Box className="cmds-card">
                {thumbnailUrl !== undefined && (
                    <div className={classNames({
                        'cmds-card__thumbnail': true,
                        'is-loading': isLoading,
                    })}>
                        {isLoading ? (
                            <Spinner />
                        ) : (
                            <a href={href}>
                                <img alt={`Thumbnail preview for ${title}`} src={thumbnailUrl} />
                            </a>
                        )}
                    </div>
                )}
                <div className="cmds-card__content">
                    <h2 className={classNames({
                        'is-truncated': requiresTruncation(title),
                    }, 'cmds-title cmds-g-break-word')}>
                        <a className="cmds-card__title-link" href={href}>{truncateTitle(title)}</a>
                    </h2>
                    {subtitle && (
                        <div className="cmds-card__subtitle">{subtitle}</div>
                    )}
                    {children && (
                        <div className="cmds-card__supporting-text">
                            {children}
                        </div>
                    )}
                </div>
                {hasActionsOrIcons && (
                    <div className="cmds-card__overflow-actions">
                        {iconSlot && (
                            <div className="cmds-card__overflow-actions-trigger">
                                {iconSlot}
                            </div>
                        )}
                        {(actions && actions.length >= 2) && (
                            <div className="cmds-card__overflow-actions-menu">
                                <OverflowMenu
                                    id={id}
                                    position="bottom-left"
                                >
                                    {actions.map((actionItem, index) => (
                                        <OverflowMenuItem
                                            key={`${id}-menu-item-${index}`}
                                            isDestructiveAction={actionItem.isDestructiveAction}
                                        >
                                            {actionItem.name}
                                        </OverflowMenuItem>
                                    ))}
                                </OverflowMenu>
                            </div>
                        )}
                    </div>
                )}
            </Box>
        )
    }
};

export { Card };
