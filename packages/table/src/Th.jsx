import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';

class Th extends PureComponent {
    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
    }

    render() {
        const {
            children,
            className,
            ...props
        } = this.props;

        const classList = classNames({
            'cmds-th': true,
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

export {Th};
