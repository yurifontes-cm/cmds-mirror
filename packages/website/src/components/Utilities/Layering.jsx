import React, {PureComponent} from 'react';
import {CodeBlock} from '../CodeBlock';

class Layering extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {

        return (
            <div className="doc-o-content">
                <div className="doc-o-container">
                    <h1 className="doc-h1">Layering</h1>
                    <div className="c-section--description">
                        <p>The <code>z-index</code> property specifies how an element is layered on the z-axis (see the <a href="https://cssguide.campmon.com/#/layering/stacking-context/">CSS Guide on stacking context</a> for more detail).</p>
                        <p>This property should only be specified if an element needs a higher stacking order to be visible on top of other elements, and the variable corresponding to the smallest possible value should be chosen.</p>
                        <div class="c-codeblock">
                            <pre><code>$cmds-g-layer-underneath: -1;<br />
$cmds-g-layer-0: 0;<br />
$cmds-g-layer-1: 1;<br />
$cmds-g-layer-2: 2;<br />
$cmds-g-layer-3: 3;<br />
$cmds-g-layer-4: 4;<br />
$cmds-g-layer-5: 5;<br />
$cmds-g-layer-6: 6;<br />
$cmds-g-layer-7: 7;<br />
$cmds-g-layer-8: 8;<br />
$cmds-g-layer-9: 9;<br />
$cmds-g-layer-10: 10;<br />
                            </code></pre>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export {Layering};
