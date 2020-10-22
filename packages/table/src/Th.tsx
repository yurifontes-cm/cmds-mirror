import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';

interface Props {
    className?: string;
    cellSpacing?: 'none';
    children?: React.ReactNode | React.ReactNode[];
    minWidth?: string;
    stickyOffset: number;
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
         * Contents of the table header.
         */
        children: PropTypes.node.isRequired,
        /**
         * Allows a CSS class to be applied to the component.
         */
        className: PropTypes.string,
        /**
         * Allows you to set the minimum width of the column.
         */
        minWidth: PropTypes.string,
        /**
         * Applies a pixel value offset for the Table header, applied at the top of the header. For use with sticky table headers.
         */
        stickyOffset: PropTypes.number,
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
        stickyOffset: 0,
        textAlign: 'center',
        verticalAlign: 'top',
    };

    render() {
        const {
            cellSpacing,
            children,
            className,
            minWidth = 'auto',
            stickyOffset,
            textAlign,
            verticalAlign,
            width,
            ...props
        } = this.props;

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

        const cellStyle = {
            top: `${stickyOffset}px`,
            minWidth,
            width: `${width}`,
        };

        return (
            <th className={classList} scope="col" style={cellStyle} {...props}>
                <div className={innerClassList}>
                    {children}
                </div>
                <span className="cmds-th__border-bottom"></span>
            </th>
        );
    }
}

export {Th};
