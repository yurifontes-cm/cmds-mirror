import React from 'react';

const SecondaryLinkExample = () => {
    return (
        <figure id="secondary-link">
            <div
                style={{
                padding: '48px',
                pointerEvents: 'none',
                overflow: 'hidden',
                position: 'relative',
            }}>
                <div
                    style={{
                    alignItems: 'center',
                    display: 'flex',
                    gap: '24px',
                }}>
                    <div
                        style={{
                        background: 'var(--cmds-g-button-primary-background-color)',
                        border: '1px solid transparent',
                        borderRadius: '3px',
                        boxShadow: '0 2px 8px rgba(17, 19, 36, 0.18)',
                        color: 'var(--cmds-g-button-primary-text-color)',
                        display: 'inline-block',
                        fontSize: 'var(--cmds-interface-button-font-size)',
                        fontWeight: '500',
                        lineHeight: '1',
                        padding: 'var(--cmds-interface-button-padding)',
                    }}>Save changes</div>
                    <span
                        style={{
                        color: 'inherit',
                        textDecoration: 'underline',
                    }}>Cancel</span>
                </div>
            </div>
            <figcaption>An example of a secondary link next to a primary button</figcaption>
        </figure>
    );
};

export {SecondaryLinkExample};