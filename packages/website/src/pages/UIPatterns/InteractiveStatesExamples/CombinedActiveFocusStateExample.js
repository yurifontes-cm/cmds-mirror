import React from 'react';
import {TagIcon, CloseIcon} from '@cmds/icon';

const CombinedActiveFocusStateExample = () => {
    return (
        <figure id="combined-focus-hover">
            <div
                style={{
                padding: '32px',
                pointerEvents: 'none',
                position: 'relative',
            }}>
                <div style={{justifyContent: 'center', display: 'flex'}}>
                    <div
                        style={{
                        backgroundColor: 'var(--cmds-g-color-hover)',
                        border: '1px solid #ececed',
                        borderRadius: '3px',
                        boxShadow: '0 0 0 2px var(--cmds-g-form-focus-inner-ring-color), 0 0 0 4px var(--cmds-g-form-focus-outer-ring-color)',
                        color: 'var(--cmds-g-color-text-primary)',
                        fontWeight: '700',
                        display: 'inline-block',
                        lineHeight: '1',
                        padding: '0.75rem 1rem 0.75rem 1.5rem',
                    }}>
                        <div style={{alignItems: 'center', display: 'flex'}}>
                            <TagIcon size="20" />
                            <span style={{marginLeft: '8px'}}>Devcamp</span>
                            <span style={{marginLeft: '8px'}}><CloseIcon size="small" /></span>
                        </div>
                    </div>
                </div>
            </div>
            <figcaption>The FilterButton is both active and focused</figcaption>
        </figure>
    );
};

export {CombinedActiveFocusStateExample};