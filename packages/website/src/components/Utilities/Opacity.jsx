import React, {PureComponent} from 'react';
import {CodeBlock} from '../CodeBlock';

class Opacity extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {

        return (
            <div className="doc-o-content">
                <div className="doc-o-container">
                    <h1 className="doc-h1">Opacity</h1>
                    <div className="c-section--description">
                        <p>Opacity is used to modify an element’s translucency in certain scenarios.</p>
                        <h2 className="doc-h2">Disabled state</h2>
                        <p>This opacity value should only be used for an element’s disabled state.</p>
                        <CodeBlock>
                            $cmds-g-opacity-disabled: 0.6;
                        </CodeBlock>
                    </div>
                </div>
            </div>
        );
    }
}

export {Opacity};
