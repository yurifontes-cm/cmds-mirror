import React, {PureComponent} from 'react';
import {DarkModeContext} from '@cmds/dark-mode-provider';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {Spinner} from '@cmds/spinner';
import {CardThumbnailIcon} from './CardThumbnailIcon';
import {Choice} from '@cmds/choice';
import {StarIcon} from '@cmds/icon';
import './Card.scss';

interface CardActionsData {
    id: string;
    name: string;
    href?: string;
    onClick?: () => void;
    isDestructiveAction?: boolean;
    iconSlot?: React.ReactNode | React.ReactNode[];
}

interface CardProps {
    aboveTitleSlot?: React.ReactNode | React.ReactNode[];
    actions?: CardActionsData[];
    children?: React.ReactNode | React.ReactNode[];
    customActionSlot?: React.ReactNode;
    defaultMenuPosition?: 'bottom-left' | 'top-left' | 'top-right',
    href: string;
    id: string;
    isCustomActionsAlwaysVisible?: boolean;
    isActive?: boolean;
    isActionsHidden?: boolean;
    isFavoriteEnabled?: boolean;
    isFavorited?: boolean;
    isHighlighted?: boolean;
    isLoading?: boolean;
    isSelectable?: boolean;
    isSelectableVisible?: boolean;
    isSelected?: boolean;
    label?: string;
    layout?: 'default' | 'gallery' | 'full-width';
    onFavorite?: (event?: React.FormEvent<HTMLInputElement> | React.MouseEvent) => void;
    onSelect?: (event?: React.FormEvent<HTMLInputElement> | React.MouseEvent) => void;
    subtitle?: React.ReactNode | React.ReactNode[];
    thumbnailSize?: 'small' | 'medium' | 'large';
    thumbnailSlot?: React.ReactNode | React.ReactNode[];
    thumbnailUrl?: string;
    title: string;
    titleContent?: React.ReactNode;
    titleIcon?: React.ReactNode | React.ReactNode[];
    qaOverride?: string;
    version?: 'legacy' | 'current' | 'next';
}

class Card extends PureComponent<CardProps> {
    static propTypes = {
        /**
         * A relatively-positioned element above the title which can be used to insert content, or when absolutely-positioned content is required outside of the title, such as a tooltip.
         */
        aboveTitleSlot: PropTypes.node,
        /**
         * Supplementary actions, which will automatically display in an Overflow menu on the card.
         */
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
             * A `href` value for the location the action links to.
             */
            href: PropTypes.string,
            /**
             * A function that calls when clicked.
             */
            onClick: PropTypes.func,
            /**
             * Signals if the action is a destructive action and should be highlighted.
             */
            isDestructiveAction: PropTypes.bool,
        }),
        /**
         * Child elements, which serve as supporting text for the component.
         */
        children: PropTypes.node,
        /**
         * Additional actions to the left of the Overflow menu actions supplied by `actions`.
         */
        customActionSlot: PropTypes.node,
         /**
         * Allows customising what direction the overflow menu will open.
         */
        defaultMenuPosition: PropTypes.string,
        /**
         * A `href` value for the location the component links to.
         */
        href: PropTypes.string.isRequired,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string,
        /**
         * Signals if the component is in a loading state.
         *
         * Requirements:
         * - `thumbnailUrl` or `thumbnailSlot` must be defined
         */
        isLoading: PropTypes.bool,
        /**
         * Signals if the component is in an active state.
         */
        isActive: PropTypes.bool,
        /**
         * Signals if the component’s actions are completely hidden from the user.
         *
         * Requirements:
         * - `actions` must be defined
         */
        isActionsHidden: PropTypes.bool,
        /**
         * Signals if the `customActionSlot` is visible at all times. By default, appears on hover only. Will be visible at all times if set to true, or if only `customActionSlot` is supplied without `actions`.
         */
        isCustomActionsAlwaysVisible: PropTypes.bool,
        /**
         * Signals if the component has the ability to be favorited.
         */
        isFavoriteEnabled: PropTypes.bool,
        /**
         * Signals if the component favorite state (star) is on.
         *
         * Requirements:
         * - `isFavoriteEnabled={true}`
         */
        isFavorited: PropTypes.bool,
        /**
         * Signals if the component is highlighted.
         */
        isHighlighted: PropTypes.bool,
        /**
         * Signals if the component has the ability to be selected. Selectable checkboxes will appear on hover.
         *
         * Requirements:
         * - `onSelect` must be defined
         */
        isSelectable: PropTypes.bool,
        /**
         * Signals if the selectable checkboxes are visible.
         *
         * Requirements:
         * - `isSelectable={true}`
         * - `onSelect` must be defined
         */
        isSelectableVisible: PropTypes.bool,
        /**
         * Signals if the component is selected. Controls the checkbox.
         *
         * Requirements:
         * - `isSelectable={true}`
         */
        isSelected: PropTypes.bool,
        /**
         * Descriptive label for the component.
         *
         * Requirements:
         * - `isSelectable={true}`
         * - `onSelect` must be defined
         */
        label: PropTypes.string,
        /**
         * Specifies the layout of the component.
         */
        layout: PropTypes.oneOf(['default', 'gallery', 'full-width']),
        /**
         * Function to pass to the component for `isFavoriteEnabled`, which should also be true.
         */
        onFavorite: PropTypes.func,
        /**
         * Function to pass to the component.
         *
         * Requirements:
         * - `isSelectable={true}`
         */
        onSelect: PropTypes.func,
        /**
         * A subtitle that appears under the title.
         */
        subtitle: PropTypes.node,
        /**
         * Specifies the size of the thumbnail image.
         *
         * Requirements:
         * - `layout="default"` or `layout="gallery"`
         */
        thumbnailSize: PropTypes.oneOf(['small', 'medium', 'large']),
        /**
         * A thumbnail image or substitute message for the component, e.g. as an `img` tag with `srcset` support, a component importing an SVG, or a message in a `p`. Will override `thumbnailUrl`.
         */
        thumbnailSlot: PropTypes.node,
        /**
         * A thumbnail image URL for the component.
         */
        thumbnailUrl: PropTypes.string,
        /**
         * A title for the component. Required so that a full title is supplied to the anchor tag.
         */
        title: PropTypes.string.isRequired,
        /**
         * Title content allows us to pass elements into the title rendering. Allows (`wbr`, `em`, `span`, `strong`).
         */
        titleContent: PropTypes.node,
        /**
         * An icon that appears inline before the component’s title.
         */
        titleIcon: PropTypes.node,
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
         */
        qaOverride: PropTypes.string,
        /**
         * Provides a way to manage visual breaking changes.
         */
        version: PropTypes.oneOf(['legacy', 'current', 'next']),
    };

    static contextType = DarkModeContext;
    context!: React.ContextType<typeof DarkModeContext>;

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
            layout = 'default',
            onFavorite,
            onSelect,
            subtitle,
            thumbnailSize = 'small',
            thumbnailSlot,
            thumbnailUrl,
            title,
            titleContent,
            titleIcon,
            qaOverride,
            version = 'current',
        } = this.props;

        const {theme} = this.context;

        const hasThumbnailOrThumbnailUrl = thumbnailSlot || thumbnailUrl !== undefined;

        const hasActionsOrFavorite = actions || isFavoriteEnabled || customActionSlot;

        const classList = classNames({
            'cmds-card': true,
            [`cmds-card--theme-${theme}`]: theme,
            [`cmds-card--version-${version}`]: true,
            [`cmds-card--layout-${layout}`]: layout,
            [`cmds-card--thumbnail-size-${thumbnailSize}`]: thumbnailSize,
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

        const showLinkedTitle = () => (
            <a
                className={classNames({
                    'cmds-card__title-link': true,
                    'cmds-g-line-clamp': thumbnailSize !== 'large',
                    'cmds-g-single-line-clamp': thumbnailSize === 'large',
                })}
                href={href}
                title={`${title}`}
            >
                {titleIcon && (
                    <div className="cmds-card__title-icon">
                        <div className="cmds-card__title-icon-inner">{titleIcon}</div>
                    </div>
                )}
                <span className="cmds-card__title-display">{titleContent || title}</span>
            </a>
        );

        const showTextTitle = () => (
            <span
                className={classNames({
                    'cmds-g-line-clamp': thumbnailSize !== 'large',
                    'cmds-g-single-line-clamp': thumbnailSize === 'large',
                })}
            >
                {titleIcon && (
                    <div className="cmds-card__title-icon">
                        <div className="cmds-card__title-icon-inner">{titleIcon}</div>
                    </div>
                )}
                <span className="cmds-card__title-display">{titleContent || title}</span>
            </span>
        );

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
                        <a className="cmds-card__thumbnail-link" href={href}>
                            {isLoading ? (
                                <CardThumbnailIcon>
                                    <Spinner />
                                </CardThumbnailIcon>
                            ) : (
                                <React.Fragment>
                                    {thumbnailSlot ? (
                                        <div className="cmds-card__thumbnail-slot">{thumbnailSlot}</div>
                                    ) : (
                                        <img alt={`Thumbnail preview for ${title}`} src={thumbnailUrl} />
                                    )}
                                </React.Fragment>
                            )}
                        </a>
                    </div>
                )}
                <div className="cmds-card__content">
                    {aboveTitleSlot && (
                        <div className="cmds-card__above-title-slot">
                            {aboveTitleSlot}
                        </div>
                    )}
                    <h2 className="cmds-card__title cmds-g-break-word">
                        {(layout === 'gallery') ? showTextTitle() : showLinkedTitle()}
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
