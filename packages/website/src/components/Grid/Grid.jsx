import React, {PureComponent} from 'react';
import {CodeBlock, CodeBlockExample} from '../CodeBlock';
import {Spacing} from '@cmds/spacing';
import {Feedback} from '~components/Feedback';
import './Grid.scss';

class Grid extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className="doc-o-content">
                <Spacing type="outside" size="xx-large">
                    <Spacing type="children">
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                            <div className="cmds-grid__item">
                                <h1 className="doc-h1">Grid</h1>
                            </div>
                            <div className="cmds-grid__item cmds-grid--split">
                                <Feedback componentName="Grid" />
                            </div>
                        </div>
                        <p className="doc-shortdesc">The CMDS grid system is used to lay out UI on a page or on parts of a page. It is based on a 12-column grid, but there is also an option for a fluid grid. Different sized gutters can be applied on both the horizontal and vertical axis.</p>
                    </Spacing>
                </Spacing>

                <p>By default the grid columns are of fixed size (i.e. columns set to pixel values). <code>cmds-grid-&lt;number&gt;</code> is assigned to each grid item, where the number represents a fraction of the 12-column grid.</p>
                <p>When not using all of the available space, <code>cmds-grid--split</code> will push the content to the opposite end of the x-axis, leaving a gap and “splitting” the grid.</p>
                <p>Nested grids can be created by adding a new grid directly inside of a grid item.</p>

                <div className="doc-c-example">
                    <CodeBlockExample
                        codeString={`<div className="cmds-grid">
    <div className="cmds-grid-8">Main</div>
    <aside className="cmds-grid-4">Sidebar</aside>
</div>`}
                        id="grid-2col"
                        title="2 Columns"
                    >
                        <div className="cmds-grid cmds-grid--doc">
                            <div className="cmds-grid-8 cmds-grid--doc__item cmds-grid--doc__item--border">
                                Main
                            </div>
                            <aside className="cmds-grid-4 cmds-grid--doc__item cmds-grid--doc__item--border">
                                Sidebar
                            </aside>
                        </div>
                    </CodeBlockExample>
                </div>

                <div className="doc-c-example">
                    <CodeBlockExample
                        codeString={`<div className="cmds-grid cmds-grid--h-center">
    <div className="cmds-grid-2">cmds-grid-2</div>
    <div className="cmds-grid-2">cmds-grid-2</div>
</div>`}
                        id="grid-2col-horizontal-center"
                        title="2 Columns - horizontally center"
                    >
                        <div className="cmds-grid cmds-grid--h-center cmds-grid--doc">
                            <div className="cmds-grid-2 cmds-grid--doc__item cmds-grid--doc__item--border">
                                cmds-grid-2
                            </div>
                            <div className="cmds-grid-2 cmds-grid--doc__item cmds-grid--doc__item--border">
                                cmds-grid-2
                            </div>
                        </div>
                    </CodeBlockExample>
                </div>

                <div className="doc-c-example">
                    <CodeBlockExample
                        codeString={`<div className="cmds-grid">
    <div className="cmds-grid-2">cmds-grid-2</div>
    <div className="cmds-grid-2">cmds-grid-2</div>
    <div className="cmds-grid-3 cmds-grid--split">cmds-grid-3</div>
    <div className="cmds-grid-4">cmds-grid-4</div>
</div>`}
                        id="grid-split-col"
                        title="Split Columns"
                    >
                        <div className="cmds-grid cmds-grid--doc">
                            <div className="cmds-grid-2 cmds-grid--doc__item cmds-grid--doc__item--border">
                                cmds-grid-2
                            </div>
                            <div className="cmds-grid-2 cmds-grid--doc__item cmds-grid--doc__item--border">
                                cmds-grid-2
                            </div>
                            <div className="cmds-grid-3 cmds-grid--split cmds-grid--doc__item cmds-grid--doc__item--border">
                                cmds-grid-3
                            </div>
                            <div className="cmds-grid-4 cmds-grid--doc__item cmds-grid--doc__item--border">
                                cmds-grid-4
                            </div>
                        </div>
                    </CodeBlockExample>
                </div>

                <div className="doc-c-example">
                    <CodeBlockExample
                        codeString={`<div className="cmds-grid">
    <div className="cmds-grid-8">
        Main
        <div className="cmds-grid">
            <div className="cmds-grid-4">
                Card
            </div>
            <div className="cmds-grid-4">
                Card
            </div>
            <div className="cmds-grid-4">
                Card
            </div>
        </div>
    </div>
    <aside className="cmds-grid-4">Sidebar</aside>
</div>`}
                        id="grid-nested"
                        title="Nested grid example"
                    >
                        <div className="cmds-grid cmds-grid--doc">
                            <div className="cmds-grid-8 cmds-grid--doc__item cmds-grid--doc__item--border">
                                Main
                                <div className="cmds-grid">
                                    <div className="cmds-grid-4 cmds-grid--doc__item cmds-grid--doc__item--border">
                                        Card
                                    </div>
                                    <div className="cmds-grid-4 cmds-grid--doc__item cmds-grid--doc__item--border">
                                        Card
                                    </div>
                                    <div className="cmds-grid-4 cmds-grid--doc__item cmds-grid--doc__item--border">
                                        Card
                                    </div>
                                </div>
                            </div>
                            <aside className="cmds-grid-4 cmds-grid--doc__item cmds-grid--doc__item--border">
                                Sidebar
                            </aside>
                        </div>
                    </CodeBlockExample>
                </div>

                <div className="c-section c-section--description">
                    <h2 className="doc-h2">Fluid grid</h2>
                    <p>To get a fluid and fractional grid that fills your container, use the <code>cmds-grid--fluid</code> class modifier. Use <code>cmds-grid--wrap</code> to allow the items to wrap.</p>
                    <p>All direct children in a fluid grid container must have the class <code>cmds-grid__item</code>. This should behave as the outermost wrapper of the content of that grid item: you must separate layout from content.</p>
                    <p>Nested grids can be created by adding a new grid directly inside of a <code>cmds-grid__item</code>.</p>
                </div>

                <div className="doc-c-example">
                    <CodeBlockExample
                        codeString={`<div className="cmds-grid cmds-grid--gutter-h cmds-grid--gutter-v cmds-grid--wrap cmds-grid--fluid">
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
</div>`}
                        id="fluid-grid"
                        title="Fluid grid example with wrap"
                    >
                        <div className="cmds-grid cmds-grid--gutter-h cmds-grid--gutter-v cmds-grid--wrap cmds-grid--fluid cmds-grid--doc">
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                        </div>
                    </CodeBlockExample>
                </div>

                <div className="c-section c-section--description">
                    <h2 className="doc-h2">Grid gutters</h2>
                    <p>Adding a vertical or horizontal gutter to your grid can be done by adding <code>cmds-grid--gutter-&lt;direction&gt;-&lt;size&gt;</code> to your grid (<code>cmds-grid</code>).</p>
                    <p>Replace <code>&lt;direction&gt;-&lt;size&gt;</code> with one of the following options:</p>
                    <h3 className="doc-h3">Vertical gutter</h3>
                    <ul>
                        <li><code>v-x-small</code></li>
                        <li><code>v-small</code></li>
                        <li><code>v</code> (base)</li>
                        <li><code>v-large</code></li>
                        <li><code>v-x-large</code></li>
                        <li><code>v-2x-large</code></li>
                        <li><code>v-3x-large</code></li>
                        <li><code>v-4x-large</code></li>
                        <li><code>v-5x-large</code></li>
                    </ul>
                    <h3 className="doc-h3">Horizontal gutter</h3>
                    <ul>
                        <li><code>h-x-small</code></li>
                        <li><code>h-small</code></li>
                        <li><code>h</code> (base)</li>
                        <li><code>h-large</code></li>
                        <li><code>h-x-large</code></li>
                        <li><code>h-2x-large</code></li>
                        <li><code>h-3x-large</code></li>
                        <li><code>h-4x-large</code></li>
                        <li><code>h-5x-large</code></li>
                    </ul>
                </div>

                <div className="doc-c-example">
                    <CodeBlockExample
                        codeString={`<div className="cmds-grid cmds-grid--gutter-h-large cmds-grid--wrap cmds-grid--fluid">
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>grid item</div>
    </div>
</div>`}
                        id="grid-gutter"
                        title="Fluid grid example with large horizontal gutters"
                    >
                        <div className="cmds-grid cmds-grid--gutter-h-large cmds-grid--wrap cmds-grid--fluid cmds-grid--doc">
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">grid item</div>
                            </div>
                        </div>
                    </CodeBlockExample>
                </div>

                <div className="doc-c-example">
                    <CodeBlockExample
                        codeString={`<div className="cmds-grid cmds-grid--gutter-h-small cmds-grid--gutter-v-large cmds-grid--wrap cmds-grid--fluid">
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
</div>`}
                        id="grid-gutter-2"
                        title="Fluid grid example with large vertical gutters, small horizontal gutters"
                    >
                        <div className="cmds-grid cmds-grid--gutter-h-small cmds-grid--gutter-v-large cmds-grid--wrap cmds-grid--fluid cmds-grid--doc">
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                        </div>
                    </CodeBlockExample>
                </div>

                <div className="doc-c-example">
                    <CodeBlockExample
                        codeString={`<div className="cmds-grid cmds-grid--gutter-h-x-large cmds-grid--gutter-v-x-large cmds-grid--wrap cmds-grid--fluid">
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
    <div className="cmds-grid__item">
        <div>big grid item</div>
    </div>
</div>`}
                        id="grid-gutter-x-large"
                        title="Fluid grid example with x-large vertical and horizontal gutters"
                    >
                        <div className="cmds-grid cmds-grid--gutter-h-x-large cmds-grid--gutter-v-x-large cmds-grid--wrap cmds-grid--fluid cmds-grid--doc">
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                            <div className="cmds-grid__item">
                                <div className="cmds-grid--doc__item">big grid item</div>
                            </div>
                        </div>
                    </CodeBlockExample>
                </div>

                <div className="doc-c-example">
                    <CodeBlockExample
                        codeString={`<div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
    <div className="cmds-grid-4">cmds-grid-4</div>
    <div className="cmds-grid-4">cmds-grid-4</div>
    <div className="cmds-grid-4">cmds-grid-4</div>
    <div className="cmds-grid-4">cmds-grid-4</div>
    <div className="cmds-grid-4">cmds-grid-4</div>
    <div className="cmds-grid-4">cmds-grid-4</div>
    <div className="cmds-grid-4">cmds-grid-4</div>
    <div className="cmds-grid-4">cmds-grid-4</div>
    <div className="cmds-grid-4">cmds-grid-4</div>
    <div className="cmds-grid-4">cmds-grid-4</div>
</div>`}
                        id="grid-fluid-3col"
                        title="Fixed 3-column layout with fluid grid"
                    >
                        <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--doc">
                            <div className="cmds-grid-4">
                                <div className="cmds-grid--doc__item">cmds-grid-4</div>
                            </div>
                            <div className="cmds-grid-4">
                                <div className="cmds-grid--doc__item">cmds-grid-4</div>
                            </div>
                            <div className="cmds-grid-4">
                                <div className="cmds-grid--doc__item">cmds-grid-4</div>
                            </div>
                            <div className="cmds-grid-4">
                                <div className="cmds-grid--doc__item">cmds-grid-4</div>
                            </div>
                            <div className="cmds-grid-4">
                                <div className="cmds-grid--doc__item">cmds-grid-4</div>
                            </div>
                            <div className="cmds-grid-4">
                                <div className="cmds-grid--doc__item">cmds-grid-4</div>
                            </div>
                            <div className="cmds-grid-4">
                                <div className="cmds-grid--doc__item">cmds-grid-4</div>
                            </div>
                            <div className="cmds-grid-4">
                                <div className="cmds-grid--doc__item">cmds-grid-4</div>
                            </div>
                            <div className="cmds-grid-4">
                                <div className="cmds-grid--doc__item">cmds-grid-4</div>
                            </div>
                            <div className="cmds-grid-4">
                                <div className="cmds-grid--doc__item">cmds-grid-4</div>
                            </div>
                        </div>
                    </CodeBlockExample>
                </div>

                <div className="c-section">
                    <h2 className="doc-h2">Grid classes reference table</h2>
                </div>

                <div>
                    <div className="c-section">
                        <h3 className="doc-h3">Base</h3>
                    </div>
                    <div className="doc-o-container doc-o-container--wider">
                        <table className="doc-c-table">
                            <tbody>
                                <tr>
                                    <td>.cmds-grid</td>
                                    <td>Used for the grid container.</td>
                                </tr>
                                <tr>
                                    <td>.cmds-grid-#</td>
                                    <td>
                                        Used for the grid items. It ranges from 1 to 12.<br />
                                        <strong>N.B.</strong> at the moment, mixing different grid items (e.g., cmds-grid-2 along with
                                        cmds-grid-4) may break the grid layout.
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div>
                    <div className="c-section">
                        <h3 className="doc-h3">Modifiers</h3>
                    </div>
                    <div className="doc-o-container doc-o-container--wider">
                        <table className="doc-c-table">
                            <tbody>
                                <tr>
                                    <td>.cmds-grid--wrap</td>
                                    <td>Allow the grid items flowed into multiple lines.</td>
                                </tr>
                                <tr>
                                    <td>.cmds-grid--split</td>
                                    <td>
                                        <strong>Should be used in the grid item.</strong> The positive free space will be taken up to the
                                        left dimension and the last flex item(s) will be pushed to the right.
                                    </td>
                                </tr>
                                <tr>
                                    <td>.cmds-grid--fluid</td>
                                    <td>
                                        Set the grid container to 100% width with no max-width. The width can be set in the component level.
                                    </td>
                                </tr>
                                <tr>
                                    <td>.cmds-grid--v-center</td>
                                    <td>Center the grid items vertically.</td>
                                </tr>
                                <tr>
                                    <td>.cmds-grid--h-space-between</td>
                                    <td>Space the grid items equally, horizontally.</td>
                                </tr>
                                <tr>
                                    <td>.cmds-grid--h-center</td>
                                    <td>Center the grid items horizontally.</td>
                                </tr>
                                <tr>
                                    <td>.cmds-grid--gutter-v-#size</td>
                                    <td>Applies a fixed vertical gutter to grid items.</td>
                                </tr>
                                <tr>
                                    <td>.cmds-grid--gutter-h-#size</td>
                                    <td>Applies a fixed horizontal gutter to grid items.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="c-section">
                    <Spacing type="children">
                        <h3 className="doc-h3">Debug</h3>
                        <p>To display the grid guideline, locate to @cmds/css-global/src/imports/grid.scss and change to:</p>
                        <CodeBlock>$cmds-grid: ( debug: true, );</CodeBlock>
                    </Spacing>
                </div>
            </div>
        );
    }
}

export {Grid};
