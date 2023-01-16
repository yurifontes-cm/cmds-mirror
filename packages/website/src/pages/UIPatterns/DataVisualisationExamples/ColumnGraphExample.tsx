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
                }}
                aria-label="An example of a column chart, described in detail below">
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
                    <p style={{width: '20%', textAlign: 'center'}}>21st Nov</p>
                    <p style={{width: '20%', textAlign: 'center'}}>22nd Nov</p>
                    <p style={{width: '20%', textAlign: 'center'}}>23rd Nov</p>
                </div>
            </div>
            <figcaption>
                <p>
                    Representation of a column graph showing 5 days, as example categories, with different values. Below
                    is a tabel detailing the data within the bar chart.
                </p>
                <table width="fit-content">
                    <tr>
                        <th>Date</th>
                        <th>Opens</th>
                    </tr>
                    <tr>
                        <td>19th Nov</td>
                        <td>100</td>
                    </tr>
                    <tr>
                        <td>20th Nov</td>
                        <td>70</td>
                    </tr>
                    <tr>
                        <td>21st Nov</td>
                        <td>95</td>
                    </tr>
                    <tr>
                        <td>22nd Nov</td>
                        <td>20</td>
                    </tr>
                    <tr>
                        <td>23rd Nov</td>
                        <td>60</td>
                    </tr>
                </table>
            </figcaption>
        </figure>
    );
};

export {ColumnGraphExample};
