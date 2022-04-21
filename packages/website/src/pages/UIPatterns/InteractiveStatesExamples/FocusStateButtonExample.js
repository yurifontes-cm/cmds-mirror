import React from 'react';

const FocusStateButtonExample = () => {
    return (
        <figure id="focus-button">
            <div style={{
                border: '1px solid var(--cmds-docs-color-border)',
                padding: '32px',
                pointerEvents: 'none',
                position: 'relative',
            }}>
                <div style={{justifyContent: 'center', display: 'flex'}}>
                    <div style={{
                        border: '1px solid #d2d7df',
                        borderRadius: '3px',
                        boxShadow: 'inset 0 1px 0 0 #fff, 0 0 0 2px #fff, 0 0 0 4px #63b1f9',
                        color: '#434d5d',
                        fontWeight: '600',
                        display: 'inline-block',
                        lineHeight: '1',
                        padding: '0.75rem 1.5rem'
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