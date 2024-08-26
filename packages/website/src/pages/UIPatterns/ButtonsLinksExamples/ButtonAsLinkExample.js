import React from 'react';

const ButtonAsLinkExample = () => {
    return (
        <figure id="button-as-link">
            <div
                style={{
                padding: '48px',
                pointerEvents: 'none',
                overflow: 'hidden',
                position: 'relative',
            }}>
                <div
                    style={{
                    paddingBottom: '24px',
                }}>
                    You don’t have a card saved
                </div>
                <div
                    style={{
                    border: 'dashed 2px #c7cdd6',
                    borderRadius: '3px',
                    padding: '24px',
                    textAlign: 'center',
                }}>
                    <span
                        style={{
                        color: '#428cf4',
                        textDecoration: 'underline',
                    }}>
                        Add a card
                    </span>
                </div>
            </div>
            <figcaption>
                An example of a piece of UI with a button styled like a link. This button opens a dialog.
            </figcaption>
        </figure>
    );
};

export {ButtonAsLinkExample};