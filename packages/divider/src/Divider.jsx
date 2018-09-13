import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Divider.scss';

/**
 * A divider is a component that visually separates two elements.
 */
class Divider extends PureComponent {
    static propTypes = {
        /**
         * Specifies amount of spacing above and below the divider.
         */
        spacing: PropTypes.oneOf([
            'small',
            'base',
            'large',
            'x-large',
            '2x-large',
        ]),
    };

    static defaultProps = {
        spacing: '2x-large',
    }

    render() {
        const {spacing} = this.props;

        const spacingTypes = {
            small: 'small',
            base: 'base',
            large: 'large',
            'x-large': 'x-large',
            '2x-large': '2x-large',
        };

        const spacingType = spacingTypes[spacing];

        const classList = classNames({
            'cmds-divider': true,
            [`cmds-divider--spacing-${spacingType}`]: spacingType,
        });

        return (
            <div className={classList} />
        );
    }
}

export {Divider};
