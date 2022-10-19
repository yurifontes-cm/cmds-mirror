import React from 'react';
import './Choice.scss';
import classNames from 'classnames';
import {CheckIcon, CheckboxIcon, CheckboxSelectedIcon, RadioIcon, RadioSelectedIcon} from './Icons';
import {ChoicePanel as SolarChoicePanel} from '@solar/react-choice-panel';

interface ChoiceProps {
    /**
     * Supplies an accessible label for the Choice. Should be supplied if `label` is not a string.
     */
    ariaLabel?: string;
    /**
     * Sets the appearance of the component.
     */
    appearance: 'panel' | 'compact-panel' | 'base-panel';
    /**
     * Allows the Choice to become automatically focused. Only one element in a form is permitted to have this set to `true`.
     */
    autoFocus?: boolean;
    /**
     * Adds badge to the top of the choice panel.
     */
    badgeSlot?: React.ReactNode;
    /**
     * Signals that the component is checked.
     */
    checked?: boolean;
    /**
     * Signals that the component is disabled.
     */
    disabled?: boolean;
    /**
     * Signals the default checked state of the component.
     */
    defaultChecked?: boolean;
    /**
     * Add a heading. Will display above the `label`, when `appearance` is set to `panel` or `compact-panel`.
     */
    heading?: string;
    /**
     * Visually hides the label.
     */
    hideLabel?: boolean;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Provides a label for the component. Hide with `hideLabel`.
     */
    label: React.ReactNode;
    /**
     * Sets the component to require user input for successful form submission.
     */
    required?: boolean;
    /**
     * Primary action for the component.
     */
    onChange: (event: React.FormEvent<HTMLInputElement>) => void;
    /**
     * Identifier for a group of Choices. All Choices in the same group must have the same `name` value, and each different
     * group of Choices must have a different `name`.
     */
    name: string;
    /**
     * Specifies the type of Choice.
     */
    type: 'radio' | 'checkbox';
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

const Choice = (props: ChoiceProps) => {
    const {
        appearance = 'panel',
        ariaLabel,
        autoFocus,
        disabled = false,
        heading,
        hideLabel = false,
        id,
        label,
        name,
        required,
        type = 'radio',
        qaOverride,
        checked,
        badgeSlot,
        ...inputProps
    } = props;

    const appearanceTypes = {
        panel: 'panel',
        'compact-panel': 'compact-panel',
        'base-panel': 'base-panel',
    };

    const appearanceType = appearanceTypes[appearance];

    const isBasePanel = appearance === 'base-panel';

    const compactPanelIcon = {
        radio: checked ? <RadioSelectedIcon /> : <RadioIcon />,
        checkbox: checked ? <CheckboxSelectedIcon /> : <CheckboxIcon />,
    };

    return (
        <div
            className={classNames({
            'cmds-choice': true,
            [`cmds-choice--${appearanceType}`]: true,
        })}>
        {badgeSlot ? <div className="cmds-choice__badge">{badgeSlot}</div> : undefined}
        <SolarChoicePanel
            className="cmds-choice__panel"
            inputClassName="cmds-choice__input"
            labelClassName="cmds-choice__label"
            iconClassName="cmds-choice__icon"
            id={id}
            name={name}
            checked={checked}
            type={type}
            label={
                appearanceType !== 'panel' ? label
                : <span>
                    <h2
                        className={classNames({
                            'cmds-g-visuallyhidden': label && !heading && hideLabel,
                            'cmds-choice-heading': true,
                        })}>
                        {heading ? heading : label}
                    </h2>
                    {heading && label && (
                        <p
                            className={classNames({
                                'cmds-g-visuallyhidden': hideLabel,
                                'cmds-choice-description': true,
                            })}>
                            {label}
                        </p>
                    )}
                    <span className="cmds-choice__panel-icon">
                        <CheckIcon />
                    </span>
                </span>
            }
            disabled={disabled}
            {...inputProps}
        />
        </div>
    )

    // return (
    //     <div
    //         className={classNames({
    //             [`cmds-choice`]: true,
    //             [`cmds-choice--panel`]: hasPanelAppearance,
    //             [`cmds-choice--${appearanceType}`]: appearanceType,
    //             [`cmds-choice--has-badge`]: hasPanelAppearance && Boolean(badgeSlot),
    //         })}>
    //             <React.Fragment>
    //                 {badgeSlot ? <div className="cmds-choice__badge">{badgeSlot}</div> : undefined}
    //                 <input
    //                     {...inputProps}
    //                     checked={checked}
    //                     aria-label={ariaLabel || (heading ? heading : (label as string))}
    //                     autoFocus={autoFocus}
    //                     className={classNames(
    //                         {
    //                             'is-disabled': disabled,
    //                             'cmds-g-visuallyhidden': true,
    //                             [`qa-input-${id}`]: id && !qaOverride,
    //                         },
    //                         'cmds-choice-input'
    //                     )}
    //                     disabled={disabled}
    //                     id={id}
    //                     name={name}
    //                     type={type}
    //                 />
    //                 <label
    //                     className={classNames({
    //                         'cmds-choice-label': true,
    //                         [`qa-choice-label-${id}`]: id && !qaOverride,
    //                         'is-checked': checked,
    //                         [`qa-${qaOverride}`]: qaOverride,
    //                     })}
    //                     htmlFor={id}>
    //                     {appearance === 'base-panel' ? (
    //                         <React.Fragment>{label}</React.Fragment>
    //                     ) : (
                            // <React.Fragment>
                            //     <h2
                            //         className={classNames({
                            //             'cmds-g-visuallyhidden': label && !heading && hideLabel,
                            //             'cmds-choice-heading': true,
                            //         })}>
                            //         {heading ? heading : label}
                            //     </h2>
                            //     {heading && label && (
                            //         <p
                            //             className={classNames({
                            //                 'cmds-g-visuallyhidden': hideLabel,
                            //                 'cmds-choice-description': true,
                            //             })}>
                            //             {label}
                            //         </p>
                            //     )}
                            // </React.Fragment>
    //                     )}
    //                 </label>
    //                 {!isBasePanel && (
    //                     <span className="cmds-choice-icon">
    //                         {appearance === 'compact-panel' ? compactPanelIcon[type] : <CheckIcon />}
    //                     </span>
    //                 )}
    //             </React.Fragment>
    //     </div>
    // );
}

export {Choice};
