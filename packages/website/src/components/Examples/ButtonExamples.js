import React, {Component} from 'react';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {ArrowRightIcon, CloseCircleIcon} from '@cmds/icon';
import {CodeBlock, CodeBlockExample} from '../CodeBlock';

class StateContainer extends Component {
    constructor() {
        super();
        this.state = {
            isLoading: false
        };
    }

    onClick = () => {
        this.setState(currentState => {
            const {isLoading} = currentState;

            return {
                isLoading: !isLoading
            };
        });
    };

    render() {
        const {children: render} = this.props;
        const {isLoading} = this.state;

        return render({
            isLoading,
            onClick: this.onClick
        });
    }
}

const ButtonExamples = () => (
    <React.Fragment>
        <Spacing type="inside-vertical" size="small">
            <Spacing type="children" size="large">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-4 cmds-grid__item" style={{textAlign: 'center'}}>
                        <Spacing type="children">
                            <Button id="send-campaign">Send campaign</Button>
                            <p className="doc-small-text">Primary (default) button</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid-4 cmds-grid__item" style={{textAlign: 'center'}}>
                        <Spacing type="children">
                            <Button
                                appearance="secondary"
                                id="send-test-campaign"
                            >
                                Send a test campaign
                            </Button>
                            <p className="doc-small-text">Secondary button</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid-4 cmds-grid__item" style={{textAlign: 'center'}}>
                        <Spacing type="children">
                            <Button
                                appearance="danger"
                                id="delete-campaign"
                            >
                                Delete this campaign
                            </Button>
                            <p className="doc-small-text">Danger button</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid-4 cmds-grid__item" style={{textAlign: 'center'}}>
                        <Spacing type="children">
                            <Button
                                appearance="primary"
                                id="define-recipients"
                            >
                                Define recipients
                                <ArrowRightIcon />
                            </Button>
                            <p className="doc-small-text">Button with icon</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid-4 cmds-grid__item" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <Button
                                appearance="none"
                                id="dismiss"
                                isIconOnly="true"
                            >
                                <CloseCircleIcon size="32" />
                            </Button>
                            <p className="doc-small-text">Icon button</p>
                        </Spacing>
                    </div>
                </div>
                <CodeBlock>
{`<Button id="send-campaign">Send campaign</Button>

<Button
    appearance="secondary"
    id="send-test-campaign"
>
    Send a test campaign
</Button>

<Button
    appearance="danger"
    id="delete-campaign"
>
    Delete this campaign
</Button>

<Button
    appearance="primary"
    id="define-recipients"
>
    Define recipients
    <ArrowRightIcon />
</Button>

<Button
    appearance="none"
    id="dismiss"
    isIconOnly="true"
>
    <CloseCircleIcon size="32" />
</Button>`}
                </CodeBlock>
                <h3 className="doc-h3">Sizes</h3>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-4 cmds-grid__item" style={{textAlign: 'center'}}>
                        <Spacing type="children">
                            <Button
                                id="send-campaign"
                                size="small"
                            >Send campaign</Button>
                            <p className="doc-small-text">Small primary button</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid-4 cmds-grid__item" style={{textAlign: 'center'}}>
                        <Spacing type="children">
                            <Button
                                appearance="secondary"
                                id="send-test-campaign"
                                size="small"
                            >
                                Send a test campaign
                            </Button>
                            <p className="doc-small-text">Small secondary button</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid-4 cmds-grid__item" style={{textAlign: 'center'}}>
                        <Spacing type="children">
                            <Button
                                appearance="danger"
                                id="delete-campaign"
                                size="small"
                            >
                                Delete this campaign
                            </Button>
                            <p className="doc-small-text">Small danger button</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item" style={{textAlign: 'center'}}>
                        <Spacing type="children">
                            <Button
                                id="send-campaign-full"
                                size="full"
                            >Send campaign</Button>
                            <p className="doc-small-text">Full size primary button</p>
                        </Spacing>
                    </div>
                </div>
                <CodeBlock>
{`<Button
    id="send-campaign"
    size="small"
>
    Send campaign
</Button>

<Button
    appearance="secondary"
    id="send-test-campaign"
    size="small"
>
    Send a test campaign
</Button>

<Button
    appearance="danger"
    id="delete-campaign"
    size="small"
>
    Delete this campaign
</Button>

<Button
    id="send-campaign-full"
    size="full"
>
    Send campaign
</Button>`}
                </CodeBlock>
                <h3 className="doc-h3">Disabled</h3>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-4 cmds-grid__item" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <Button
                                href="http://campaignmonitor.com"
                                id="duplicate-campaign"
                                isDisabled={true}
                            >
                                Duplicate campaign
                            </Button>
                            <p className="doc-small-text">Disabled button</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid-4 cmds-grid__item" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <Button
                                id="saving-card"
                                isDisabled={true}
                                isLoading={true}
                            >
                                Saving card
                            </Button>
                            <p className="doc-small-text">Disabled with loading state</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid-4 cmds-grid__item" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <StateContainer>
                                {({isLoading, onClick}) => (
                                    <Button
                                        id="pay-now"
                                        isDisabled={isLoading}
                                        isLoading={isLoading}
                                        onClick={onClick}
                                    >
                                        Pay now
                                    </Button>
                                )}
                            </StateContainer>
                            <p className="doc-small-text">With disabled loading state on click</p>
                        </Spacing>
                    </div>
                </div>
                <CodeBlock>
{`<Button
    href="http://campaignmonitor.com"
    id="duplicate-campaign"
    isDisabled={true}
>
    Duplicate campaign
</Button>

<Button
    id="saving-card"
    isDisabled={true}
    isLoading={true}
>
    Saving card
</Button>

<StateContainer>
    {({isLoading, onClick}) => (
        <Button
            id="pay-now"
            isDisabled={isLoading}
            isLoading={isLoading}
            onClick={onClick}
        >
            Pay now
        </Button>
    )}
</StateContainer>`}
                </CodeBlock>
                <h3 className="doc-h3">As link</h3>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-4 cmds-grid__item" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <Button
                                appearance="link"
                                id="watch-video"
                            >
                                Watch video
                            </Button>
                            <p className="doc-small-text">Link button</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid-4 cmds-grid__item" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <Button
                                appearance="link-secondary"
                                id="skip-step"
                            >
                                Skip this step
                            </Button>
                            <p className="doc-small-text">Secondary link button</p>
                        </Spacing>
                    </div>
                </div>
                <CodeBlock>
{`<Button
    appearance="link"
    id="watch-video"
>
    Watch video
</Button>

<Button
    appearance="link-secondary"
    id="skip-step"
>
    Skip this step
</Button>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {ButtonExamples};
