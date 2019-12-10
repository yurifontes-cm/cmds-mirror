import React, {Component} from 'react';
import {Banner} from '@cmds/banner';
import {Codeblock} from '@cmds/codeblock';
import {Divider} from '@cmds/divider';
import {Spacing} from '@cmds/spacing';

class ContentErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = {hasError: false};
    }

    componentDidCatch(error, info) {
        this.setState({
            hasError: true,
            error,
            info
        });

        console.log('error: ', error);

        console.log('info: ', info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="c-content">
                    <Banner appearance="error" heading="Unable to load component examples">
                        <p>Check that an examples file for this component has been both imported and exported in <strong>Examples/index.js</strong>.</p>
                        <p>If you added a new child component, check that you’ve added it in the the component’s <strong>package.json</strong> as <code>cmds:childcomponents</code>, and also in <strong>docs/sources.js</strong>.</p>
                        <p>Check that you have run yarn in the website / root</p>
                        <Divider spacing="base" />
                        <Spacing childrenSize="tiny">
                            <p>Logged errors:</p>
                            <pre style={{whiteSpace: 'pre-wrap'}}><code className="cmds-g-break-word">{`${this.state.error}`}</code></pre>
                            <p>Check your browser console for further information.</p>
                        </Spacing>
                    </Banner>
                </div>
            );
        }
        return this.props.children;
    }
}

export {ContentErrorBoundary};
