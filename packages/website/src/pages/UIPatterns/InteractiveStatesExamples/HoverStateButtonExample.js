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
                        backgroundColor: '#f5f6f8',
                        borderRadius: '3px',
                        color: '#2a2941',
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