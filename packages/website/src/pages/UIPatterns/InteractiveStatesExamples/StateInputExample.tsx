import React from 'react';

interface Props {
    id: string;
    caption: string;
    state: 'hover' | 'focus' | 'hover-error' | 'focus-error' ;
}

const StateInputExample = ({id, caption, state}: Props) => {
    const boxShadowHoverStyle = 'inset 0 0 0 1px #e9ebef, 0 0 0 6px #f5f6f8';
    const boxShadowFocusStyle = 'inset 0 0 0 1px #509cf6, 0 0 0 2px #fff, 0 0 0 4px #63b1f9';
    const invalidBoxShadowHoverStyle = 'inset 0 0 0 1px #dd362a, 0 0 0 6px #f5f6f8';
    const invalidBoxShadowFocusStyle = 'inset 0 0 0 1px #dd362a, 0 0 0 2px #fff, 0 0 0 4px #63b1f9';

    const getBoxShadowStyle = {
        'hover': boxShadowHoverStyle,
        'focus': boxShadowFocusStyle,
        'hover-error': invalidBoxShadowHoverStyle,
        'focus-error': invalidBoxShadowFocusStyle,
    }

    const isInvalid = state === 'hover-error' || state === 'focus-error';

    return (
        <figure id={id}>
            <div style={{
                padding: '48px',
                pointerEvents: 'none',
                overflow: 'hidden',
                position: 'relative',
            }}>
                <div>
                    <div style={{
                        color: '#434d5d',
                        fontSize: '14px',
                        marginBottom: '8px',
                    }}>Name</div>
                    <div style={{
                        boxShadow: getBoxShadowStyle[state],
                        borderRadius: '3px',
                        fontSize: '14px',
                        lineHeight: '1.5',
                        minHeight: '46px',
                        padding: '12px 16px',
                    }}>
                        {!isInvalid && 'Philip J. Fry'}
                    </div>
                    {isInvalid && (
                        <div style={{
                            color: '#dd362a',
                            fontSize: '12px',
                            marginTop: '8px',
                        }}>
                            Please fill in this field.
                        </div>
                    )}
                </div>
            </div>
            <figcaption>{caption}</figcaption>
        </figure>
    );
};

export {StateInputExample};