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
                <Spacing outsideSize="xx-large">
                    <Spacing childrenSize="base">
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
                    <Spacing insideVerticalSize="large">
                        <div className="c-props-table">
                            <Table hasBorderBottom={true}>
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
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#5d5d65'}} />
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
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#8a8b93'}} />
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
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#bebec2'}} />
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
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#ececed'}} />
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
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#111324'}} />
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
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#2a2941'}} />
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
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#7856ff'}} />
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
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#51cfdb'}} />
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
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#65b9ff'}} />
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
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#ff7055'}} />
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
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#5675dc'}} />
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
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#3cd7ab'}} />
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
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#a6dc56'}} />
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
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#dcbd56'}} />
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
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#dc7e56'}} />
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
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#d63838'}} />
                                                </div>
                                                <div className="cmds-grid__item">#d63838</div>
                                            </div>
                                        </Td>
                                    </tr>
                                </tbody>
                                <tbody>
                                    <tr>
                                        <Th scope="rowgroup" className="c-props-table__group-heading" colspan="2" textAlign="left">
                                            <span role="img" aria-label="Caution: use legacy values as a last resort">⚠️</span> Legacy colors</Th>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-grey-50</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#fafafb'}} />
                                                </div>
                                                <div className="cmds-grid__item">#fafafb</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-grey-100</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#f5f6f8'}} />
                                                </div>
                                                <div className="cmds-grid__item">#f5f6f8</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-grey-200</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#e9ebef'}} />
                                                </div>
                                                <div className="cmds-grid__item">#e9ebef</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-grey-300</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#d2d7df'}} />
                                                </div>
                                                <div className="cmds-grid__item">#d2d7df</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-grey-400</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#c7cdd6'}} />
                                                </div>
                                                <div className="cmds-grid__item">#c7cdd6</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-grey-500</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#bcc3ce'}} />
                                                </div>
                                                <div className="cmds-grid__item">#bcc3ce</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-grey-600</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#a5afbe'}} />
                                                </div>
                                                <div className="cmds-grid__item">#a5afbe</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-grey-700</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#8e9aad'}} />
                                                </div>
                                                <div className="cmds-grid__item">#8e9aad</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-grey-800</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#717a8a'}} />
                                                </div>
                                                <div className="cmds-grid__item">#717a8a</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-grey-900</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#434d5d'}} />
                                                </div>
                                                <div className="cmds-grid__item">#434d5d</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-green-50</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#f3fbf7'}} />
                                                </div>
                                                <div className="cmds-grid__item">#f3fbf7</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-green-100</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#bae8cf'}} />
                                                </div>
                                                <div className="cmds-grid__item">#bae8cf</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-green-200</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#98ddb8'}} />
                                                </div>
                                                <div className="cmds-grid__item">#98ddb8</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-green-300</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#76d1a1'}} />
                                                </div>
                                                <div className="cmds-grid__item">#76d1a1</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-green-400</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#23c576'}} />
                                                </div>
                                                <div className="cmds-grid__item">#23c576</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-green-500</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#1bb362'}} />
                                                </div>
                                                <div className="cmds-grid__item">#1bb362</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-green-600</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#14a553'}} />
                                                </div>
                                                <div className="cmds-grid__item">#14a553</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-green-700</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#0e9843'}} />
                                                </div>
                                                <div className="cmds-grid__item">#0e9843</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-green-800</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#088a35'}} />
                                                </div>
                                                <div className="cmds-grid__item">#088a35</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-green-900</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#016a19'}} />
                                                </div>
                                                <div className="cmds-grid__item">#016a19</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-blue-50</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#eef5ff'}} />
                                                </div>
                                                <div className="cmds-grid__item">#eef5ff</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-blue-100</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#cae1fc'}} />
                                                </div>
                                                <div className="cmds-grid__item">#cae1fc</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-blue-200</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#b0d2fb'}} />
                                                </div>
                                                <div className="cmds-grid__item">#b0d2fb</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-blue-300</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#96c4fa'}} />
                                                </div>
                                                <div className="cmds-grid__item">#96c4fa</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-blue-400</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#63b1f9'}} />
                                                </div>
                                                <div className="cmds-grid__item">#63b1f9</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-blue-500</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#509cf6'}} />
                                                </div>
                                                <div className="cmds-grid__item">#509cf6</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-blue-600</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#428cf4'}} />
                                                </div>
                                                <div className="cmds-grid__item">#428cf4</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-blue-700</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#347df1'}} />
                                                </div>
                                                <div className="cmds-grid__item">#347df1</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-blue-800</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#266ef0'}} />
                                                </div>
                                                <div className="cmds-grid__item">#266ef0</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-blue-900</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#104ce8'}} />
                                                </div>
                                                <div className="cmds-grid__item">#104ce8</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-sky-blue-500</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#19a9e5'}} />
                                                </div>
                                                <div className="cmds-grid__item">#19a9e5</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-red-50</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#fef7f6'}} />
                                                </div>
                                                <div className="cmds-grid__item">#fef7f6</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-red-100</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#f9cbc7'}} />
                                                </div>
                                                <div className="cmds-grid__item">#f9cbc7</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-red-200</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#f5b1ab'}} />
                                                </div>
                                                <div className="cmds-grid__item">#f5b1ab</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-red-300</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#f2988f'}} />
                                                </div>
                                                <div className="cmds-grid__item">#f2988f</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-red-400</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#f26d5c'}} />
                                                </div>
                                                <div className="cmds-grid__item">#f26d5c</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-red-500</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#e85244'}} />
                                                </div>
                                                <div className="cmds-grid__item">#e85244</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-red-600</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#e24437'}} />
                                                </div>
                                                <div className="cmds-grid__item">#e24437</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-red-700</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#dd362a'}} />
                                                </div>
                                                <div className="cmds-grid__item">#dd362a</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-red-800</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#d8281e'}} />
                                                </div>
                                                <div className="cmds-grid__item">#d8281e</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-red-900</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#ad0201'}} />
                                                </div>
                                                <div className="cmds-grid__item">#ad0201</div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-color-orange-500</code></th>
                                        <Td>
                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                <div className="cmds-grid__item">
                                                    <div className="c-props-table__swatch" style={{backgroundColor: '#fb911b'}} />
                                                </div>
                                                <div className="cmds-grid__item">#fb911b</div>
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
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size--x-small</code></th>
                                        <Td>12px</Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size--small</code></th>
                                        <Td>14px</Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size</code></th>
                                        <Td>16px</Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size--large</code></th>
                                        <Td>18px</Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size--x-large</code></th>
                                        <Td>24px</Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size--2x-large</code></th>
                                        <Td>36px</Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size--3x-large</code></th>
                                        <Td>42px</Td>
                                    </tr>
                                </tbody>
                                <tbody>
                                    <tr>
                                        <Th scope="rowgroup" className="c-props-table__group-heading" colspan="2" textAlign="left">Font weight</Th>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-weight--normal</code></th>
                                        <Td>400</Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-weight--medium</code></th>
                                        <Td>500</Td>
                                    </tr>
                                </tbody>
                                <tbody>
                                    <tr>
                                        <Th scope="rowgroup" className="c-props-table__group-heading" colspan="2" textAlign="left">
                                            <span role="img" aria-label="Caution: use legacy values as a last resort">⚠️</span> Legacy font weight</Th>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-weight-light</code></th>
                                        <Td>300</Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-weight-bold</code></th>
                                        <Td>700</Td>
                                    </tr>
                                </tbody>
                                <tbody>
                                    <tr>
                                        <Th scope="rowgroup" className="c-props-table__group-heading" colspan="2" textAlign="left">
                                            <span role="img" aria-label="Caution: use legacy values as a last resort">⚠️</span> Legacy font size (use with <code>rem($value)</code>)</Th>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size-x-small</code></th>
                                        <Td>13px</Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-font-size-2x-large</code></th>
                                        <Td>28px</Td>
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
                                        <Th scope="rowgroup" className="c-props-table__group-heading" colspan="2" textAlign="left">Layering (see <a href="/#/layering/">explanations of usage</a>)</Th>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-underneath</code></th>
                                        <Td>-1</Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-loader</code></th>
                                        <Td>2</Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-sticky</code></th>
                                        <Td>3</Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-popover</code></th>
                                        <Td>4</Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-context-menu</code></th>
                                        <Td>5</Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-page-progress</code></th>
                                        <Td>7</Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-overlay</code></th>
                                        <Td>8</Td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="c-props-table__row-heading"><code>$cmds-g-layer-notification</code></th>
                                        <Td>9</Td>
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
                        </div>
                    </Spacing>
                </div>
            </div>
        );
    }
}

export {Variables};
