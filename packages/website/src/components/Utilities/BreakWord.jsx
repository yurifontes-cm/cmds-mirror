import React, {PureComponent} from 'react';
import {CodeBlock} from '../CodeBlock';
import {Spacing} from '@cmds/spacing';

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
                <div className="doc-description">
                    <Spacing type="outside" size="xx-large">
                        <Spacing type="children">
                            <h1 className="doc-h1">Break word</h1>
                            <p className="doc-shortdesc">Classes that are used to break an extremely long word.</p>
                        </Spacing>
                    </Spacing>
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
