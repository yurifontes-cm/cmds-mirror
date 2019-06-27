import React, {PureComponent} from 'react';
import {Button} from '@cmds/button';
import {Spinner} from '@cmds/spinner';
import {Spacing} from '@cmds/spacing';
import {CodeBlock, CodeBlockExample} from '~components/CodeBlock';

class SpinnerExamples extends PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: true,
        };
    }

    toggleSpinner = () => {
        this.setState(state => ({isActive: !state.isActive}));
    };

    render() {
        return (
            <React.Fragment>
                <Spacing type="children" size="large">
                    <p>The Spinner is small by default. It can be aligned to the center, which is currently the only alignment configuration available.</p>
                    <div className="cmds-grid">
                        <div className="cmds-grid-3">
                            <div style={{minHeight: '5rem'}}>
                                <Spinner />
                            </div>
                            <p className="doc-small-text">Small size (default)</p>
                        </div>
                        <div className="cmds-grid-3">
                            <div style={{minHeight: '5rem'}}>
                                <Spinner
                                    align="center"
                                    size="large"
                                />
                            </div>
                            <p className="doc-small-text">Large size, centered</p>
                        </div>
                    </div>
                    <CodeBlock>
{`<Spinner />

<Spinner
    align="center"
    size="large"
/>`}
                    </CodeBlock>
                </Spacing>
            </React.Fragment>
        );
    }
}

export {SpinnerExamples};
