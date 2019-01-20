import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';

interface Props {
    className?: string;
    children: React.ReactElement<HTMLElement>[] | React.ReactElement<HTMLElement> | JSX.Element | JSX.Element[] | string;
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
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Alignment of text in a table data cell. The default is **left**.
         */
        textAlign: PropTypes.string,
        /**
         * Vertical alignment of text in a table data cell. The default is **top**.
         */
        verticalAlign: PropTypes.string
    };

    static defaultProps = {
        textAlign: 'left',
        verticalAlign: 'top'
    };

    render() {
        const {children, className, textAlign, verticalAlign, ...props} = this.props;

        const classList = classNames(
            {
                'cmds-td': true,
                [`cmds-td--text-align-${textAlign}`]: true,
                [`cmds-td--vertical-align-${verticalAlign}`]: true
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
