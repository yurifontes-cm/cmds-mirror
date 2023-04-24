import React from 'react';
import classNames from 'classnames';
import {CardActionsData} from './CardActionsDataType';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {Spinner} from '@cmds/spinner';
import {CardThumbnailIcon} from './CardThumbnailIcon';
import './BaseCard.scss';

interface BaseCardProps {
    /**
     * Open slot for buttons or other actions. Will appear at the bottom of the card, after all content.
     */
    actionSlot?: React.ReactNode | React.ReactNode[];
    /**
     * The contents of the card that appear below the thumbnail.
     */
    children?: React.ReactNode | React.ReactNode[];
    /**
     * Allows a CSS class to be applied to the component.
     */
    className?: string;
    /**
     * A `href` value for the location the thumbnail links to. Will not render a link if not provided.
     */
    href?: string;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Signals if the component is in a loading state.
     *
     * Requirements:
     * - `thumbnailUrl` or `thumbnailSlot` must be defined
     */
    isLoading?: boolean;
    /**
     * Descriptive label for the component. Used for thumbnail `alt` text, if `thumbnailUrl` is used.
     */
    label?: string;
    /**
     * A thumbnail image or substitute message for the component, e.g. as an `img` tag with `srcset` support, a component importing an SVG, or a message in a `p`. Will override `thumbnailUrl`.
     */
    thumbnailSlot?: React.ReactNode | React.ReactNode[];
    /**
     * A thumbnail image URL for the component.
     */
    thumbnailUrl?: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

const BaseCard = ({
    actionSlot,
    children,
    className,
    href,
    id,
    isLoading,
    label,
    thumbnailSlot,
    thumbnailUrl,
    qaOverride,
} : BaseCardProps) => {
    const hasThumbnail = thumbnailSlot || thumbnailUrl !== undefined;

    const classList = classNames({
        'cmds-base-card': true,
        [`qa-base-card-${id}`]: id && !qaOverride,
        [`qa-${qaOverride}`]: qaOverride,
    }, className);

    const showLoadingState = (
        <CardThumbnailIcon>
            <Spinner />
        </CardThumbnailIcon>
    );

    const showThumbnail = thumbnailSlot ? (
        <div className="cmds-card__thumbnail-slot">{thumbnailSlot}</div>
    ) : (
        <img alt={`Thumbnail preview for ${label}`} src={thumbnailUrl} />
    );

    const Tag = href ? 'a' : 'div';

    return (
        <div className={classList}>
            {hasThumbnail && (
                <div
                    className={classNames({
                        'cmds-base-card__thumbnail': true,
                        'is-loading': isLoading,
                    })}>
                    <Tag className="cmds-base-card__thumbnail-inner" href={href}>
                        {isLoading ? showLoadingState : showThumbnail}
                    </Tag>
                </div>
            )}
            {children && (
                <div className="cmds-base-card__content">
                    {children}
                </div>
            )}
            {actionSlot && (
                <div className="cmds-base-card__action-slot">
                    {actionSlot}
                </div>
            )}
        </div>
    );
};

export {BaseCard};
