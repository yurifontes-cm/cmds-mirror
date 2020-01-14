import React, {Component} from 'react';
import {Box} from '@cmds/box';
import {Lozenge} from '@cmds/lozenge';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {Divider} from '@cmds/divider';
import {Spacing} from '@cmds/spacing';
import {Toggle} from '@cmds/toggle';
import {Codeblock} from '@cmds/codeblock';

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

class ToggleExampleConfig extends Component<{}, ToggleExampleConfigState> {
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
        const {
            isActive,
            isDelayed,
            isDisabled,
            isLabelHidden,
        } = this.state;

        return (
            <div className="doc-example-config">
                <Spacing childrenSize="large">
                    <Box appearance="dark">
                        <Spacing insideSize="base">
                            <Spacing outsideSize="base">
                                <h3 className="cmds-font-size--large">Component preview configuration</h3>
                            </Spacing>
                            <Spacing outsideSize="small">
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

const ToggleExamples = () => (
    <React.Fragment>
        <Spacing outsideSize="large">
            <ToggleExampleConfig />
        </Spacing>
        <h3 className="doc-h3">Code sample</h3>
        <Codeblock>
{`// Standard Toggle
<Toggle
    id="toggle-email-notification"
    label="Email notifications for updates"
    onChange={() => {console.log('Toggle clicked')}}
/>

// Apply your own timeout
<StateContainer>
    {({handleClick, isActive}) => (
        <Toggle
            checked={isActive}
            id="toggle-timeout"
            label="Email notifications for updates"
            hideLabel={true} // hide label if required
            onClick={handleClick}
        />
    )}
</StateContainer>`}
        </Codeblock>
    </React.Fragment>
);

export {ToggleExamples};
