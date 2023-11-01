import React from 'react';
import {StatusBadge} from '@cmds/status-badge';
import '@cmds/status-badge/dist/component.css';

const StatusBadgeExample = () => {
    return (
        <figure id="status-badge-example">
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
                    <StatusBadge
                        id="example-1"
                        data={{
                            value: 50,
                            status: 'positive',
                            result: 'growth',
                        }}
                    />
                    <StatusBadge
                        id="example-2"
                        data={{
                            value: 50,
                            status: 'positive',
                            result: 'reduction',
                        }}
                    />
                    <StatusBadge
                        id="example-3"
                        data={{
                            value: 50,
                            status: 'negative',
                            result: 'growth',
                        }}
                    />
                    <StatusBadge
                        id="example-3"
                        data={{
                            value: 50,
                            status: 'negative',
                            result: 'reduction',
                        }}
                    />
                </div>
            </div>
            <figcaption>
                StatusBadge components showing postive growth, postive reduction, negative growth, and negative
                reduction.
            </figcaption>
        </figure>
    );
};

export {StatusBadgeExample};
