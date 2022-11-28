import React from 'react';

const ColumnGraphExample = () => {
    return (
        <figure id="column-graph-example">
            <div
                style={{
                    padding: '48px',
                    pointerEvents: 'none',
                    overflow: 'hidden',
                    position: 'relative',
                    display: 'flex',
                    gap: '8px',
                    flexDirection: 'row',
                    height: '300px',
                    flex: '1 0 auto',
                    alignItems: 'flex-end',
                }}>
                <div style={{width: '20%', height: '100%', background: '#509cf6'}}></div>
                <div style={{width: '20%', height: '70%', background: '#509cf6'}}></div>
                <div style={{width: '20%', height: '95%', background: '#509cf6'}}></div>
                <div style={{width: '20%', height: '20%', background: '#509cf6'}}></div>
                <div style={{width: '20%', height: '60%', background: '#509cf6'}}></div>
            </div>
            <figcaption>Representation of a column graph showing 5 categories.</figcaption>
        </figure>
    );
};

export {ColumnGraphExample};
