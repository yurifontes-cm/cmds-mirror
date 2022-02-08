import React, {useState} from 'react';
import classNames from 'classnames';
import {ReactClickOutside} from '@cm-utils/react-click-outside';

interface Props {
    /**
     * Allows a CSS class to be applied to the component.
     */
    className?: string;
    /**
     * Set cell spacing. The component has spacing by default; `none` will turn it off.
     */
    cellSpacing?: 'none';
    /**
     * Contents of the table header.
     */
    children?: React.ReactNode | React.ReactNode[];
    /**
     * Allows you to set the minimum width of the column.
     */
    minWidth?: string;
    /**
     * Applies a pixel value offset for the Table header, applied at the top of the header. For use with sticky table headers.
     */
    stickyOffset: number;
    /**
     * Alignment of text in a table header cell.
     */
    textAlign: string;
    /**
     * Vertical alignment of text in a table header cell.
     */
    verticalAlign: string;
    /**
     * A fixed width for the table cell. Will apply to all cells in that column.
     */
    width?: string;
}

/**
 * A table header cell element (`<th>`) that is used to clearly describe a column within a table header element (`<thead>`).
 */
const Th = ({
    cellSpacing,
    children,
    className,
    minWidth = 'auto',
    stickyOffset = 0,
    textAlign = 'center',
    verticalAlign = 'top',
    width,
    ...props
}: Props) => {

    const [isHigherZIndex, setHigherZIndex] = useState(false);

    const classList = classNames(
        {
            'cmds-th': true,
            [`cmds-th--text-align-${textAlign}`]: true,
            [`cmds-th--vertical-align-${verticalAlign}`]: true,
            [`cmds-th--cellspacing-${cellSpacing}`]: cellSpacing,
            'cmds-th--has-higher-z-index': isHigherZIndex,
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
                <ReactClickOutside
                    id="th-click-outside" // probably need real ID
                    callback={() => setHigherZIndex(false)}
                    excludeSelectors={[`c-click-ouside`, `cmds-th__inner`]}
                >
                    <div onClick={() => setHigherZIndex(true)}>
                        {children}
                    </div>
                </ReactClickOutside>
            </div>
            <span className="cmds-th__border-bottom"></span>
        </th>
    );
}


export {Th};
