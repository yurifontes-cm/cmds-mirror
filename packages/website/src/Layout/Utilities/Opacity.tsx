import React, {PureComponent} from 'react';
import {Codeblock} from '@cmds/codeblock';
import {Spacing} from '@cmds/spacing';

class Opacity extends PureComponent {
    constructor(props) {
        super(props);
    }

    componentDidMount() {
        document.title = 'Opacity utilities | CMDS Website';
    }

    render() {

        return (
            <div className="c-content">
                <div className="doc-description">
                    <Spacing below="xx-large">
                        <Spacing between="base">
                            <h1 className="doc-h1">Opacity</h1>
                            <p className="doc-shortdesc">Opacity is used to modify an element’s translucency in certain scenarios.</p>
                        </Spacing>
                    </Spacing>
                    <h2 className="doc-h2">Disabled state</h2>
                    <p>This opacity value should only be used for an element’s disabled state.</p>
                    <Codeblock language="css">
                        $cmds-g-opacity-disabled: 0.6;
                    </Codeblock>
                </div>
            </div>
        );
    }
}

export {Opacity};
