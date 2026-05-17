import React from 'react';
import classNames from 'classnames';
import {Spinner} from '@cmds/spinner';
import {Checkbox as SolarCheckbox} from '@solar/react-checkbox';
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
     * A `href` value for the location the thumbnail links to. Will only render a link if this value is provided.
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
     * Signals if the component is selected. Controls the checkbox.
     */
    isSelected?: boolean;
    /**
     * Descriptive label for the component. Used for thumbnail `alt` text, if `thumbnailUrl` is used.
     */
    label?: string;
    /**
     * Function to pass to the component if it is a selectable card.
     */
    onSelect?: (event?: React.FormEvent<HTMLInputElement> | React.MouseEvent) => void;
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
    isSelected,
    label,
    onSelect,
    thumbnailSlot,
    thumbnailUrl,
    qaOverride,
}: BaseCardProps) => {
    const hasThumbnail = thumbnailSlot || thumbnailUrl !== undefined;

    const classNamePrefix = className?.trim().match(/^\S+/)?.[0] ?? undefined;

    const classList = classNames(
        {
            'cmds-base-card': true,
            'is-selectable': true,
            'is-selectable--visible': true,
            'is-selected': isSelected,
            [`qa-base-card-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        },
        className
    );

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
            {onSelect && (
                <SolarCheckbox
                    className="cmds-card__checkbox"
                    id={`card-choice-${id}`}
                    checked={isSelected}
                    hideLabel={true}
                    name="selectable-cards"
                    label={label as string}
                    onChange={onSelect}
                />
            )}
            {hasThumbnail && (
                <div
                    className={classNames({
                        'cmds-base-card__thumbnail': true,
                        [`${classNamePrefix}__thumbnail`]: className,
                        'is-loading': isLoading,
                    })}>
                    <Tag className="cmds-base-card__thumbnail-inner" href={href}>
                        {isLoading ? showLoadingState : showThumbnail}
                    </Tag>
                </div>
            )}
            {children && (
                <div
                    className={classNames({
                        'cmds-base-card__inner-content': true,
                        [`${classNamePrefix}__inner-content`]: className,
                    })}>
                    {children}
                </div>
            )}
            {actionSlot && (
                <div
                    className={classNames({
                        'cmds-base-card__action-slot': true,
                        [`${classNamePrefix}__action-slot`]: className,
                    })}>
                    {actionSlot}
                </div>
            )}
        </div>
    );
};

export {BaseCard};
