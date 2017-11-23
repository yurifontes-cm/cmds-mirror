import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import './Table.scss';

class Table extends PureComponent {
    static propTypes = {
        /**
         * Child elements: only a [Table body](/table/body) and a [Table header](/table/header) component.
         */
        children: PropTypes.node.isRequired,
    };

    render() {
        const {
            children,
            className,
        } = this.props;

        const classList = classNames({
            'cmds-table': true,
        }, className);

        return (
            <table
                className={classList}
            >
                {children}
            </table>
        );
    }
}

export {Table};
