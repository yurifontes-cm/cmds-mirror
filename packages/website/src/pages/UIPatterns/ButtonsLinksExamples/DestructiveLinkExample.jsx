import React from 'react';

const DestructiveLinkExample = () => {
    return (
        <figure id="destructive-link">
            <div
                style={{
                padding: '48px',
                pointerEvents: 'none',
                overflow: 'hidden',
                position: 'relative',
            }}>
                <div
                    style={{
                    color: 'var(--cmds-docs-color-text-primary)',
                    paddingBottom: '24px',
                }}>
                    Next billing date: 09 November
                </div>
                <div
                    style={{
                    border: '1px solid #c7cdd6',
                    borderRadius: '3px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '16px',
                    padding: '16px 20px',
                }}>
                    <div style={{color: 'var(--cmds-docs-color-text-primary)'}}>Visa ending in •271</div>
                    <div style={{color: 'var(--cmds-docs-color-text-primary)'}}>Expires 02/2024</div>
                </div>
                <div
                    style={{
                    display: 'flex',
                    gap: '16px',
                }}>
                    <span
                        style={{
                        color: '#428cf4',
                        textDecoration: 'underline',
                    }}>
                        Use a different card
                    </span>
                    <span
                        style={{
                        color: '#dd362a',
                        textDecoration: 'underline',
                    }}>
                        Delete
                    </span>
                </div>
            </div>
            <figcaption>
                A destructive style link next to another (non-primary) action, in the context of deleting a saved
                credit card
            </figcaption>
        </figure>
    );
};

export {DestructiveLinkExample};