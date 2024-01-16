import React from 'react';

const EmptyStateSingleLineText = () => {
    return (
        <figure id="empty-state-single">
            <div style={{padding: '2rem'}}>
                <div style={{border: '1px solid #d2d7df', borderRadius: '3px', padding: '5rem', textAlign: 'center'}}>
                    <p style={{fontWeight: 700, marginBottom: '16px'}}>You have not created any lists yet</p>
                </div>
            </div>
            <figcaption>An empty state’s message can also just be one line</figcaption>
        </figure>
    );
};

export {EmptyStateSingleLineText};