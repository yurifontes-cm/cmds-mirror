import React from 'react';
import classNames from 'classnames';
import {TagAddIcon} from './TagAddIcon';

interface TagAddButtonProps {
    children?: React.ReactNode;
    disabled?: boolean;
    onClick: () => void;
    id: string;
    className?: string;
    hasReveal?: boolean;
    qaOverride?: string;
    ref?: string;
}

const TagAddButton = React.forwardRef<HTMLButtonElement, TagAddButtonProps>(
    ({children, id, disabled, hasReveal, className, qaOverride, onClick, ...props}, ref) => {
        return (
            <button
                {...props}
                ref={ref}
                disabled={disabled}
                type="button"
                onClick={onClick}
                className={classNames({
                    'cmds-tag-add-button': true,
                    'cmds-tag-add-button--small-spacing': !children,
                    'cmds-g-reveal__target': hasReveal,
                    [`qa-tag-add-${id}`]: !qaOverride,
                    [`qa-${qaOverride}`]: qaOverride,
                })}>
                <span className="cmds-tag-add-button__inner">
                    <span className="cmds-tag-add-button__icon"><TagAddIcon /></span>
                    {children && <span>{children}</span>}
                </span>
            </button>
        );
    }
);

export {TagAddButton};
