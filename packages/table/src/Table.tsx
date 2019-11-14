import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import './Table.scss';

interface Props {
    appearance?: 'data-table';
    children: React.ReactNode | React.ReactNode[];
    className?: string;
}

class Table extends PureComponent<Props> {
    static propTypes = {
        /**
         * Child elements: only `<thead>` and `<tbody>` are permitted as direct children.
         */
        children: PropTypes.node.isRequired,
        /**
         * Adds styling to the component.
         */
        appearance: PropTypes.oneOf(['data-table']),
    };

    render() {
        const {
            appearance,
            children,
            className
        } = this.props;

        const classList = classNames(
            {
                'cmds-table': true,
                [`cmds-table--${appearance}`]: appearance,
            },
            className
        );

        return <table className={classList}>{children}</table>;
    }
}

export {Table};
