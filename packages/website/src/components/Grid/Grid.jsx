import React, {PureComponent} from 'react';
import {CodeBlock, CodeBlockExample} from '../CodeBlock';
import {Feedback} from '~components/Feedback';
import './Grid.scss';

class Grid extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container c-section--description">
                    <h1 className="doc-h1">Grid</h1>
                    <p>The CMDS grid system is based on a 12-column grid.</p>
                    <p>
                        By default the grid columns are of fixed size (i.e. columns set to pixel values). To get a fluid and fractional grid
                        that fills your container, you can use the <code>cmds-grid--fluid</code> class modifier.
                    </p>
                    <p>All direct children in a grid container – that is, the grid items – must have the class
                        <code>cmds-grid__item</code>, and this should behave as the outermost wrapper of the content of that grid item.</p>
                    <p>Nested grids can be created by adding a new grid directly inside of a <code>cmds-grid__item</code>.</p>
                </div>

                <div className="doc-o-container">
                    <h2 className="doc-h2">Examples</h2>
                </div>

                <div className="doc-c-example">
                    <CodeBlockExample
                        codeString={`<div className="cmds-grid">
    <div className="cmds-grid-8">Main</div>
    <aside className="cmds-grid-4">Sidebar</aside>
</div>`}
                        id="grid-2col"
                        title="2 Columns"
                    >
                        <div className="cmds-grid cmds-grid--doc doc--style">
                            <div className="cmds-grid-8">Main</div>
                            <aside className="cmds-grid-4">Sidebar</aside>
                        </div>
                    </CodeBlockExample>
                </div>

                <div className="doc-c-example">
                    <CodeBlockExample
                        codeString={`<div className="cmds-grid cmds-grid--h-center">
    <div className="cmds-grid-2">2 grid</div>
    <div className="cmds-grid-2">2 grid</div>
</div>`}
                        id="grid-2col-horizontal-center"
                        title="2 Columns - horizontally center"
                    >
                        <div className="cmds-grid cmds-grid--h-center cmds-grid--doc doc--style">
                            <div className="cmds-grid-2">2 grid</div>
                            <div className="cmds-grid-2">2 grid</div>
                        </div>
                    </CodeBlockExample>
                </div>

                <div className="doc-c-example">
                    <CodeBlockExample
                        codeString={`<div className="cmds-grid">
    <div className="cmds-grid-2">2 grid</div>
    <div className="cmds-grid-2">2 grid</div>
    <div className="cmds-grid-3 cmds-grid--split">3 grid</div>
    <div className="cmds-grid-4">4 grid</div>
</div>`}
                        id="grid-split-col"
                        title="Split Columns"
                    >
                        <div className="cmds-grid cmds-grid--doc doc--style">
                            <div className="cmds-grid-2">2 grid</div>
                            <div className="cmds-grid-2">2 grid</div>
                            <div className="cmds-grid-3 cmds-grid--split">3 grid</div>
                            <div className="cmds-grid-4">4 grid</div>
                        </div>
                    </CodeBlockExample>
                </div>

                <div className="doc-c-example">
                    <CodeBlockExample
                        codeString={`<div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
    <div className="cmds-grid-4">4 grid</div>
    <div className="cmds-grid-4">4 grid</div>
    <div className="cmds-grid-4">4 grid</div>
    <div className="cmds-grid-4">4 grid</div>
    <div className="cmds-grid-4">4 grid</div>
    <div className="cmds-grid-4">4 grid</div>
    <div className="cmds-grid-4">4 grid</div>
    <div className="cmds-grid-4">4 grid</div>
    <div className="cmds-grid-4">4 grid</div>
    <div className="cmds-grid-4">4 grid</div>
</div>`}
                        id="grid-fluid-3col"
                        title="Card grid with fluid layout - 3 columns"
                    >
                        <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--doc doc--style">
                            <div className="cmds-grid-4">4 grid</div>
                            <div className="cmds-grid-4">4 grid</div>
                            <div className="cmds-grid-4">4 grid</div>
                            <div className="cmds-grid-4">4 grid</div>
                            <div className="cmds-grid-4">4 grid</div>
                            <div className="cmds-grid-4">4 grid</div>
                            <div className="cmds-grid-4">4 grid</div>
                            <div className="cmds-grid-4">4 grid</div>
                            <div className="cmds-grid-4">4 grid</div>
                            <div className="cmds-grid-4">4 grid</div>
                        </div>
                    </CodeBlockExample>
                </div>

                <div className="doc-o-container">
                    <h2 className="doc-h2">Classes</h2>
                </div>

                <div>
                    <div className="doc-o-container">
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
                    <div className="doc-o-container">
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

                <div className="doc-o-container  cmds-spacing--outer-4x-large">
                    <div className="cmds-spacing--auto">
                        <h3 className="doc-h3">Debug</h3>
                        <p>To display the grid guideline, locate to @cmds/css-global/src/imports/grid.scss and change to:</p>
                        <CodeBlock>$cmds-grid: ( debug: true, );</CodeBlock>
                    </div>
                </div>

                <div className="doc-o-container doc-o-container--wider  cmds-spacing--outer-4x-large">
                    <Feedback componentName="Grid" />
                </div>
            </div>
        );
    }
}

export {Grid};
