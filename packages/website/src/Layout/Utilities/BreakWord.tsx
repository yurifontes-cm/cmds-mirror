import React, {PureComponent} from 'react';
import {Codeblock} from '@cmds/codeblock';
import {Spacing} from '@cmds/spacing';

class BreakWord extends PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            display: '',
        };
    }

    componentDidMount() {
        document.title = 'Break word | CMDS Website';
    }

    render() {
        return (
            <div className="c-content">
                <div className="doc-description">
                    <Spacing below="xx-large">
                        <Spacing between="base">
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
                        <Codeblock language="css">{'.cmds-g-break-word'}</Codeblock>
                    </div>
                </div>
            </div>
        );
    }
}

export {BreakWord};
