import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Box.scss';

import {CloseIcon} from '@cmds/icon';

// eslint-disable-next-line max-len
const closeSVGPath =
    // eslint-disable-next-line max-len
    'M12 10.586L6.707 5.293a1 1 0 0 0-1.414 1.414L10.586 12l-5.293 5.293a1 1 0 0 0 1.414 1.414L12 13.414l5.293 5.293a1 1 0 0 0 1.414-1.414L13.414 12l5.293-5.293a1 1 0 1 0-1.414-1.414L12 10.586z';

type Appearance = 'dark' | 'light';

type Sizes = 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'none';

interface Props {
    appearance: Appearance;
    children: React.ReactNode | React.ReactNode[];
    onClose?: () => void;
    toggleActive?: () => void;
    spacing?: Sizes;
    bottomSpacing?: Sizes;
    topSpacing?: Sizes;
    leftSpacing?: Sizes;
    rightSpacing?: Sizes;
    qaOverride?: string;
}

class Box extends PureComponent<Props, {}> {
    static propTypes = {
        /**
         * Adds styling to the box.
         */
        appearance: PropTypes.oneOf(['dark', 'light']),
        /**
         * Child elements.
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
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
         */
        qaOverride: PropTypes.string,
    };

    static defaultProps = {
        appearance: 'light',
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
        } = this.props;

        const appearanceTypes = {
            light: 'light',
            dark: 'dark',
        };

        const appearanceType = appearanceTypes[appearance];

        const classList = classNames(
            {
                'cmds-box': true,
                [`qa-${qaOverride}`]: qaOverride,
                [`cmds-box--${appearanceType}`]: appearanceType,
                [`cmds-box--spacing-${spacing}`]: spacing,
                [`cmds-box--spacing-top-${topSpacing}`]: topSpacing,
                [`cmds-box--spacing-right-${rightSpacing}`]: rightSpacing,
                [`cmds-box--spacing-bottom-${bottomSpacing}`]: bottomSpacing,
                [`cmds-box--spacing-left-${leftSpacing}`]: leftSpacing,
            },
        );

        return (
            <div className={classList}>
                {children}
                {onClose && (
                    <button aria-label="Close the banner" className="cmds-box__close" onClick={onClose}>
                        <CloseIcon size="16" />
                    </button>
                )}
            </div>
        );
    }
}

export {Box};
