import React from 'react';
import classNames from 'classnames';

interface TagAddButtonProps {
    children: React.ReactNode;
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
                    'cmds-tag__add-button': true,
                    'cmds-g-reveal__target': hasReveal,
                    [`qa-tag-add-${id}`]: !qaOverride,
                    [`qa-${qaOverride}`]: qaOverride,
                })}>
                <span>{children}</span>
            </button>
        );
    }
);

export {TagAddButton};
