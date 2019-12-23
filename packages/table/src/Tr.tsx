import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {Choice} from '@cmds/choice';

interface RowActionsData {
    href?: string;
    id: string;
    name: string;
    onClick?: () => void;
    isDestructiveAction?: boolean;
}

interface TrState {
    isRowSelected: boolean;
}

interface TrProps {
    actions?: RowActionsData[];
    children: React.ReactNode | React.ReactNode[];
    href?: string;
    id: string;
    isActive?: boolean;
    isActionsHidden?: boolean;
    isSelectable?: boolean;
    isSelectableVisible?: boolean;
    isSelected?: boolean;
    label?: string;
    onSelect?: () => void;
}

class Tr extends PureComponent<TrProps, TrState> {
    constructor(props: TrProps) {
        super(props);

        this.state = {
            isRowSelected: false,
        }
    }

    componentDidMount() {
        const {
            isRowSelected,
        } = this.state;

        this.setState(() => {
            return {
                isRowSelected: false,
            }
        });
    }

    static propTypes = {
        /**
         * Supplementary actions, which will automatically display in an Overflow menu on the table row.
         */
        actions: PropTypes.shape({
            /**
             * A `href` value for the location the component links to.
             */
            href: PropTypes.string,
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
            onClick: PropTypes.func,
            /**
             * Signals if the action is a destructive action and should be highlighted.
             */
            isDestructiveAction: PropTypes.bool,
        }),
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * A `href` value for the location the component links to.
         */
        href: PropTypes.string,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * Signals if the component’s actions are hidden. Will apply to `data-table` appearance only.
         */
        isActionsHidden: PropTypes.bool,
        /**
         * Signals if the component is in an active state. Will apply to `data-table` appearance only.
         */
        isActive: PropTypes.bool,
        /**
         * Signals if the component has the ability to be selected. Selectable checkboxes will appear on hover. `onSelect` must be applied. Will apply to `data-table` appearance only.
         */
        isSelectable: PropTypes.bool,
        /**
         * Signals if the selectable checkboxes are visible. Will apply to `data-table` appearance only.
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
    }

    static defaultProps = {
        isSelectable: false,
    }

    toggleSelectRow = (onSelect: any) => () => {
        this.setState(() => {
            return {
                isRowSelected: !this.state.isRowSelected,
            }
        });
        onSelect();
    }

    render() {
        const {
            actions,
            children,
            href,
            isActionsHidden,
            isSelectable,
            isSelectableVisible,
            isSelected,
            id,
            isActive,
            label,
            onSelect,
            ...props
        } = this.props;

        const {isRowSelected} = this.state;

        return (
            <tr
                className={classNames(
                    {
                        'cmds-tr': true,
                        'is-active': isActive,
                        'is-selectable': isSelectable,
                        'is-selectable--visible': isSelectableVisible === true || this.state.isRowSelected === true,
                        'is-selectable--hidden': isSelectableVisible === false,
                        'is-selected': isSelected || this.state.isRowSelected === true,
                    }
                )}
            >
                {(isSelectable && onSelect) && (
                    <td className="cmds-td">
                        <Choice
                            id={`tr-choice-${id}`}
                            type="checkbox"
                            checked={isSelected}
                            disabled={isSelectableVisible === false} // disallow keyboard access to component
                            hideLabel={true}
                            name="selectable-table"
                            label={label}
                            onChange={this.toggleSelectRow(onSelect)}
                        />
                    </td>
                )}
                {React.Children.toArray(children).map((tableCell: any, index: number) => {
                    const {hasSubtleLink, textAlign, verticalAlign} = tableCell.props;

                    const cellContent = tableCell.props.children;
                    const hasRowHref = href && index === 0;

                    const classList = classNames(
                        {
                            'cmds-td': true,
                            'cmds-td--left-padding': textAlign !== 'right',
                            'cmds-td--subtle-link': hasSubtleLink,
                            [`cmds-td--text-align-${textAlign}`]: true,
                            [`cmds-td--vertical-align-${verticalAlign}`]: true,
                        }
                    );

                    if (hasRowHref) {
                        return (
                            <td className={classList}>
                                <a href={href}>{cellContent}</a>
                            </td>
                        )
                    }

                    return (
                        <td className={classList}>
                            {cellContent}
                        </td>
                    )

                })}
                {actions && (
                    <td className="cmds-td cmds-td--actions cmds-td--vertical-align-middle">
                        {(!isActionsHidden && !this.state.isRowSelected) ? (
                            <div className="cmds-td__overflow-actions-menu">
                                <OverflowMenu
                                    id={`tr-${id}`}
                                    position="bottom-left"
                                >
                                    {actions.map((actionItem, index) => (
                                        <OverflowMenuItem
                                            key={`${id}-menu-item-${index}`}
                                            isDestructiveAction={actionItem.isDestructiveAction}
                                            href={actionItem.href}
                                            onClick={actionItem.onClick}
                                            id={actionItem.id}
                                        >
                                            {actionItem.name}
                                        </OverflowMenuItem>
                                    ))}
                                </OverflowMenu>
                            </div>
                        ) : (
                            <div className="cmds-td__actions-hidden"></div>
                        )}
                    </td>
                )}
            </tr>
        );
    }
}

export {Tr};
