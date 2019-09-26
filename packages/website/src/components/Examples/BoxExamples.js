import React, {PureComponent} from 'react';
import {Box} from '@cmds/box';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

class BoxWrapper extends PureComponent<Props, State> {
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

const BoxExamples = () => (
    <React.Fragment>
        <Spacing insideVerticalSize="small">
            <Spacing childrenSize="small">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="small">
                            <Box>
                                <Spacing
                                    childrenSize="base"
                                    insideHorizontalSize="medium"
                                    insideVerticalSize="medium"
                                >
                                    <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
                                    <p>To complete the sign-up process, click the link in the email we sent you.</p>
                                </Spacing>
                            </Box>
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Light (default)</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="small">
                            <Box appearance="dark">
                                <Spacing
                                    childrenSize="base"
                                    insideHorizontalSize="medium"
                                    insideVerticalSize="medium"
                                >
                                    <h2 className="cmds-heading-sub-title">Send your first email</h2>
                                    <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
                                    <Button appearance="primary">Create campaign</Button>
                                </Spacing>
                            </Box>
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Dark</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="small">
                            <BoxWrapper>
                                {({isActive, onClose}) => (
                                    <div>
                                        {isActive && (
                                            <Box onClose={onClose}>
                                                <Spacing
                                                    childrenSize="base"
                                                    insideHorizontalSize="medium"
                                                    insideVerticalSize="medium"
                                                >
                                                    <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
                                                    <p>To complete the sign-up process, click the link in the email we sent you.</p>
                                                </Spacing>
                                            </Box>
                                        )}
                                    </div>
                                )}
                            </BoxWrapper>
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Dismissible</p>
                        </Spacing>
                    </div>
                </div>
            <CodeBlock>
{`<Box>
    <Spacing
        childrenSize="base"
        insideHorizontalSize="medium"
        insideVerticalSize="medium"
    >
        <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
        <p>To complete the sign-up process, click the link in the email we sent you.</p>
    </Spacing>
</Box>

<Box appearance="dark">
    <Spacing
        childrenSize="base"
        insideHorizontalSize="medium"
        insideVerticalSize="medium"
    >
        <h2 className="cmds-heading-sub-title">Send your first email</h2>
        <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
        <Button appearance="primary">Create campaign</Button>
    </Spacing>
</Box>

<BoxWrapper>
    {({isActive, onClose}) => (
        <div>
            {isActive && (
                <Box onClose={onClose}>
                    <Spacing
                        childrenSize="base"
                        insideHorizontalSize="medium"
                        insideVerticalSize="medium"
                    >
                        <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
                        <p>To complete the sign-up process, click the link in the email we sent you.</p>
                    </Spacing>
                </Box>
            )}
        </div>
    )}
</BoxWrapper>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {BoxExamples};
