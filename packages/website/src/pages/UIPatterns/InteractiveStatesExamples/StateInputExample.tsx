import React from 'react';

interface Props {
    id: string;
    caption: string;
    state: 'hover' | 'focus' | 'hover-error' | 'focus-error' ;
}

const StateInputExample = ({id, caption, state}: Props) => {
    const boxShadowHoverStyle = 'inset 0 0 0 1px var(--cmds-g-form-field-hover-border-color), 0 0 0 6px var(--cmds-g-form-field-hover-shadow-color)';
    const boxShadowFocusStyle = 'inset 0 0 0 1px var(--cmds-g-form-focus-border-color), 0 0 0 2px var(--cmds-g-form-focus-inner-ring-color), 0 0 0 4px var(--cmds-g-form-focus-outer-ring-color)';
    const invalidBoxShadowHoverStyle = 'inset 0 0 0 1px var(--cmds-g-form-invalid-border-color), 0 0 0 6px var(--cmds-g-color-hover)';
    const invalidBoxShadowFocusStyle = 'inset 0 0 0 1px var(--cmds-g-form-invalid-border-color), 0 0 0 2px var(--cmds-g-form-focus-inner-ring-color), 0 0 0 4px var(--cmds-g-form-focus-outer-ring-color)';

    const getBoxShadowStyle = {
        'hover': boxShadowHoverStyle,
        'focus': boxShadowFocusStyle,
        'hover-error': invalidBoxShadowHoverStyle,
        'focus-error': invalidBoxShadowFocusStyle,
    }

    const isInvalid = state === 'hover-error' || state === 'focus-error';

    return (
        <figure id={id}>
            <div
                style={{
                padding: '48px',
                pointerEvents: 'none',
                overflow: 'hidden',
                position: 'relative',
            }}>
                <div>
                    <div
                        style={{
                        color: 'var(--cmds-g-form-field-text-color)',
                        fontSize: '14px',
                        marginBottom: '8px',
                    }}>Name</div>
                    <div
                        style={{
                        boxShadow: getBoxShadowStyle[state],
                        borderRadius: '3px',
                        fontSize: '14px',
                        lineHeight: '1.5',
                        minHeight: '46px',
                        padding: '12px 16px',
                    }}>
                        {!isInvalid && 'Philip J. Fry'}
                    </div>
                    {isInvalid && (
                        <div
                            style={{
                            color: 'var(--cmds-g-form-invalid-border-color)',
                            fontSize: '12px',
                            marginTop: '8px',
                        }}>
                            Please fill in this field.
                        </div>
                    )}
                </div>
            </div>
            <figcaption>{caption}</figcaption>
        </figure>
    );
};

export {StateInputExample};