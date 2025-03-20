import React from 'react';

const EmptyState = () => {
    return (
        <figure id="empty-state">
            <div style={{padding: '2rem'}}>
                <div style={{border: '1px solid var(--cmds-docs-color-border-dark)', borderRadius: '3px', padding: '5rem', textAlign: 'left'}}>
                    <p style={{fontWeight: 700, marginBottom: '16px'}}>You don’t have any draft campaigns</p>
                    <p style={{fontSize: '14px'}}>Once you create some draft campaigns they will appear here</p>
                </div>
            </div>
            <figcaption>An empty state for when the user has no draft campaigns</figcaption>
        </figure>
    );
};

export {EmptyState};