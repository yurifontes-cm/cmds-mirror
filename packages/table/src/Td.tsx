import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';

interface Props {
    className?: string;
    children?: React.ReactNode | React.ReactNode[];
    hasSubtleLink?: boolean;
    textAlign: string;
    verticalAlign: string;
}

/**
 * A table data cell element (`<td>`) that is used to contain all table data within a table body (`<tbody>`) element. Rows of cells are
 * wrapped with the table row element (`<tr>`).
 */

class Td extends PureComponent<Props> {
    static propTypes = {
        /**
         * Contents of the table cell.
         */
        children: PropTypes.node.isRequired,
        /**
         * Allows a CSS class to be applied to the component.
         */
        className: PropTypes.string,
        /**
         * Signals if the component includes a link that needs a subtle appearance.
         */
        hasSubtleLink: PropTypes.bool,
        /**
         * Alignment of text in a table data cell. The default is **left**.
         */
        textAlign: PropTypes.string,
        /**
         * Vertical alignment of text in a table data cell. The default is **top**.
         */
        verticalAlign: PropTypes.string,
    };

    static defaultProps = {
        textAlign: 'left',
        verticalAlign: 'top',
    };

    render() {
        const {children, className, hasSubtleLink, textAlign, verticalAlign, ...props} = this.props;
        const classList = classNames(
            {
                'cmds-td': true,
                'cmds-td--left-padding': textAlign !== 'right',
                'cmds-td--subtle-link': hasSubtleLink,
                [`cmds-td--text-align-${textAlign}`]: true,
                [`cmds-td--vertical-align-${verticalAlign}`]: true,
            },
            className
        );

        return (
            <td className={classList} {...props}>
                {children}
            </td>
        );
    }
}

export {Td};
