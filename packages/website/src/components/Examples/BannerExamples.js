import React, {PureComponent} from 'react';
import {Banner} from '@cmds/banner';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';
/* eslint-disable max-len */
class BannerWrapper extends PureComponent<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            isActive: true,
        };
    }

    onClose = () => {
        this.setState((state, props) => ({isActive: !state.isActive}));
    };

    render() {
        const {children: render} = this.props;

        return render({
            isActive: this.state.isActive,
            onClose: this.onClose
        });
    }
}

const BannerExamples = () => (
    <React.Fragment>
        <Spacing insideVerticalSize="small">
            <Spacing childrenSize="small">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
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
                        <Spacing childrenSize="base">
                            <Banner appearance="success"
                                heading="Your card has been saved"
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Success banner</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Banner appearance="error">
                                <p>Oh no, something has gone wrong.</p>
                            </Banner>
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Error banner</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <BannerWrapper>
                                {({isActive, onClose}) => (
                                    <div>
                                        {isActive && (
                                            <Banner appearance="caution"
                                                heading="Error"
                                                onClose={onClose}
                                            >
                                                <p>Oh no, something has gone wrong.</p>
                                            </Banner>
                                        )}
                                    </div>
                                )}
                            </BannerWrapper>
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

<BannerWrapper>
    {({isActive, onClose}) => (
        <div>
            {isActive && (
                <Banner appearance="caution"
                    heading="Error"
                    onClose={onClose}
                >
                    <p>Oh no, something has gone wrong.</p>
                </Banner>
            )}
        </div>
    )}
</BannerWrapper>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {BannerExamples};
