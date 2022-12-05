import React from 'react';
import {OverflowIcon} from '@cmds/icon';

const MultiActionExample = () => {
    return (
        <figure id="multi-action">
            <div style={{
                padding: '48px',
                pointerEvents: 'none',
                overflow: 'hidden',
                position: 'relative',
            }}>
                <div style={{
                    display: 'flex',
                    gap: '8px',
                }}>
                    <div style={{
                        background: 'var(--cmds-interface-button-flat-primary-background)',
                        border: '1px solid transparent',
                        borderRadius: '3px',
                        boxShadow: '0 2px 8px rgba(17, 19, 36, 0.18)',
                        color: 'var(--cmds-interface-button-flat-primary-text-color)',
                        display: 'inline-block',
                        fontSize: 'var(--cmds-interface-button-font-size)',
                        fontWeight: '500',
                        lineHeight: '1',
                        padding: 'var(--cmds-interface-button-padding)',
                    }}>Add new subscribers</div>
                    <div style={{
                        border: '1px solid #d2d7df',
                        borderRadius: '3px',
                        boxShadow: 'inset 0 1px 0 0 #fff',
                        color: '#434d5d',
                        fontWeight: '600',
                        display: 'inline-block',
                        lineHeight: '1',
                        padding: '0.75rem'
                    }}>
                        <OverflowIcon />
                    </div>
                </div>
            </div>
            <figcaption>A multi-action button alongside a primary button</figcaption>
        </figure>
    );
};

export {MultiActionExample};