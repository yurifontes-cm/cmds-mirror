import React, {PureComponent} from 'react';
import {Codeblock} from '@cmds/codeblock';
import {Spacing} from '@cmds/spacing';

class Visibility extends PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            display: '',
        };
    }

    componentDidMount() {
        document.title = 'Visibility utilities | CMDS Website';
    }

    render() {

        return (
            <div className="c-content">
                <div className="doc-description">
                    <Spacing below="xx-large">
                        <Spacing between="base">
                            <h1 className="doc-h1">Visibility</h1>
                            <p className="doc-shortdesc">CSS classes that are used to modify the visibility of an existing element.</p>
                        </Spacing>
                    </Spacing>

                    <h2 className="doc-h2">Visually hidden</h2>
                    <p className="cmds-spacing--outer-large">
                        Prevent an element from being displayed on the screen. When the element is focussed, it will be visible.
                    </p>
                    <div>
                        <Codeblock language="css">
                            {'.cmds-g-visuallyhidden'}
                        </Codeblock>
                    </div>

                    <h2 className="doc-h2">Hidden</h2>
                    <p className="cmds-spacing--outer-large">Hide an element from both screenreaders and browsers.</p>
                    <div>
                        <Codeblock language="css">
                            {'.cmds-g-hidden'}
                        </Codeblock>
                    </div>

                    <h2 className="doc-h2">Invisible</h2>
                    <p className="cmds-spacing--outer-large">Hide an element visually and from screenreaders, but maintain layout.</p>
                    <div>
                        <Codeblock language="css">
                            {'.cmds-g-invisible'}
                        </Codeblock>
                    </div>
                </div>
            </div>
        );
    }
}

export {Visibility};
