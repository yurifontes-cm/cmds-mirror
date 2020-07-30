import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import './Lozenge.scss';

interface Props {
    appearance?: 'light' | 'dark';
    children: React.ReactNode | React.ReactNode[];
    isUppercase?: boolean;
}

class Lozenge extends PureComponent<Props> {
    static propTypes = {
        /**
         * Applies styling to the component.
         */
        appearance: PropTypes.oneOf(['light', 'dark']),
        /**
         * Contents of the Lozenge.
         */
        children: PropTypes.node.isRequired,
        /**
         * Specifies if the component’s text is uppercase.
         */
        isUppercase: PropTypes.bool,
    };

    static defaultProps = {
        appearance: 'light',
        isUppercase: true,
    };

    render() {
        const {appearance, children, isUppercase} = this.props;

        const classList = classNames(
            {
                'cmds-lozenge': true,
                [`cmds-lozenge--${appearance}`]: appearance,
                [`cmds-lozenge--uppercase`]: isUppercase,
            },
        );

        return <span className={classList}>{children}</span>;
    }
}

export {Lozenge};
