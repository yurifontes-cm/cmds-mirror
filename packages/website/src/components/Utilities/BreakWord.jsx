import React, {PureComponent} from 'react';
import {CodeBlock} from '../CodeBlock';

class BreakWord extends PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            display: '',
        };
    }

    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container">
                    <h1 className="doc-h1">Break word</h1>
                    <p>Classes that are used to break an extremely long word.</p>
                    <div className="cmds-spacing--outer-large">
                        <h2 className="doc-h2">With break word</h2>
                        <div className="cmds-g-break-word"
                            style={{maxWidth: '200px', border: '1px solid #ddd'}}>
                            <p>Donaudampfschifffahrtselektrizitätenhauptbetriebswerk</p>
                        </div>

                        <h2 className="doc-h2">Without break word</h2>
                        <div style={{maxWidth: '200px', border: '1px solid #ddd'}}>
                            <p>Donaudampfschifffahrtselektrizitätenhauptbetriebswerk</p>
                        </div>
                    </div>

                    <div>
                        <CodeBlock>{'.cmds-g-break-word'}</CodeBlock>
                    </div>
                </div>
            </div>
        );
    }
}

export {BreakWord};
