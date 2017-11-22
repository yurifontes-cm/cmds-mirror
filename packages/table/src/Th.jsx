import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';

class Th extends PureComponent {
    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Alignment of text in a table header cell. The default is **center**.
         */
        textAlign: PropTypes.bool,
        /**
         * Vertical alignment of text in a table header cell. The default is **top**.
         */
        verticalAlign: PropTypes.bool,
    }

    render() {
        const {
            children,
            className,
            textAlign = 'center',
            verticalAlign = 'top',
            ...props
        } = this.props;

        const classList = classNames({
            'cmds-th': true,
            [`cmds-th--text-align-${textAlign}`]: true,
            [`cmds-th--vertical-align-${verticalAlign}`]: true,
        }, className);

        const classListInner = classNames({
            'cmds-th__inner': true,
        }, className);

        return (
            <th
                className={classList}
                scope="col"
                {...props}
            >
                <div
                    className={classListInner}
                >
                    {children}
                </div>
            </th>
        );
    }
}

export {Th};
