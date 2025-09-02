import React from 'react';
import classNames from 'classnames';
import {CloseIcon} from '@cmds/icon';
import {IconButton} from '@cmds/button';
import './Box.scss';

type Appearance = 'tinted' | 'default';

type Sizes = 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'none';

export interface BoxProps {
    /**
     * Adds styling to the box.
     */
    appearance: Appearance;
    /**
     * Allows customization of the border style.
     */
    borderStyle?: 'primary' | 'secondary';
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
     * Specifies the type of Box.
     */
    type?: 'default' | 'enclosed';
}

const Box = ({
    appearance = 'default',
    borderStyle = 'primary',
    children,
    id,
    onClose,
    spacing,
    bottomSpacing,
    topSpacing,
    leftSpacing,
    rightSpacing,
    qaOverride,
    type = 'default',
}: BoxProps) => {

    const appearanceTypes = {
        default: 'default',
        tinted: 'tinted',
    };

    const appearanceType = appearanceTypes[appearance];

    const classList = classNames(
        {
            'cmds-box': true,
            [`qa-${qaOverride}`]: qaOverride,
            [`cmds-box--${appearanceType}`]: appearanceType,
            [`cmds-box--${type}`]: type,
            [`cmds-box--border-${borderStyle}`]: borderStyle,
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

export {Box};