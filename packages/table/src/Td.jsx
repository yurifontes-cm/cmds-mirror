import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';

class Td extends PureComponent {
    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Alignment of text in a table data cell. The default is **left**.
         */
        textAlign: PropTypes.bool,
        /**
         * Vertical alignment of text in a table data cell. The default is **top**.
         */
        verticalAlign: PropTypes.bool,
    };

    render() {
        const {
            children,
            className,
            textAlign = 'left',
            verticalAlign = 'top',
            ...props
        } = this.props;

        const classList = classNames({
            'cmds-td': true,
            [`cmds-td--text-align-${textAlign}`]: true,
            [`cmds-td--vertical-align-${verticalAlign}`]: true,
        }, className);

        return (
            <td
                className={classList}
                {...props}
            >
                {children}
            </td>
        );
    }
}

export {Td};
