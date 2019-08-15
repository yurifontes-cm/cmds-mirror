import React, {PureComponent} from 'react';
import {CodeBlock} from '../CodeBlock';
import {Spacing} from '@cmds/spacing';

class Visibility extends PureComponent {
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
                    <Spacing type="outside" size="xx-large">
                        <Spacing type="children">
                            <h1 className="doc-h1">Visibility</h1>
                            <p className="doc-shortdesc">CSS classes that are used to modify the visibility of an existing element.</p>
                        </Spacing>
                    </Spacing>

                    <h2 className="doc-h2">Visually hidden</h2>
                    <p className="cmds-spacing--outer-large">
                        Prevent an element from being displayed on the screen. When the element is focussed, it will be visible.
                    </p>
                    <div>
                        <CodeBlock>
                            {'.cmds-g-visuallyhidden'}
                        </CodeBlock>
                    </div>

                    <h2 className="doc-h2">Hidden</h2>
                    <p className="cmds-spacing--outer-large">Hide an element from both screenreaders and browsers.</p>
                    <div>
                        <CodeBlock>
                            {'.cmds-g-hidden'}
                        </CodeBlock>
                    </div>

                    <h2 className="doc-h2">Invisible</h2>
                    <p className="cmds-spacing--outer-large">Hide an element visually and from screenreaders, but maintain layout.</p>
                    <div>
                        <CodeBlock>
                            {'.cmds-g-invisible'}
                        </CodeBlock>
                    </div>
                </div>
            </div>
        );
    }
}

export {Visibility};
