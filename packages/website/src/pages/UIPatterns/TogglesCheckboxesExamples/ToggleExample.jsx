import React from 'react';

const ToggleExample = () => {
    return (
        <figure id="toggle">
            <div style={{
                lineHeight: '1.5',
                padding: '48px',
                pointerEvents: 'none',
                overflow: 'hidden',
                position: 'relative',
            }}>
                <div>Campaign reporting</div>
                <div style={{
                    alignItems: 'center',
                    display: 'flex',
                    marginTop: '24px',
                }}>
                    <div style={{
                        backgroundColor: '#61962b',
                        borderRadius: '10px',
                        display: 'block',
                        height: '1rem',
                        position: 'relative',
                        width: '42px',
                    }}>
                        <div style={{
                            backgroundColor: '#fff',
                            borderRadius: '50%',
                            boxShadow: '0 2px 8px rgba(17, 19, 36, 0.18), inset 0 0 0 0 transparent',
                            content: '',
                            height: '24px',
                            left: '0',
                            position: 'absolute',
                            top: '-4px',
                            transform: 'translateX(19px)',
                            width: '24px',
                        }} />
                    </div>
                    <div style={{
                        marginLeft: '10px',
                    }}>
                        View reports
                    </div>
                </div>
                <div style={{
                    alignItems: 'center',
                    display: 'flex',
                    marginTop: '16px',
                }}>
                    <div style={{
                        alignItems: 'center',
                        display: 'flex',
                    }}>
                        <div style={{
                            backgroundColor: '#bebec2',
                            borderRadius: '10px',
                            display: 'block',
                            height: '1rem',
                            position: 'relative',
                            width: '42px',
                        }}>
                            <div style={{
                                backgroundColor: '#fff',
                                borderRadius: '50%',
                                boxShadow: '0 2px 8px rgba(17, 19, 36, 0.18),inset 0 0 0 0 transparent',
                                content: '',
                                height: '24px',
                                left: '0',
                                position: 'absolute',
                                top: '-4px',
                                width: '24px',
                            }} />
                        </div>
                        <div style={{
                            marginLeft: '10px',
                        }}>
                            View subscriber details
                        </div>
                    </div>
                </div>
            </div>
            <figcaption>An example of a couple of toggles in People settings</figcaption>
        </figure>
    );
};

export {ToggleExample};