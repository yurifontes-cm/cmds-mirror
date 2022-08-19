import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {CloseIcon} from '@cmds/icon';
import {IconButton} from '@cmds/button';
import './Box.scss';

type Appearance = 'dark' | 'light';

type Sizes = 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'none';

interface Props {
    /**
     * Adds styling to the box.
     */
    appearance: Appearance;
    /**
     * Contents of the Box.
     */
    children: React.ReactNode | React.ReactNode[];
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * A hook to fire when the close button is clicked. To be set in the parent component.
     * The close button will only appear if this is specified.
     */
    onClose?: () => void;
    /**
     * Adds spacing to the inside of the component, on all four sides.
     */
    spacing?: Sizes;
    /**
     * Adds spacing to the inside of the component, on the top.
     */
    bottomSpacing?: Sizes;
    /**
     * Adds spacing to the inside of the component, on the right.
     */
    topSpacing?: Sizes;
    /**
     * Adds spacing to the inside of the component, on the bottom.
     */
    leftSpacing?: Sizes;
    /**
     * Adds spacing to the inside of the component, on the left.
     */
    rightSpacing?: Sizes;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

class Box extends PureComponent<Props, {}> {
    static defaultProps = {
        appearance: 'light',
        version: 'current',
    };

    render() {
        const {
            appearance,
            children,
            id,
            onClose,
            spacing,
            bottomSpacing,
            topSpacing,
            leftSpacing,
            rightSpacing,
            qaOverride,
            version,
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
            },
        );

        return (
            <div className={classList}>
                {children}
                {onClose && (
                    <div className="cmds-box__close">
                        <IconButton
                            id={`box-close-${id}`}
                            appearance="simple"
                            onClick={onClose}
                            iconTitle="Close box"
                        >
                            <CloseIcon size="small" />
                        </IconButton>
                    </div>
                )}
            </div>
        );
    }
}

export {Box};
