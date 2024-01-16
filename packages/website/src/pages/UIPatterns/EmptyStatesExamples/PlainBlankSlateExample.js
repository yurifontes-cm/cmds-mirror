import React from 'react';

const PlainBlankSlateExample = () => {
    return (
        <figure id="plain-blank-slate">
            <div style={{padding: '2rem', textAlign: 'center'}}>
                <div style={{padding: '4rem', backgroundColor: '#fafafa'}}>
                    <p style={{marginBottom: '16px'}}>Start growing an engaged audience by creating a list of subscribers.</p>
                    <div style={{alignItems: 'center', display: 'flex', justifyContent: 'center', gap: '24px'}}>
                        <div
                            style={{
                                backgroundColor: '#fff',
                                border: '1px solid #d2d7df',
                                borderRadius: '3px',
                                lineHeight: '1.5',
                                padding: '0.5rem 1rem',
                            }}>
                            Create a list
                        </div>
                        <div style={{color: '#1a6ee4', textDecoration: 'underline'}}>Learn more</div>
                    </div>
                </div>
            </div>
            <figcaption>A blank slate for a new user who has no lists</figcaption>
        </figure>
    );
};

export {PlainBlankSlateExample};