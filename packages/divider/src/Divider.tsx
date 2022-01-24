import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Divider.scss';

interface Props {
    /**
     * Specifies amount of spacing above and below the Divider.
     */
    spacing: 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'none';
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

interface SpacingDictionary {
    [key: string]: string;
}
// need to make typescript understand a default prop

class Divider extends PureComponent<Props> {
    static propTypes = {
        spacing: PropTypes.oneOf([
            'tiny',
            'small',
            'base',
            'medium',
            'large',
            'x-large',
            'xx-large',
            'none',
        ]),
    };

    static defaultProps = {
        spacing: 'none',
        version: 'current',
    };

    render() {
        const {spacing, version} = this.props;

        const spacingTypes: SpacingDictionary = {
            tiny: 'tiny',
            small: 'small',
            base: 'base',
            medium: 'medium',
            large: 'large',
            'x-large': 'x-large',
            'xx-large': 'xx-large',
            none: 'none',
        };

        const spacingType = spacingTypes[spacing];

        const classList = classNames({
            'cmds-divider': true,
            [`cmds-divider--version-${version}`]: true,
            [`cmds-divider--spacing-${spacingType}`]: spacingType,
        });

        return <div className={classList} />;
    }
}

export {Divider};
