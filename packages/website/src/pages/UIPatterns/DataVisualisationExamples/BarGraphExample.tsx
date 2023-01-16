import React from 'react';
import './BarGraphExample.scss';

const BarGraphExample = () => {
    return (
        <figure id="bar-graph-example" role="group">
            <div
                style={{
                    padding: '48px',
                    pointerEvents: 'none',
                    overflow: 'hidden',
                    position: 'relative',
                }}
                aria-label="An example of a bar chart, described in detail below">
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
                <p>
                    Representation of a bar graph showing 12 campaigns, as category examples, in descending value order.
                    Below is a tabel detailing the data within the bar chart.
                </p>
                <table width="fit-content">
                    <tr>
                        <th>Campaign</th>
                        <th>Delivered</th>
                    </tr>
                    <tr>
                        <td>Hello World</td>
                        <td>100</td>
                    </tr>
                    <tr>
                        <td>Spring campaign</td>
                        <td>95</td>
                    </tr>
                    <tr>
                        <td>Christmas sale</td>
                        <td>88</td>
                    </tr>
                    <tr>
                        <td>Summer campaign</td>
                        <td>70</td>
                    </tr>
                    <tr>
                        <td>Winter campaign</td>
                        <td>70</td>
                    </tr>
                    <tr>
                        <td>EOFYS</td>
                        <td>65</td>
                    </tr>
                    <tr>
                        <td>New release</td>
                        <td>64</td>
                    </tr>
                    <tr>
                        <td>September newsletter</td>
                        <td>63</td>
                    </tr>
                    <tr>
                        <td>October newsletter</td>
                        <td>20</td>
                    </tr>
                    <tr>
                        <td>January newsletter</td>
                        <td>10</td>
                    </tr>
                    <tr>
                        <td>August newsletter</td>
                        <td>5</td>
                    </tr>
                    <tr>
                        <td>July newsletter</td>
                        <td>1</td>
                    </tr>
                </table>
            </figcaption>
        </figure>
    );
};

export {BarGraphExample};
