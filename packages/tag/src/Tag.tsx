import React from 'react';
import classNames from 'classnames';
import {CloseIcon} from '@cmds/icon';
import './Tag.scss';

interface TagProps {
    ariaLabel: string;
    children: React.ReactNode;
    id: string;
    isDismissible?: boolean;
    onDismiss?: () => void;
    isDisabled?: boolean;
    qaOverride?: string;
}

const Tag = ({children, id, isDismissible, isDisabled, onDismiss, ariaLabel, qaOverride}: TagProps) => {
    return (
        <div
            className={classNames({
                'cmds-tag': true,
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
