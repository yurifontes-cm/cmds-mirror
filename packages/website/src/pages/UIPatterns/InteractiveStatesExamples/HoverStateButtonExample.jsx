import React from 'react';
import {CogIcon} from '@cmds/icon';

const HoverStateButtonExample = () => {
    return (
        <figure id="hover-button">
            <div style={{
                padding: '32px',
                pointerEvents: 'none',
                position: 'relative',
            }}>
                <div style={{justifyContent: 'center', display: 'flex'}}>
                    <div style={{
                        backgroundColor: 'var(--cmds-g-color-hover)',
                        borderRadius: '3px',
                        color: 'var(--cmds-g-color-text-primary)',
                        display: 'inline-block',
                        lineHeight: '1',
                        padding: '0.5rem'
                    }}>
                        <CogIcon size="base" />
                    </div>
                </div>
            </div>
            <figcaption>An icon button’s hover state is a light grey</figcaption>
        </figure>
    );
};

export {HoverStateButtonExample};