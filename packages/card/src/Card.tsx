import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {OverflowIcon} from '@cmds/icon';
import {Spinner} from '@cmds/spinner';
import {CardThumbnailIcon} from './CardThumbnailIcon';
import {Choice} from '@cmds/choice';
import './Card.scss';

interface CardActionsData {
    id: string;
    name: string;
    href?: string;
    onClick?: () => void;
    isDestructiveAction?: boolean;
    iconSlot?: React.ReactNode | React.ReactNode[];
}

interface CardState {
    isCardSelected: boolean;
}

interface CardProps {
    actions?: CardActionsData[];
    children?: React.ReactNode | React.ReactNode[];
    href: string;
    iconSlot?: React.ReactNode | React.ReactNode[];
    id: string;
    isActive?: boolean;
    isActionsHidden?: boolean;
    isLoading?: boolean;
    isSelectable?: boolean;
    isSelectableVisible?: boolean;
    isSelected?: boolean;
    label?: string;
    onSelect?: () => void;
    subtitle?: React.ReactNode | React.ReactNode[];
    thumbnailSlot?: React.ReactNode | React.ReactNode[];
    thumbnailUrl?: string;
    title: string;
}

class Card extends PureComponent<CardProps, CardState> {
    constructor(props: CardProps) {
        super(props);

        this.state = {
            isCardSelected: false,
        }
    }

    componentDidMount() {
        this.setState(() => {
            return {
                isCardSelected: false,
            }
        });
    }

    static propTypes = {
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
         * A `href` value for the location the component links to.
         */
        href: PropTypes.string.isRequired,
        /**
         * Allows you to add an icon to the bottom left of the component.
         */
        iconSlot: PropTypes.node,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string,
        /**
         * Signals if the component is in a loading state.
         */
        isLoading: PropTypes.bool,
        /**
         * Signals if the component is in an active state.
         */
        isActive: PropTypes.bool,
        /**
         * Signals if the component’s actions are hidden.
         */
        isActionsHidden: PropTypes.bool,
        /**
         * Signals if the component has the ability to be selected. Selectable checkboxes will appear on hover. `onSelect` must be applied.
         */
        isSelectable: PropTypes.bool,
        /**
         * Signals if the selectable checkboxes are visible.
         */
        isSelectableVisible: PropTypes.bool,
        /**
         * Signals if the component is selected. Controls the checkbox. `isSelectable` should also be true.
         */
        isSelected: PropTypes.bool,
        /**
         * Descriptive label for the component. `isSelectable` should also be true.
         */
        label: PropTypes.string,
        /**
         * Function to pass to the component. `isSelectable` should also be true.
         */
        onSelect: PropTypes.func,
        /**
         * A subtitle that appears under the title.
         */
        subtitle: PropTypes.node,
        /**
         * A thumbnail image for the component, e.g. as an `img` tag or a component importing an SVG. Will override `thumbnailUrl`.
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
    };

    toggleSelectCard = (onSelect: any) => () => {
        this.setState(() => {
            return {
                isCardSelected: !this.state.isCardSelected,
            }
        });
        onSelect();
    }

    render() {
        const {
            actions,
            children,
            href,
            iconSlot,
            id,
            isActionsHidden,
            isActive,
            isLoading,
            isSelected,
            isSelectable,
            isSelectableVisible,
            label,
            onSelect,
            subtitle,
            thumbnailSlot,
            thumbnailUrl,
            title,
        } = this.props;

        const {isCardSelected} = this.state;

        const hasThumbnailOrThumbnailUrl = thumbnailSlot || (thumbnailUrl !== undefined);

        const hasActionsOrIcons = actions || iconSlot;

        const classList = classNames(
            {
                'cmds-card': true,
                [`qa-card-${id}`]: true,
                'is-active': isActive,
                'is-selectable': isSelectable,
                'is-selectable--visible': isSelectableVisible === true || this.state.isCardSelected,
                'is-selectable--hidden': isSelectableVisible === false,
                'is-selected': isSelected || this.state.isCardSelected,
            }
        );

        return (
            <div className={classList}>
                {(isSelectable && onSelect) && (
                    <Choice
                        id={`card-choice-${id}`}
                        type="checkbox"
                        checked={isSelected}
                        disabled={isSelectableVisible === false} // disallow keyboard access to component
                        hideLabel={true}
                        name="selectable-cards"
                        label={label}
                        onChange={this.toggleSelectCard(onSelect)}
                    />
                )}
                {hasThumbnailOrThumbnailUrl && (
                    <div
                        className={classNames({
                        'cmds-card__thumbnail': true,
                        'is-loading': isLoading,
                    })}>
                        <a
                            className="cmds-card__thumbnail-link"
                            href={href}
                        >
                            {isLoading ? (
                                <CardThumbnailIcon>
                                    <Spinner />
                                </CardThumbnailIcon>
                            ) : (
                                <React.Fragment>
                                    {thumbnailSlot ? thumbnailSlot : (
                                        <img
                                            alt={`Thumbnail preview for ${title}`}
                                            src={thumbnailUrl}
                                        />
                                    )}
                                </React.Fragment>
                            )}
                        </a>
                    </div>
                )}
                <div className="cmds-card__content">
                    <h2 className="cmds-title cmds-g-break-word">
                        <a
                            className="cmds-card__title-link cmds-g-line-clamp"
                            href={href}
                            title={`${title}`}
                        >
                            {title}
                        </a>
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
                            (!isActionsHidden && !this.state.isCardSelected) ? (
                                <div className="cmds-card__overflow-actions-menu">
                                    <OverflowMenu
                                        id={id}
                                        position="bottom-left"
                                    >
                                        {actions.map((actionItem, index) => (
                                            <OverflowMenuItem
                                                key={`${id}-menu-item-${index}`}
                                                isDestructiveAction={actionItem.isDestructiveAction}
                                                href={actionItem.href}
                                                onClick={actionItem.onClick}
                                                id={actionItem.id}
                                                iconSlot={actionItem.iconSlot}
                                            >
                                                {actionItem.name}
                                            </OverflowMenuItem>
                                        ))}
                                    </OverflowMenu>
                                </div>
                            ) : (
                                <div className="cmds-card__actions-hidden"></div>
                            )
                        )}
                    </div>
                )}
            </div>
        )
    }
};

export {Card};
