import React, {PureComponent} from 'react';
import {Feedback} from '~components/Feedback';
import {Table, Th, Td} from '@cmds/table';
import {Spacing} from '@cmds/spacing';

class Variables extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className="c-content">
                <Spacing type="outside" size="xx-large">
                    <Spacing type="children">
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                            <div className="cmds-grid__item">
                                <h1 className="doc-h1">Variables</h1>
                            </div>
                            <div className="cmds-grid__item cmds-grid--split">
                                <Feedback componentName="Variables" />
                            </div>
                        </div>
                        <p className="doc-shortdesc">The following table contains all of the variables in CMDS along with their corresponding value.</p>
                    </Spacing>
                </Spacing>
                <div className="c-section">
                    <Spacing type="inside-vertical" size="large">
                        <Table className="c-props-table">
                            <thead>
                                <Th width="70%" textAlign="left">Variable</Th>
                                <Th textAlign="left">Value</Th>
                            </thead>
                            <tbody>
                                <tr>
                                    <Th scope="rowgroup" className="c-props-table__group-heading" colspan="2" textAlign="left">Primary colors</Th>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-dark-grey</code></th>
                                    <Td>
                                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                            <div className="cmds-grid__item">
                                                <div className="c-props-table__swatch" style={{backgroundColor: '#5d5d65'}}></div>
                                            </div>
                                            <div className="cmds-grid__item">#5d5d65</div>
                                        </div>
                                    </Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-grey</code></th>
                                    <Td>
                                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                            <div className="cmds-grid__item">
                                                <div className="c-props-table__swatch" style={{backgroundColor: '#8a8b93'}}></div>
                                            </div>
                                            <div className="cmds-grid__item">#8a8b93</div>
                                        </div>
                                    </Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-medium-grey</code></th>
                                    <Td>
                                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                            <div className="cmds-grid__item">
                                                <div className="c-props-table__swatch" style={{backgroundColor: '#bebec2'}}></div>
                                            </div>
                                            <div className="cmds-grid__item">#bebec2</div>
                                        </div>
                                    </Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-light-grey</code></th>
                                    <Td>
                                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                            <div className="cmds-grid__item">
                                                <div className="c-props-table__swatch" style={{backgroundColor: '#ececed'}}></div>
                                            </div>
                                            <div className="cmds-grid__item">#ececed</div>
                                        </div>
                                    </Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-black</code></th>
                                    <Td>
                                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                            <div className="cmds-grid__item">
                                                <div className="c-props-table__swatch" style={{backgroundColor: '#111324'}}></div>
                                            </div>
                                            <div className="cmds-grid__item">#111324</div>
                                        </div>
                                    </Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-almost-black</code></th>
                                    <Td>
                                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                            <div className="cmds-grid__item">
                                                <div className="c-props-table__swatch" style={{backgroundColor: '#2a2941'}}></div>
                                            </div>
                                            <div className="cmds-grid__item">#2a2941</div>
                                        </div>
                                    </Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-purple</code></th>
                                    <Td>
                                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                            <div className="cmds-grid__item">
                                                <div className="c-props-table__swatch" style={{backgroundColor: '#7856ff'}}></div>
                                            </div>
                                            <div className="cmds-grid__item">#7856ff</div>
                                        </div>
                                    </Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-teal</code></th>
                                    <Td>
                                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                            <div className="cmds-grid__item">
                                                <div className="c-props-table__swatch" style={{backgroundColor: '#51cfdb'}}></div>
                                            </div>
                                            <div className="cmds-grid__item">#51cfdb</div>
                                        </div>
                                    </Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-blue</code></th>
                                    <Td>
                                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                            <div className="cmds-grid__item">
                                                <div className="c-props-table__swatch" style={{backgroundColor: '#65b9ff'}}></div>
                                            </div>
                                            <div className="cmds-grid__item">#65b9ff</div>
                                        </div>
                                    </Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-coral</code></th>
                                    <Td>
                                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                            <div className="cmds-grid__item">
                                                <div className="c-props-table__swatch" style={{backgroundColor: '#ff7055'}}></div>
                                            </div>
                                            <div className="cmds-grid__item">#ff7055</div>
                                        </div>
                                    </Td>
                                </tr>
                            </tbody>
                            <tbody>
                                <tr>
                                    <Th scope="rowgroup" className="c-props-table__group-heading" colspan="2" textAlign="left">Secondary colors</Th>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-periwinkle</code></th>
                                    <Td>
                                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                            <div className="cmds-grid__item">
                                                <div className="c-props-table__swatch" style={{backgroundColor: '#5675dc'}}></div>
                                            </div>
                                            <div className="cmds-grid__item">#5675dc</div>
                                        </div>
                                    </Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-aquamarine</code></th>
                                    <Td>
                                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                            <div className="cmds-grid__item">
                                                <div className="c-props-table__swatch" style={{backgroundColor: '#3cd7ab'}}></div>
                                            </div>
                                            <div className="cmds-grid__item">#3cd7ab</div>
                                        </div>
                                    </Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-green</code></th>
                                    <Td>
                                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                            <div className="cmds-grid__item">
                                                <div className="c-props-table__swatch" style={{backgroundColor: '#a6dc56'}}></div>
                                            </div>
                                            <div className="cmds-grid__item">#a6dc56</div>
                                        </div>
                                    </Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-yellow</code></th>
                                    <Td>
                                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                            <div className="cmds-grid__item">
                                                <div className="c-props-table__swatch" style={{backgroundColor: '#dcbd56'}}></div>
                                            </div>
                                            <div className="cmds-grid__item">#dcbd56</div>
                                        </div>
                                    </Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-tangerine</code></th>
                                    <Td>
                                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                            <div className="cmds-grid__item">
                                                <div className="c-props-table__swatch" style={{backgroundColor: '#dc7e56'}}></div>
                                            </div>
                                            <div className="cmds-grid__item">#dc7e56</div>
                                        </div>
                                    </Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-red</code></th>
                                    <Td>
                                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                            <div className="cmds-grid__item">
                                                <div className="c-props-table__swatch" style={{backgroundColor: '#d63838'}}></div>
                                            </div>
                                            <div className="cmds-grid__item">#d63838</div>
                                        </div>
                                    </Td>
                                </tr>
                            </tbody>
                            <tbody>
                                <tr>
                                    <Th scope="rowgroup" className="c-props-table__group-heading" colspan="2" textAlign="left">Spacing (use with <code>rem($value)</code>)</Th>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-space-tiny</code></th>
                                    <Td>8px</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-space-small</code></th>
                                    <Td>16px</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading">
                                        <p>
                                            <code>$cmds-g-space-base</code><br />
                                            <code>$cmds-g-space-regular</code>
                                        </p>
                                    </th>
                                    <Td>24px</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-space-medium</code></th>
                                    <Td>32px</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-space-large</code></th>
                                    <Td>48px</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-space-x-large</code></th>
                                    <Td>64px</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-space-xx-large</code></th>
                                    <Td>96px</Td>
                                </tr>
                            </tbody>
                            <tbody>
                                <tr>
                                    <Th scope="rowgroup" className="c-props-table__group-heading" colspan="2" textAlign="left">Font stacks</Th>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-family</code></th>
                                    <Td>'Helvetica Neue', sans-serif</Td>
                                </tr>
                            </tbody>
                            <tbody>
                                <tr>
                                    <Th scope="rowgroup" className="c-props-table__group-heading" colspan="2" textAlign="left">Font size (use with <code>rem($value)</code>)</Th>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size-2x-small</code></th>
                                    <Td>12px</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size-x-small</code></th>
                                    <Td>13px</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size-small</code></th>
                                    <Td>14px</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size</code></th>
                                    <Td>16px</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size-large</code></th>
                                    <Td>18px</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size-x-large</code></th>
                                    <Td>24px</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size-2x-large</code></th>
                                    <Td>128x</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size-3x-large</code></th>
                                    <Td>32px</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size-4x-large</code></th>
                                    <Td>40px</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size-5x-large</code></th>
                                    <Td>48px</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size-6x-large</code></th>
                                    <Td>56px</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size-7x-large</code></th>
                                    <Td>72px</Td>
                                </tr>
                            </tbody>
                            <tbody>
                                <tr>
                                    <Th scope="rowgroup" className="c-props-table__group-heading" colspan="2" textAlign="left">Font weight</Th>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-weight-light</code></th>
                                    <Td>300</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-weight-normal</code></th>
                                    <Td>400</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-weight-semi-bold</code></th>
                                    <Td>500</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-weight-bold</code></th>
                                    <Td>700</Td>
                                </tr>
                            </tbody>
                            <tbody>
                                <tr>
                                    <Th scope="rowgroup" className="c-props-table__group-heading" colspan="2" textAlign="left">Layering</Th>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-underneath</code></th>
                                    <Td>-1</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-0</code></th>
                                    <Td>0</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-1</code></th>
                                    <Td>1</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-2</code></th>
                                    <Td>2</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-3</code></th>
                                    <Td>3</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-4</code></th>
                                    <Td>4</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-5</code></th>
                                    <Td>5</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-6</code></th>
                                    <Td>6</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-7</code></th>
                                    <Td>7</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-8</code></th>
                                    <Td>8</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-9</code></th>
                                    <Td>9</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-10</code></th>
                                    <Td>10</Td>
                                </tr>
                            </tbody>
                            <tbody>
                                <tr>
                                    <Th scope="rowgroup" className="c-props-table__group-heading" colspan="2" textAlign="left">Opacity</Th>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-opacity-disabled</code></th>
                                    <Td>0.6</Td>
                                </tr>
                            </tbody>
                            <tbody>
                                <tr>
                                    <Th scope="rowgroup" className="c-props-table__group-heading" colspan="2" textAlign="left">Animation timing</Th>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-transition-base</code></th>
                                    <Td>0.4s</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-transition-fast</code></th>
                                    <Td>0.3s</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-transition-instant</code></th>
                                    <Td>0.2s</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-transition-slow</code></th>
                                    <Td>0.6s</Td>
                                </tr>
                            </tbody>
                            <tbody>
                                <tr>
                                    <Th scope="rowgroup" className="c-props-table__group-heading" colspan="2" textAlign="left">Animation easing</Th>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-transition-ease</code></th>
                                    <Td>cubic-bezier(0.17, 0.67, 0.83, 0.67)</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-transition-ease-in-out</code></th>
                                    <Td>cubic-bezier(0.42, 0, 0.58, 1)</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-transition-ease-out</code></th>
                                    <Td>cubic-bezier(0, 0, 0.58, 1)</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-transition-ease-in</code></th>
                                    <Td>cubic-bezier(0.42, 0, 1, 1)</Td>
                                </tr>
                                <tr>
                                    <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-transition-linear</code></th>
                                    <Td>cubic-bezier(0, 0, 1, 1)</Td>
                                </tr>
                            </tbody>
                        </Table>
                    </Spacing>
                </div>
            </div>
        );
    }
}

export {Variables};
