import React from 'react';
import classNames from 'classnames';
import {CloseIcon} from '@cmds/icon';
import './Tag.scss';

interface TagProps {
    /**
     * Allows us to associate a screenreader-friendly label to the children of Tag.
     */
    ariaLabel: string;
    /**
     * Tag children, intended for text, button, or link.
     */
    children: React.ReactNode;
    /**
     * Unique identifier to allow us to generate QA hooks.
     */
    id: string;
    /**
     * Ability to enable the dismiss button to render.
     */
    isDismissible?: boolean;
    /**
     * Callback for when the dismiss button is fired.
     */
    onDismiss?: () => void;
    /**
     * Disabled will prevent the dismiss button from being clicked on.
     */
    isDisabled?: boolean;
    /**
     * Ability to override the generated qa hook.
     */
    qaOverride?: string;
    /**
     * Sets the theme for the component.
     */
    theme?: 'light' | 'dark';
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

const Tag = ({children, id, isDismissible, isDisabled, onDismiss = () => {}, ariaLabel, qaOverride, theme = 'light', version = 'current'}: TagProps) => {

    const hasChildren = Boolean((children as React.ReactElement).props);

    return (
        <div
            className={classNames({
                'cmds-tag': true,
                [`cmds-tag--theme-${theme}`]: theme,
                [`cmds-tag--version-${version}`]: true,
                'is-hoverable': hasChildren && !isDisabled,
                'is-dismissible': isDismissible,
                [`qa-tag-${id}`]: !qaOverride,
                [`qa-${qaOverride}`]: qaOverride,
            })}>
            <div className="cmds-tag__inner">
                <div className="cmds-tag__label">{children}</div>
                {isDismissible ? (
                    <button
                        aria-label={`Remove ${ariaLabel} tag`}
                        className="cmds-tag__remove-button"
                        id={`cmds-tag-${id}`}
                        disabled={isDisabled}
                        onClick={onDismiss}
                        type="button">
                        <CloseIcon size="tiny" />
                    </button>
                ) : null}
            </div>
        </div>
    );
};

export {Tag};
