import React, {PureComponent} from 'react';
import {Banner} from '@cmds/banner';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';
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
                <Spacing type="inside-vertical" size="small">
                    <Spacing type="children" size="small">
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                            <div className="cmds-grid-12 cmds-grid__item">
                                <Spacing type="children">
                                    <Banner
                                        appearance="info"
                                        heading="Your card has been saved"
                                    >
                                        <p>Make sure you purchase a ticket for the lottery.</p>
                                    </Banner>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>Information (default) banner</p>
                                </Spacing>
                            </div>
                        </div>
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                            <div className="cmds-grid-12 cmds-grid__item">
                                <Spacing type="children">
                                    <Banner appearance="success"
                                        heading="Your card has been saved"
                                    />
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>Success banner</p>
                                </Spacing>
                            </div>
                        </div>
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                            <div className="cmds-grid-12 cmds-grid__item">
                                <Spacing type="children">
                                    <Banner appearance="error">
                                        <p>Oh no, something has gone wrong.</p>
                                    </Banner>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>Error banner</p>
                                </Spacing>
                            </div>
                        </div>
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                            <div className="cmds-grid-12 cmds-grid__item">
                                <Spacing type="children">
                                    <Banner appearance="caution"
                                        heading="Error"
                                        onClose={this.onClose}
                                    >
                                        <p>Oh no, something has gone wrong.</p>
                                    </Banner>
                                    <p className="doc-small-text" style={{textAlign: 'center'}}>Dismissible Caution banner</p>
                                </Spacing>
                            </div>
                        </div>
                        <CodeBlock>
{`<Banner
    appearance="info"
    heading="Your card has been saved"
>
    <p>Make sure you purchase a ticket for the lottery.</p>
</Banner>

<Banner appearance="success"
    heading="Your card has been saved"
/>

<Banner appearance="error">
    <p>Oh no, something has gone wrong.</p>
</Banner>

<Banner appearance="caution"
    heading="Error"
    onClose={this.onClose}
>
    <p>Oh no, something has gone wrong.</p>
</Banner>`}
                        </CodeBlock>
                    </Spacing>
                </Spacing>
            </React.Fragment>
        );
    }
}

export {BannerExamples};
