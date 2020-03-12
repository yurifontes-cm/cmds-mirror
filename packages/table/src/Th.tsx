import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';

interface Props {
    className?: string;
    cellSpacing?: 'none';
    children?: React.ReactNode | React.ReactNode[];
    textAlign: string;
    verticalAlign: string;
    width?: string;
}

/**
 * A table header cell element (`<th>`) that is used to clearly describe a column within a table header element (`<thead>`).
 */

class Th extends PureComponent<Props> {
    static propTypes = {
        /**
         * Set cell spacing. The component has spacing by default; `none` will turn it off.
         */
        cellSpacing: PropTypes.oneOf(['none']),
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Alignment of text in a table header cell. The default is **center**.
         */
        textAlign: PropTypes.string,
        /**
         * Vertical alignment of text in a table header cell. The default is **top**.
         */
        verticalAlign: PropTypes.string,
        /**
         * A fixed width for the table cell. Will apply to all cells in that column.
         */
        width: PropTypes.string,
    };

    static defaultProps = {
        textAlign: 'center',
        verticalAlign: 'top',
    };

    render() {
        const {cellSpacing, children, className, textAlign, verticalAlign, width, ...props} = this.props;

        const classList = classNames(
            {
                'cmds-th': true,
                [`cmds-th--text-align-${textAlign}`]: true,
                [`cmds-th--vertical-align-${verticalAlign}`]: true,
                [`cmds-th--cellspacing-${cellSpacing}`]: cellSpacing,
            },
            className
        );

        const innerClassList = classNames(
            {
                'cmds-th__inner': true,
            }
        )

        const cellWidth = {
            width: `${width}`,
        };

        return (
            <th className={classList} scope="col" style={cellWidth} {...props}>
                <div className={innerClassList}>
                    {children}
                </div>
            </th>
        );
    }
}

export {Th};
