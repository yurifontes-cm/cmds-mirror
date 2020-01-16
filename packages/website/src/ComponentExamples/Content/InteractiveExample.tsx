import React, {Component} from 'react';
import {Box} from '@cmds/box';
import {Lozenge} from '@cmds/lozenge';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {Divider} from '@cmds/divider';
import {Spacing} from '@cmds/spacing';
import {Toggle} from '@cmds/toggle';
import {Codeblock} from '@cmds/codeblock';

import {InteractiveExamplePreview} from './InteractiveExamplePreview';

interface InteractiveExampleAttributes {
    type: 'choice' | 'boolean';
    value: string;
}

interface InteractiveExampleProps {
    id: string;
    attributesData?: InteractiveExampleAttributes[] | object;
    code?: string;
}

interface InteractiveExampleState { // specific to Divider, extract all state from this file later
    spacing: string;
}

class InteractiveExample extends Component<InteractiveExampleProps, InteractiveExampleState> {
    constructor(props) {
        super(props);

        this.state = { // specific to Divider, extract all state from this file later
            spacing: 'none'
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

    render() {
        const {
            children,
            id,
            attributesData,
            component,
            code
        } = this.props;

        const { // specific to Divider, extract all state from this file later
            spacing
        } = this.state;

        return (
            <React.Fragment>
                <Spacing outsideSize="large">
                    <div className="doc-example-config">
                        <Spacing childrenSize="large">
                            <Box appearance="dark">
                                <Spacing insideSize="base">
                                    <Spacing outsideSize="base">
                                        <h3 className="cmds-font-size--large">Component preview configuration</h3>
                                    </Spacing>
                                    <div className="cmds-grid cmds-grid--gutter-h-5x-large">
                                        {Object.keys(attributesData).map((key, index) => {
                                            const attributeObject = attributesData[key];
                                            const generateKey = key.charAt(0).toUpperCase() + key.slice(1);

                                            return (
                                                <div className="cmds-grid__item cmds-grid-2">
                                                    <Spacing outsideSize="small">
                                                        <h4 className="cmds-font-size--base">{generateKey}</h4>
                                                    </Spacing>
                                                    {attributeObject.map((item) => {
                                                        const generateName = key.toLowerCase().replace(/\s+/g, '-');
                                                        const generateId = `${id}-${generateName}-${item.value}`;
                                                        const generateInputName = `interactive-${id}-${generateName}`;

                                                        return (
                                                            <Choice
                                                                checked={this.state[generateName] === item.value}
                                                                type={item.type === 'choice' ? 'radio' : 'checkbox'}
                                                                name={generateInputName}
                                                                label={item.value}
                                                                id={generateId}
                                                                onChange={() => {
                                                                    this.setState((currentState) => {
                                                                        console.log('what is my current state 🌧 ', currentState);
                                                                        console.log('what is my current key 🔑 ', currentState['spacing']);
                                                                        console.log('my generated name 🔋', generateName)

                                                                        return {
                                                                            [generateName]: item.value
                                                                        }
                                                                    })
                                                                }}
                                                            />
                                                        );
                                                    })}
                                                </div>
                                            );
                                        })}
                                    </div>
                                    <Divider spacing="base" />
                                    <div className="doc-component-preview doc-component-preview--no-border">
                                        <div className="doc-component-preview__label">
                                            <Lozenge>Preview</Lozenge>
                                        </div>
                                        <div>A divider appears below this paragraph.</div>
                                        <Divider spacing={spacing} />
                                        <div>It is used to separate content.</div>
                                    </div>
                                </Spacing>
                            </Box>
                        </Spacing>
                    </div>
                </Spacing>
                <h3 className="doc-h3">Code sample</h3>
                <Codeblock>{code}</Codeblock>
            </React.Fragment>
        )
    }
}

export {InteractiveExample};