import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Spacing.scss';

interface Props {
    size: 'tiny' | 'small' | 'base' | 'large' | 'x-large';
    type: 'inside' | 'inside-horizontal' | 'inside-vertical' | 'outside' | 'children';
}

/**
 * Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its
 * children.
 */
class Spacing extends PureComponent<Props> {
    static propTypes = {
        /**
         * Size of spacing. There are five available options.
         */
        size: PropTypes.oneOf([
            'tiny',
            'small',
            'base',
            'large',
            'x-large',
        ]),
        /**
         * Specifies if spacing is applied inside or outside of content, or use `children` to apply outside spacing to the children.
         * `outside` only applies to the bottom of the content itself.
         */
        type: PropTypes.oneOf([
            'inside',
            'inside-horizontal',
            'inside-vertical',
            'outside',
            'children',
        ]),
    };

    static defaultProps = {
        size: 'base',
        type: 'inside',
    }

    render() {
        const {
            children,
            size,
            type,
        } = this.props;

        const classList = classNames(
            {
                [`cmds-spacing--${type}-${size}`]: true,
            }
        );

        return (
            <div className={classList}>
                {children}
            </div>
        );
    }
}

export {Spacing};
