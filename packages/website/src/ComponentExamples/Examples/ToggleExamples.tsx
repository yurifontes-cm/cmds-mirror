import React, {Component, useState} from 'react';
import {Box} from '@cmds/box';
import {Lozenge} from '@cmds/lozenge';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {Divider} from '@cmds/divider';
import {Spacing} from '@cmds/spacing';
import {Toggle} from '@cmds/toggle';
import {Codeblock} from '@cmds/codeblock';
import {generateCodeSample} from './exampleHelpers';

interface ToggleExampleConfigState {
    isActive: boolean;
    isDelayed: boolean;
    isDisabled: boolean;
    [stateKey: string]: boolean | string;
}

enum ToggleAttributesKeys {
    isActive = 'isActive',
    isDelayed = 'isDelayed',
    isDisabled = 'isDisabled',
    isLabelHidden = 'isLabelHidden',
}

interface ToggleExampleConfigProps {
    setExampleCode: React.ReactNode;
}

class ToggleExampleConfig extends Component<ToggleExampleConfigProps, ToggleExampleConfigState> {
    constructor(props) {
        super(props);

        this.state = {
            isActive: false,
            isDelayed: false,
            isDisabled: false,
            isLabelHidden: false,
        }
    }

    toggleChoice = (stateKey: string) => () => {
        this.setState((currentState) => {
            const currentValue = currentState[stateKey];

            return {
                [stateKey]: !currentValue,
            }
        });
    }

    handleClick = event => {
        event.preventDefault();
        setTimeout(this.toggleChoice(ToggleAttributesKeys.isActive), 5000);
    };

    render() {
        const {setExampleCode} = this.props;

        const {
            isActive,
            isDelayed,
            isDisabled,
            isLabelHidden,
        } = this.state;

        const bridgingStateProps = {
            hideLabel: isLabelHidden,
            disabled: isDisabled,
            onClick: isDelayed,
        };

        const codeSampleConfig = {
            componentName: `Toggle`,
            defaultProperties: `id="toggle-email-notification"
    label="Email notifications for updates"
    onChange={() => { console.log('Toggle clicked') }}`,
            implicitProperties: {
                hideLabel: false,
                disabled: false,
                onClick: false,
            },
            conditionalProperties: {
                hideLabel: {
                    true: {
                        hideLabel: 'true',
                    }
                },
                disabled: {
                    true: {
                        disabled: 'true',
                    }
                },
                onClick: {
                    true: {
                        onClick: `() => { console.log('Supply your own timeout function for onClick event') }`,
                    }
                }
            },
            properties: {
                hideLabel: {
                    type: 'boolean',
                    disabledBy: {
                        isLabelHidden: [false]
                    },
                },
                disabled: {
                    type: 'boolean',
                    disabledBy: {},
                },
                onClick: {
                    type: 'function',
                    disabledBy: {
                        disabled: [true]
                    },
                }
            },
        };

        const codeSample = generateCodeSample(codeSampleConfig, bridgingStateProps);

        setExampleCode(codeSample);

        return (
            <div className="doc-example-config">
                <Spacing between="large">
                    <Box appearance="dark">
                        <Spacing inside="base">
                            <Spacing below="base">
                                <h3 className="cmds-font-size--large">Component preview configuration</h3>
                            </Spacing>
                            <Spacing below="small">
                                <h4 className="cmds-font-size--base">Attributes</h4>
                            </Spacing>
                            <Choice
                                checked={!this.state.isLabelHidden}
                                type="checkbox"
                                name="interactive-toggle-attribute"
                                label="Toggle has label"
                                id="label"
                                onChange={this.toggleChoice(ToggleAttributesKeys.isLabelHidden)}
                            />
                            <Choice
                                checked={this.state.isDisabled}
                                type="checkbox"
                                name="interactive-toggle-attribute"
                                label="Disabled"
                                id="disabled"
                                onChange={this.toggleChoice(ToggleAttributesKeys.isDisabled)}
                            />
                            <Choice
                                disabled={this.state.isDisabled}
                                checked={this.state.isDelayed}
                                type="checkbox"
                                name="interactive-toggle-attribute"
                                label="Five-second delay (Toggle will turn off first if it is currently on)"
                                id="delay"
                                onChange={this.toggleChoice(ToggleAttributesKeys.isDelayed)}
                            />
                            <Divider spacing="base" />
                            <div className="doc-component-preview doc-component-preview--no-border">
                                <div className="doc-component-preview__label">
                                    <Lozenge>Preview</Lozenge>
                                </div>
                                <Toggle
                                    checked={isDelayed ? this.state.isActive : null}
                                    name="toggle"
                                    id="toggle-example-config-preview"
                                    label="Email notifications for updates"
                                    hideLabel={isLabelHidden}
                                    disabled={isDisabled}
                                    onChange={() => {console.log('Toggle clicked')}}
                                    onClick={isDelayed && this.handleClick}
                                />
                            </div>
                        </Spacing>
                    </Box>
                </Spacing>
            </div>
        )
    }
}

const ToggleExamples = () => {
    const [exampleCode, setExampleCode] = useState('');

    return (
        <React.Fragment>
            <Spacing below="large">
                <ToggleExampleConfig setExampleCode={setExampleCode} />
            </Spacing>
            <h3 className="doc-h3">Code sample</h3>
            <Codeblock>{exampleCode}</Codeblock>
        </React.Fragment>
    );
}

export {ToggleExamples};
