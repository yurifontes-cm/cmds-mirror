import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import './Lozenge.scss';

interface Props {
    appearance?: 'light' | 'dark';
    children: React.ReactNode | React.ReactNode[];
    theme?: {
        color: string;
        backgroundColor: string;
    }
    isUppercase?: boolean;
    version?: 'legacy' | 'current' | 'next';
}

class Lozenge extends PureComponent<Props> {
    static propTypes = {
        /**
         * Applies styling to the component.
         */
        appearance: PropTypes.oneOf(['light', 'dark']),
        /**
         * Allows you to set the theme for background and text color.
         */
        theme: PropTypes.shape({
            color: PropTypes.string,
            backgroundColor: PropTypes.string,
        }),
        /**
         * Contents of the Lozenge.
         */
        children: PropTypes.node.isRequired,
        /**
         * Specifies if the component’s text is uppercase.
         */
        isUppercase: PropTypes.bool,
        /**
         * Provides a way to manage visual breaking changes.
         */
        version: PropTypes.oneOf(['legacy', 'current', 'next']),
    };

    static defaultProps = {
        appearance: 'light',
        isUppercase: true,
        version: 'current',
    };

    render() {
        const {appearance, children, theme = {}, isUppercase, version} = this.props;

        const classList = classNames(
            {
                'cmds-lozenge': true,
                [`cmds-lozenge--version-${version}`]: true,
                [`cmds-lozenge--${appearance}`]: appearance,
                [`cmds-lozenge--uppercase`]: isUppercase,
            },
        );

        return (<span
            style={{...theme}} className={classList}>{children}</span>);
    }
}

export {Lozenge};
