import React, {PureComponent} from 'react';
import {Banner} from '@cmds/banner';
import {CodeBlockExample} from '~components/CodeBlock';
/* eslint-disable max-len */
class BannerExamples extends PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: true,
        };
    }

    onClose = () => {
        this.setState(state => ({isActive: !state.isActive}));
    };

    render() {
        return (
            <React.Fragment>
                <CodeBlockExample
                    codeString={`<Banner>
    Good morning.
</Banner>`}
                    id="banner-default"
                    title="Default (unstyled) banner"
                >
                    <Banner>
                        Good morning.
                    </Banner>
                </CodeBlockExample>

                <CodeBlockExample
                    codeString={`<Banner
    appearance="info"
    heading="Your card has been saved"
>
    <p>Make sure you purchase a ticket for the lottery.</p>
</Banner>`}
                    id="banner-info"
                    title="Information banner"
                >
                    <Banner
                        appearance="info"
                        heading="Your card has been saved"
                    >
                        <p>Make sure you purchase a ticket for the lottery.</p>
                    </Banner>
                </CodeBlockExample>

                <CodeBlockExample
                    codeString={`<Banner
    appearance="success"
    heading="Your card has been saved"
/>`}
                    id="banner-success"
                    title="Success banner"
                >
                    <Banner appearance="success"
                        heading="Your card has been saved"
                    />
                </CodeBlockExample>

                <CodeBlockExample
                    codeString={`<Banner appearance="error">
    <p>Oh no, something has gone wrong.</p>
</Banner>`}
                    id="banner-error"
                    title="Error banner"
                >
                    <Banner appearance="error">
                        <p>Oh no, something has gone wrong.</p>
                    </Banner>
                </CodeBlockExample>

                <CodeBlockExample
                    codeString={`<Banner
    appearance="caution"
    heading="Error"
    onClose={this.onClose}
>
    <p>Oh no, something has gone wrong.</p>
</Banner>`}
                    id="banner-caution"
                    title="Caution banner"
                >
                    {this.state.isActive && (
                        <Banner appearance="caution"
                            heading="Error"
                            onClose={this.onClose}
                        >
                            <p>Oh no, something has gone wrong.</p>
                        </Banner>
                    )}
                </CodeBlockExample>
            </React.Fragment>
        );
    }
}

export {BannerExamples};
