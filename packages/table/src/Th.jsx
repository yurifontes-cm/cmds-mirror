import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';

/**
 * A table header cell element (`<th>`) that is used to clearly describe a column within a table header element (`<thead>`).
 */

class Th extends PureComponent {
    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Alignment of text in a table header cell. The default is **center**.
         */
        textAlign: PropTypes.string,
        /**
         * The unit of `widthValue`.
         */
        widthUnit: PropTypes.oneOf([
            '%',
            'px',
            'rem',
        ]),
        /**
         * A fixed width for the table cell. Use `widthUnit` to specify the unit.
         */
        widthValue: PropTypes.number,
        /**
         * Vertical alignment of text in a table header cell. The default is **top**.
         */
        verticalAlign: PropTypes.string,
    };

    static defaultProps = {
        textAlign: 'center',
        verticalAlign: 'top',
    }

    render() {
        const {
            children,
            className,
            textAlign,
            widthUnit,
            widthValue,
            verticalAlign,
            ...props
        } = this.props;

        const classList = classNames({
            'cmds-th': true,
            [`cmds-th--text-align-${textAlign}`]: true,
            [`cmds-th--vertical-align-${verticalAlign}`]: true,
        }, className);

        const cellWidth = {
            width: `${widthValue}` + `${widthUnit}`
        };

        return (
            <th
                className={classList}
                scope="col"
                style={cellWidth}
                {...props}
            >
                {children}
            </th>
        );
    }
}

export {Th};
