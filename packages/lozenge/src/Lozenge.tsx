import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import './Lozenge.scss';

interface Props {
    children: React.ReactElement<HTMLElement>[] | React.ReactElement<HTMLElement> | JSX.Element | JSX.Element[] | string;
    className?: string;
}

/**
 * The lozenge is a component that highlights an item’s status.
 */

class Lozenge extends PureComponent<Props> {
    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Allows the user to extend the classes of the lozenge.
         */
        className: PropTypes.string
    };

    render() {
        const {children, className} = this.props;

        const classList = classNames(
            {
                'cmds-lozenge': true
            },
            className
        );

        return <span className={classList}>{children}</span>;
    }
}

export {Lozenge};
