import React, {PureComponent} from 'react';
import {Button} from '@cmds/button';
import {Spinner} from '@cmds/spinner';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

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
                <Spacing childrenSize="large">
                    <div className="cmds-grid">
                        <div className="cmds-grid-3">
                            <div style={{minHeight: '5rem'}}>
                                <Spinner />
                            </div>
                            <p className="doc-small-text">Small size (default)</p>
                        </div>
                        <div className="cmds-grid-3">
                            <div style={{minHeight: '5rem'}}>
                                <Spinner size="large" />
                            </div>
                            <p className="doc-small-text">Large size</p>
                        </div>
                    </div>
                    <div>
                        <Spacing outsideSize="small">
                            <div style={{backgroundColor: '#cae1fc', height: '20rem', width: '100%', position: 'relative'}}>
                                <Spinner size="full" />
                            </div>
                        </Spacing>
                        <p className="doc-small-text">Full size (apply height, width and positioning to parent)</p>
                    </div>
                    <CodeBlock>
{`<Spinner />

<Spinner size="large" />

/** Use a CSS class; inline style only for this example */
<div style={{backgroundColor: '#cae1fc', height: '20rem', width: '100%', position: 'relative'}}>
    <Spinner size="full" />
</div>`}
                    </CodeBlock>
                </Spacing>
            </React.Fragment>
        );
    }
}

export {SpinnerExamples};
