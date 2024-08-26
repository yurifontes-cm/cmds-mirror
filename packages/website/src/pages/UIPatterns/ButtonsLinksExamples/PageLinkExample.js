import React from 'react';

const PageLinkExample = () => {
    return (
        <figure id="page-link">
            <div
                style={{
                padding: '48px',
                pointerEvents: 'none',
                overflow: 'hidden',
                position: 'relative',
            }}>
                <div style={{color: 'var(--cmds-g-color-text-primary)'}}>
                    We automatically check new subscribers against the suppression list to ensure you don’t add emails
                    that shouldn’t be on your lists. <span
                        style={{
                        color: '#428cf4',
                        textDecoration: 'underline',
                    }}>Why is this important?</span>
                </div>
            </div>
            <figcaption>An example of a link on a page</figcaption>
        </figure>
    );
};

export {PageLinkExample};