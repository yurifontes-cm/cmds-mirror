import React from 'react';

const PlainBlankSlateExample = () => {
    return (
        <figure id="plain-blank-slate">
            <div style={{padding: '2rem', textAlign: 'center'}}>
                <div style={{padding: '4rem', backgroundColor: 'var(--cmds-docs-ui-pattern-background-light)'}}>
                    <p style={{marginBottom: '16px'}}>Start growing an engaged audience by creating a list of subscribers.</p>
                    <div style={{alignItems: 'center', display: 'flex', justifyContent: 'center', gap: '24px'}}>
                        <div
                            style={{
                                backgroundColor: 'var(--cmds-docs-color-white)',
                                border: '1px solid var(--cmds-docs-color-border)',
                                borderRadius: '3px',
                                lineHeight: '1.5',
                                padding: '0.5rem 1rem',
                            }}>
                            Create a list
                        </div>
                        <div style={{color: 'var(--cmds-docs-ui-pattern-link)', textDecoration: 'underline'}}>Learn more</div>
                    </div>
                </div>
            </div>
            <figcaption>A blank slate for a new user who has no lists</figcaption>
        </figure>
    );
};

export {PlainBlankSlateExample};