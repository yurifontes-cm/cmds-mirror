import React from 'react';
import {Illustration} from './Illustration';

const BlankSlateIllustrationExample = () => {
    return (
        <figure id="blank-slate-illustration">
            <div style={{padding: '2rem'}}>
                <div style={{padding: '1rem', backgroundColor: 'var(--cmds-docs-ui-pattern-background-light)'}}>
                    <div style={{alignItems: 'center', display: 'flex', justifyContent: 'space-between'}}>
                        <div style={{padding: '0 0 0 3rem', textAlign: 'left'}}>
                            <div style={{fontSize: '24px', fontWeight: '700'}}>Create your first email campaign</div>
                            <p style={{marginBottom: '24px', marginTop: '8px'}}>Discover how easy it is to design and send beautiful emails.</p>
                            <div style={{alignItems: 'center', display: 'flex', gap: '24px'}}>
                                <div
                                    style={{
                                        backgroundColor: 'var(--cmds-docs-button-background-color)',
                                        borderRadius: '3px',
                                        lineHeight: '1.5',
                                        padding: '0.5rem 1rem',
                                    }}>
                                    Get started
                                </div>
                                <div style={{color: 'var(--cmds-docs-ui-pattern-link)', textDecoration: 'underline'}}>Learn more</div>
                            </div>
                        </div>
                        <div><Illustration /></div>
                    </div>
                </div>
            </div>
            <figcaption>A blank slate for a new user who has not created any campaigns</figcaption>
        </figure>
    );
};

export {BlankSlateIllustrationExample};