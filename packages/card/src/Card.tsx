import React, {PureComponent} from 'react';
import {CardActionsData} from './CardActionsDataType';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {Spinner} from '@cmds/spinner';
import {CardThumbnailIcon} from './CardThumbnailIcon';
import {Choice} from '@cmds/choice';
import {StarIcon} from '@cmds/icon';
import './Card.scss';

interface CardProps {
    /**
     * A relatively-positioned element above the title which can be used to insert content, or when absolutely-positioned content is required outside of the title, such as a tooltip.
     */
    aboveTitleSlot?: React.ReactNode | React.ReactNode[];
    /**
     * Supplementary actions, which will automatically display in an Overflow menu on the card.
     */
    actions?: CardActionsData[];
    /**
     * Child elements, which serve as supporting text for the component.
     */
    children?: React.ReactNode | React.ReactNode[];
    /**
     * Additional actions to the left of the Overflow menu actions supplied by `actions`.
     */
    customActionSlot?: React.ReactNode;
    /**
     * Allows customising what direction the overflow menu will open.
     */
    defaultMenuPosition?: 'bottom-left' | 'top-left' | 'top-right',
    /**
     * A `href` value for the location the component links to.
     */
    href?: string;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Signals if the `customActionSlot` is visible at all times. By default, appears on hover only. Will be visible at all times if set to true, or if only `customActionSlot` is supplied without `actions`.
     */
    isCustomActionsAlwaysVisible?: boolean;
    /**
     * Signals if the component is in an active state.
     */
    isActive?: boolean;
    /**
     * Signals if the component’s actions are completely hidden from the user.
     *
     * Requirements:
     * - `actions` must be defined
     */
    isActionsHidden?: boolean;
    /**
     * Signals if the component has the ability to be favorited.
     */
    isFavoriteEnabled?: boolean;
    /**
     * Signals if the component favorite state (star) is on.
     *
     * Requirements:
     * - `isFavoriteEnabled={true}`
     */
    isFavorited?: boolean;
    /**
     * Signals if the component is highlighted.
     */
    isHighlighted?: boolean;
    /**
     * Signals if the component is in a loading state.
     *
     * Requirements:
     * - `thumbnailUrl` or `thumbnailSlot` must be defined
     */
    isLoading?: boolean;
    /**
     * Signals if the component has the ability to be selected. Selectable checkboxes will appear on hover.
     *
     * Requirements:
     * - `onSelect` must be defined
     */
    isSelectable?: boolean;
    /**
     * Signals if the selectable checkboxes are visible.
     *
     * Requirements:
     * - `isSelectable={true}`
     * - `onSelect` must be defined
     */
    isSelectableVisible?: boolean;
    /**
     * Signals if the component is selected. Controls the checkbox.
     *
     * Requirements:
     * - `isSelectable={true}`
     */
    isSelected?: boolean;
    /**
     * Signals if the thumbnail is linked.
     */
    isThumbnailLinked?: boolean;
    /**
     * Signals if the title is linked.
     */
    isTitleLinked?: boolean;
    /**
     * Descriptive label for the component.
     *
     * Requirements:
     * - `isSelectable={true}`
     * - `onSelect` must be defined
     */
    label?: string;
    /**
     * Function to pass to the component for `isFavoriteEnabled`, which should also be true.
     */
    onFavorite?: (event?: React.FormEvent<HTMLInputElement> | React.MouseEvent) => void;
    /**
     * Function to pass to the component.
     *
     * Requirements:
     * - `isSelectable={true}`
     */
    onSelect?: (event?: React.FormEvent<HTMLInputElement> | React.MouseEvent) => void;
    /**
     * A subtitle that appears under the title.
     */
    subtitle?: React.ReactNode | React.ReactNode[];
    /**
     * A thumbnail image or substitute message for the component, e.g. as an `img` tag with `srcset` support, a component importing an SVG, or a message in a `p`. Will override `thumbnailUrl`.
     */
    thumbnailSlot?: React.ReactNode | React.ReactNode[];
    /**
     * A thumbnail image URL for the component.
     */
    thumbnailUrl?: string;
    /**
     * A title for the component. Required so that a full title is supplied to the anchor tag or the thumbnail image.
     */
    title: string;
    /**
     * Title content allows us to pass elements into the title rendering. Will override `title`.
     */
    titleContent?: React.ReactNode;
    /**
     * An icon that appears inline before the component’s title.
     */
    titleIcon?: React.ReactNode | React.ReactNode[];
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

class Card extends PureComponent<CardProps> {
    render() {
        const {
            aboveTitleSlot,
            actions,
            children,
            customActionSlot,
            defaultMenuPosition = 'bottom-left',
            href,
            id,
            isActionsHidden,
            isActive,
            isFavoriteEnabled,
            isFavorited,
            isLoading,
            isSelected,
            isSelectable,
            isSelectableVisible,
            isCustomActionsAlwaysVisible,
            isHighlighted,
            label,
            isThumbnailLinked = true,
            isTitleLinked = true,
            onFavorite,
            onSelect,
            subtitle,
            thumbnailSlot,
            thumbnailUrl,
            title,
            titleContent,
            titleIcon,
            qaOverride,
            version = 'current',
        } = this.props;

        const hasThumbnailOrThumbnailUrl = thumbnailSlot || thumbnailUrl !== undefined;

        const hasActionsOrFavorite = actions || isFavoriteEnabled || customActionSlot;

        const classList = classNames({
            'cmds-card': true,
            [`cmds-card--version-${version}`]: true,
            [`qa-card-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
            'is-custom-actions-always-visible': isCustomActionsAlwaysVisible || (!actions && customActionSlot),
            'is-highlighted': isHighlighted,
            'is-active': isActive,
            'is-selectable': isSelectable,
            'is-selectable--visible': isSelectableVisible === true,
            'is-selectable--hidden': isSelectableVisible === false,
            'is-selected': isSelected,
        });

        const showCardTitle = (showCardTitleLink: boolean, showCardTitleIcon: React.ReactNode) => {
            const showTitleIcon = showCardTitleIcon && (
                <div className="cmds-card__title-icon">
                    <div className="cmds-card__title-icon-inner">{showCardTitleIcon}</div>
                </div>
            );

            const showTitleContent = (
                <span className="cmds-card__title-display">{titleContent || title}</span>
            );

            return showCardTitleLink ? (
                <a
                    className="cmds-card__title-link cmds-g-line-clamp"
                    href={href}
                    title={`${title}`}
                >
                    {showTitleIcon}
                    {showTitleContent}
                </a>
            ) : (
                <span className="cmds-g-line-clamp">
                    {showTitleIcon}
                    {showTitleContent}
                </span>
            );
        };

        const showLoadingState = (
            <CardThumbnailIcon>
                <Spinner />
            </CardThumbnailIcon>
        );

        const showThumbnail = thumbnailSlot ? (
            <div className="cmds-card__thumbnail-slot">{thumbnailSlot}</div>
        ) : (
            <img alt={`Thumbnail preview for ${title}`} src={thumbnailUrl} />
        );

        const Tag = isThumbnailLinked ? 'a' : 'div';

        return (
            <div className={classList}>
                {isSelectable && onSelect && (
                    <Choice
                        id={`card-choice-${id}`}
                        type="checkbox"
                        checked={isSelected}
                        disabled={isSelectableVisible === false} // disallow keyboard access to component
                        hideLabel={true}
                        name="selectable-cards"
                        label={label}
                        onChange={onSelect}
                    />
                )}
                {hasThumbnailOrThumbnailUrl && (
                    <div
                        className={classNames({
                            'cmds-card__thumbnail': true,
                            'is-loading': isLoading,
                        })}>
                        <Tag className="cmds-card__thumbnail-inner" href={href}>
                            {isLoading ? showLoadingState : showThumbnail}
                        </Tag>
                    </div>
                )}
                <div className="cmds-card__content">
                    {aboveTitleSlot && (
                        <div className="cmds-card__above-title-slot">
                            {aboveTitleSlot}
                        </div>
                    )}
                    <h2 className="cmds-card__title cmds-g-break-word">
                        {showCardTitle(isTitleLinked!, titleIcon)}
                    </h2>
                    {subtitle && <div className="cmds-card__subtitle">{subtitle}</div>}
                    {children && <div className="cmds-card__supporting-text">{children}</div>}
                </div>
                {hasActionsOrFavorite && (
                    <div className="cmds-card__overflow-actions">
                        {isFavoriteEnabled && (
                            <div className="cmds-card__favorite-wrapper">
                                <input
                                    id={`card-favorite-${id}`}
                                    className="cmds-card__favorite-input"
                                    type="checkbox"
                                    checked={isFavorited}
                                    onChange={onFavorite}
                                />
                                <div className="cmds-card__favorite-styled">
                                    <StarIcon size="16" isActive={isFavorited} />
                                </div>
                                <label
                                    className="cmds-g-visuallyhidden"
                                    htmlFor={`card-favorite-${id}`}
                                >
                                    Favorite {label}
                                </label>
                            </div>
                        )}
                        {
                            <div className="cmds-card__custom-action-slot">
                                {customActionSlot}
                            </div>
                        }
                        {actions &&
                            actions.length >= 0 &&
                            (!isActionsHidden ? (
                                <div className="cmds-card__overflow-actions-menu">
                                    <OverflowMenu id={id} position={defaultMenuPosition}>
                                        {actions.map((actionItem, index) => (
                                            <OverflowMenuItem
                                                key={`${id}-menu-item-${index}`}
                                                isDestructiveAction={actionItem.isDestructiveAction}
                                                href={actionItem.href}
                                                onClick={actionItem.onClick}
                                                id={actionItem.id}
                                                iconSlot={actionItem.iconSlot}>
                                                {actionItem.name}
                                            </OverflowMenuItem>
                                        ))}
                                    </OverflowMenu>
                                </div>
                            ) : (
                                <div className="cmds-card__actions-hidden"></div>
                            ))}
                    </div>
                )}
            </div>
        );
    }
};

export {Card};
