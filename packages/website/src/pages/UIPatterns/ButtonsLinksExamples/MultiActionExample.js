import React from 'react';
import {OverflowIcon} from '@cmds/icon';

const MultiActionExample = () => {
    return (
        <figure id="multi-action">
            <div
                style={{
                padding: '48px',
                pointerEvents: 'none',
                overflow: 'hidden',
                position: 'relative',
            }}>
                <div
                    style={{
                    display: 'flex',
                    gap: '8px',
                }}>
                    <div
                        style={{
                        background: 'var(--cmds-g-button-primary-background-color)',
                        border: '1px solid transparent',
                        borderRadius: '3px',
                        boxShadow: '0 2px 8px rgba(17, 19, 36, 0.18)',
                        color: 'var(--cmds-g-button-primary-text-color)',
                        display: 'inline-block',
                        fontSize: 'var(--cmds-interface-button-font-size)',
                        fontWeight: '500',
                        lineHeight: '1',
                        padding: 'var(--cmds-interface-button-padding)',
                    }}>Add subscribers</div>
                    <div
                        style={{
                        border: '1px solid var(--cmds-g-button-secondary-border-color)',
                        borderRadius: '3px',
                        color: 'var(--cmds-g-button-secondary-text-color)',
                        fontWeight: '600',
                        display: 'inline-block',
                        lineHeight: '1',
                        padding: '0.75rem',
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