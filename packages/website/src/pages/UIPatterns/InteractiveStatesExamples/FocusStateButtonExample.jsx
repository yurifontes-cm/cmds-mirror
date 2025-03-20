import React from 'react';

const FocusStateButtonExample = () => {
    return (
        <figure id="focus-button">
            <div
                style={{
                border: '1px solid var(--cmds-docs-color-border)',
                padding: '32px',
                pointerEvents: 'none',
                position: 'relative',
            }}>
                <div style={{justifyContent: 'center', display: 'flex'}}>
                    <div
                        style={{
                        border: '1px solid var(--cmds-g-color-border-primary)',
                        borderRadius: '3px',
                        boxShadow: '0 0 0 2px var(--cmds-g-form-focus-inner-ring-color), 0 0 0 4px var(--cmds-g-form-focus-outer-ring-color)',
                        color: 'var(--cmds-g-color-text-primary)',
                        fontWeight: '600',
                        display: 'inline-block',
                        lineHeight: '1',
                        padding: '0.75rem 1.5rem',
                    }}>
                        Add new field
                    </div>
                </div>
            </div>
            <figcaption>The button has a focus ring with a <code>2px</code> white gap; it inherits the <code>border-radius</code> of the button</figcaption>
        </figure>
    );
};

export {FocusStateButtonExample};