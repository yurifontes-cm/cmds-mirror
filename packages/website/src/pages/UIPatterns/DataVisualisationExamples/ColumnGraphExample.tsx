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
                }}>
                <div
                    style={{
                        display: 'flex',
                        gap: '8px',
                        flexDirection: 'row',
                        height: '300px',
                        flex: '1 0 auto',
                        alignItems: 'flex-end',
                    }}>
                    <div style={{width: '20%', height: '100%', background: '#509cf6', position: 'relative'}}></div>
                    <div style={{width: '20%', height: '70%', background: '#509cf6', position: 'relative'}}></div>
                    <div style={{width: '20%', height: '95%', background: '#509cf6', position: 'relative'}}></div>
                    <div style={{width: '20%', height: '20%', background: '#509cf6', position: 'relative'}}></div>
                    <div style={{width: '20%', height: '60%', background: '#509cf6', position: 'relative'}}></div>
                </div>

                <div
                    style={{
                        display: 'flex',
                        gap: '8px',
                        flexDirection: 'row',
                        flex: '1 0 auto',
                        alignItems: 'flex-start',
                    }}>
                    <p style={{width: '20%', textAlign: 'center'}}>19th Nov</p>
                    <p style={{width: '20%', textAlign: 'center'}}>20th Nov</p>
                    <p style={{width: '20%', textAlign: 'center'}}>21th Nov</p>
                    <p style={{width: '20%', textAlign: 'center'}}>22th Nov</p>
                    <p style={{width: '20%', textAlign: 'center'}}>23th Nov</p>
                </div>
            </div>
            <figcaption>
                Representation of a column graph showing 5 days, as example categories, with different values.
            </figcaption>
        </figure>
    );
};

export {ColumnGraphExample};
