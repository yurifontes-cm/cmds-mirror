import React, {PureComponent} from 'react';
import {Button} from '@cmds/button';
import {Spinner} from '@cmds/spinner';
import {CodeBlockExample} from '~components/CodeBlock';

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
                <CodeBlockExample
                    codeString={`<Spinner align="center" />`}
                    id="spinner-default"
                    title="Default"
                >
                    {this.state.isActive && <Spinner align="center" />}
                    <Button onClick={() => this.toggleSpinner()}>Toggle</Button>
                </CodeBlockExample>

                <CodeBlockExample
                    codeString={`<Spinner
    align="center"
    size="large"
/>`}
                    id="spinner-large"
                    title="Large"
                >
                    <Spinner
                        align="center"
                        size="large"
                    />
                </CodeBlockExample>
            </React.Fragment>
        );
    }
}

export {SpinnerExamples};
