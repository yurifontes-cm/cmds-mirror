import React from 'react';
import classNames from 'classnames';
import {TagAddIcon} from './TagAddIcon';

interface TagAddButtonProps {
    /**
     * Allows us to associate a screenreader-friendly label to the button.
     */
    ariaLabel?: string;
    /**
     * Contents of the TagAddButton. Will be displayed alongside a plus icon. If undefined, will show plus icon only.
     */
    children?: React.ReactNode;
    /**
     * Callback function to trigger on a click event.
     */
    onClick?: () => void;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Allows the usage of React refs.
     */
    ref?: string;
}

const TagAddButton = React.forwardRef<HTMLButtonElement, TagAddButtonProps>(
    ({ariaLabel, children, id, qaOverride, onClick, ...props}: TagAddButtonProps, ref) => {
        return (
            <button
                {...props}
                aria-label={ariaLabel ?? 'Add tag'}
                ref={ref}
                type="button"
                onClick={onClick}
                className={classNames({
                    'cmds-tag-add-button': true,
                    'cmds-tag-add-button--small-spacing': !children,
                    [`qa-tag-add-${id}`]: !qaOverride,
                    [`qa-${qaOverride}`]: qaOverride,
                })}>
                <span className="cmds-tag-add-button__inner">
                    <span className="cmds-tag-add-button__icon">
                        <TagAddIcon />
                    </span>
                    {children && <span>{children}</span>}
                </span>
            </button>
        );
    }
);

export {TagAddButton};
