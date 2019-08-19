import React, {PureComponent} from 'react';
import {CodeBlock} from '../CodeBlock';
import {Spacing} from '@cmds/spacing';

class Opacity extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {

        return (
            <div className="doc-o-content">
                <div className="doc-o-container">
                    <Spacing type="outside" size="xx-large">
                        <Spacing type="children">
                            <h1 className="doc-h1">Opacity</h1>
                            <p className="doc-shortdesc">Opacity is used to modify an element’s translucency in certain scenarios.</p>
                        </Spacing>
                    </Spacing>
                    <h2 className="doc-h2">Disabled state</h2>
                    <p>This opacity value should only be used for an element’s disabled state.</p>
                    <CodeBlock>
                        $cmds-g-opacity-disabled: 0.6;
                    </CodeBlock>
                </div>
            </div>
        );
    }
}

export {Opacity};
