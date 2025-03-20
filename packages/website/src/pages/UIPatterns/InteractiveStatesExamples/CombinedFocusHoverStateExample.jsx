import React from 'react';
import {CopyIcon, TagIcon} from '@cmds/icon';

const CombinedFocusHoverStateExample = () => {
    return (
        <figure id="combined-focus-hover">
            <div
                style={{
                padding: '32px',
                pointerEvents: 'none',
                overflow: 'hidden',
                position: 'relative',
            }}>
                <div
                    style={{
                    transform: 'translateX(-55%)',
                }}>
                    <div
                        style={{
                        border: '1px solid var(--cmds-g-color-border-secondary)',
                        borderRadius: '3px',
                        boxShadow: 'var(--cmds-g-shadow-level-popup)',
                        color: 'var(--cmds-g-color-text-primary)',
                        display: 'flex',
                        justifyContent: 'flex-end',
                    }}>
                        <div style={{display: 'flex'}}>
                            <div
                                style={{
                                alignItems: 'center',
                                backgroundColor: 'var(--cmds-g-color-hover)',

                                display: 'flex',
                                outline: '2px solid var(--cmds-g-color-focus)',
                                padding: '1rem 1.5rem',
                            }}>
                                <CopyIcon size="base" />
                                <span style={{marginLeft: '8px'}}>Copy</span>
                            </div>
                            <div
                                style={{
                                alignItems: 'center',
                                display: 'flex',
                                padding: '1rem 1.5rem',
                            }}>
                                <TagIcon size="base" />
                                <span style={{marginLeft: '8px'}}>Tag</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <figcaption>The Copy button is both focused and hovered</figcaption>
        </figure>
    );
};

export {CombinedFocusHoverStateExample};