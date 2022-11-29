import React from 'react';
import './BarGraphExample.scss';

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
                <div style={{display: 'flex'}}>
                    <div className="c-bar-category">
                        <p>Hello World</p>
                        <p>Spring campaign</p>
                        <p>Christmas sale</p>
                        <p>Summer campaign</p>
                        <p>Winter campaign</p>
                        <p>EOYFS</p>
                        <p>New release</p>
                        <p>September newsletter</p>
                        <p>October newsletter</p>
                        <p>January newsletter</p>
                        <p>August newsletter</p>
                        <p>July newsletter</p>
                    </div>
                    <div className="c-bar-values">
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
                </div>
            </div>
            <figcaption>
                Representation of a bar graph showing 12 campaigns, as category examples, in descending value order.
            </figcaption>
        </figure>
    );
};

export {BarGraphExample};
