import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import './Lozenge.scss';

interface Props {
    appearance?: 'light' | 'dark';
    children: React.ReactNode | React.ReactNode[];
}

class Lozenge extends PureComponent<Props> {
    static propTypes = {
        /**
         * Specifies appearance of the component.
         */
        appearance: PropTypes.oneOf(['light', 'dark']),
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
    };

    static defaultProps = {
        appearance: 'light',
    };

    render() {
        const {appearance, children} = this.props;

        const classList = classNames(
            {
                'cmds-lozenge': true,
                [`cmds-lozenge--${appearance}`]: appearance,
            },
        );

        return <span className={classList}>{children}</span>;
    }
}

export {Lozenge};
