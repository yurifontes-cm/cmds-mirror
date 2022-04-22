import React from 'react';
import {TagIcon, CloseIcon} from '@cmds/icon';

const CombinedActiveFocusStateExample = () => {
    return (
        <figure id="combined-focus-hover">
            <div style={{
                padding: '32px',
                pointerEvents: 'none',
                position: 'relative',
            }}>
                <div style={{justifyContent: 'center', display: 'flex'}}>
                    <div style={{
                        backgroundColor: '#ececed',
                        border: '1px solid #ececed',
                        borderRadius: '3px',
                        boxShadow: '0 0 0 2px #fff, 0 0 0 4px #63b1f9',
                        color: '#434d5d',
                        fontWeight: '700',
                        display: 'inline-block',
                        lineHeight: '1',
                        padding: '0.75rem 1rem 0.75rem 1.5rem'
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