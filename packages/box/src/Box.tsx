import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {CloseButton} from '@cmds/close-button';
import './Box.scss';

type Appearance = 'dark' | 'light';

type Sizes = 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'none';

interface Props {
    appearance: Appearance;
    children: React.ReactNode | React.ReactNode[];
    onClose?: () => void;
    spacing?: Sizes;
    bottomSpacing?: Sizes;
    topSpacing?: Sizes;
    leftSpacing?: Sizes;
    rightSpacing?: Sizes;
    qaOverride?: string;
    version?: 'legacy' | 'current' | 'next';
    theme?: 'lighttheme' | 'darktheme';
}

class Box extends PureComponent<Props, {}> {
    static propTypes = {
        /**
         * Adds styling to the box.
         */
        appearance: PropTypes.oneOf(['dark', 'light']),
        /**
         * Contents of the Box.
         */
        children: PropTypes.node.isRequired,
        /**
         * A hook to fire when the close button is clicked. To be set in the parent component.
         * The close button will only appear if this is specified.
         */
        onClose: PropTypes.func,
        /**
         * Adds spacing to the inside of the component, on all four sides.
         */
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
        /**
         * Adds spacing to the inside of the component, on the top.
         */
        topSpacing: PropTypes.oneOf([
            'tiny',
            'small',
            'base',
            'medium',
            'large',
            'x-large',
            'xx-large',
            'none',
        ]),
        /**
         * Adds spacing to the inside of the component, on the right.
         */
        rightSpacing: PropTypes.oneOf([
            'tiny',
            'small',
            'base',
            'medium',
            'large',
            'x-large',
            'xx-large',
            'none',
        ]),
        /**
         * Adds spacing to the inside of the component, on the bottom.
         */
        bottomSpacing: PropTypes.oneOf([
            'tiny',
            'small',
            'base',
            'medium',
            'large',
            'x-large',
            'xx-large',
            'none',
        ]),
        /**
         * Adds spacing to the inside of the component, on the left.
         */
        leftSpacing: PropTypes.oneOf([
            'tiny',
            'small',
            'base',
            'medium',
            'large',
            'x-large',
            'xx-large',
            'none',
        ]),
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
         */
        qaOverride: PropTypes.string,
        /**
         * Provides a way to manage visual breaking changes.
         */
        version: PropTypes.oneOf(['legacy', 'current', 'next']),
        /**
         * Sets the theme for the component.
         */ 
        theme: PropTypes.oneOf(['lighttheme', 'darktheme']),
    };

    static defaultProps = {
        appearance: 'light',
        version: 'current',
    };

    render() {
        const {
            appearance,
            children,
            onClose,
            spacing,
            bottomSpacing,
            topSpacing,
            leftSpacing,
            rightSpacing,
            qaOverride,
            version,
            theme,
        } = this.props;

        const appearanceTypes = {
            light: 'light',
            dark: 'dark',
        };

        const appearanceType = appearanceTypes[appearance];

        const classList = classNames(
            {
                'cmds-box': true,
                [`cmds-box--version-${version}`]: true,
                [`qa-${qaOverride}`]: qaOverride,
                [`cmds-box--${appearanceType}`]: appearanceType,
                [`cmds-box--spacing-${spacing}`]: spacing,
                [`cmds-box--spacing-top-${topSpacing}`]: topSpacing,
                [`cmds-box--spacing-right-${rightSpacing}`]: rightSpacing,
                [`cmds-box--spacing-bottom-${bottomSpacing}`]: bottomSpacing,
                [`cmds-box--spacing-left-${leftSpacing}`]: leftSpacing,
                [`cmds-box--theme-${theme}`]: theme,
            },
        );

        return (
            <div className={classList}>
                {children}
                {onClose && (
                    <CloseButton ariaLabel="Close the banner" size="small" spacing="wide" onClick={onClose} className="cmds-box__close" />
                )}
            </div>
        );
    }
}

export {Box};
