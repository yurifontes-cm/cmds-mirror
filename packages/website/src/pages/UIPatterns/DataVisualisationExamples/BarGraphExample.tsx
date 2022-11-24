import React from 'react';

const BarGraphExample = () => {
    return (
        <figure id="bar-graph-example">
            <div
                style={{
                    padding: '48px',
                    pointerEvents: 'none',
                    overflow: 'hidden',
                    position: 'relative',
                }}>
                <div style={{height: '24px', width: '100%', background: '#509cf6', marginBottom: '8px'}}></div>
                <div style={{height: '24px', width: '95%', background: '#509cf6', marginBottom: '8px'}}></div>
                <div style={{height: '24px', width: '88%', background: '#509cf6', marginBottom: '8px'}}></div>
                <div style={{height: '24px', width: '70%', background: '#509cf6', marginBottom: '8px'}}></div>
                <div style={{height: '24px', width: '70%', background: '#509cf6', marginBottom: '8px'}}></div>
                <div style={{height: '24px', width: '65%', background: '#509cf6', marginBottom: '8px'}}></div>
                <div style={{height: '24px', width: '64%', background: '#509cf6', marginBottom: '8px'}}></div>
                <div style={{height: '24px', width: '63%', background: '#509cf6', marginBottom: '8px'}}></div>
                <div style={{height: '24px', width: '20%', background: '#509cf6', marginBottom: '8px'}}></div>
                <div style={{height: '24px', width: '10%', background: '#509cf6', marginBottom: '8px'}}></div>
                <div style={{height: '24px', width: '5%', background: '#509cf6', marginBottom: '8px'}}></div>
                <div style={{height: '24px', width: '1%', background: '#509cf6', marginBottom: '8px'}}></div>
            </div>
            <figcaption>Representation of a bar graph showing 12 categories in descending value order.</figcaption>
        </figure>
    );
};

export {BarGraphExample};
