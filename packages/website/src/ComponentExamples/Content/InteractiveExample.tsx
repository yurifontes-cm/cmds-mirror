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
    /**
     * Unique identifier for the example – use the name of the component.
     */
    id: string;
    /**
     * An object containing the component’s props and values.
     */
    attributesData?: InteractiveExampleAttributes[] | object;
    /**
     * Sample code to be displayed in a Codeblock.
     */
    code?: string;
    /**
     * An object containing default values for the component’s props.
     */
    defaultProps?: object;
    /**
     * Code for the component preview to be displayed.
     */
    component: React.ReactNode | React.ReactNode[];
}

interface InteractiveExampleState {
    componentProps: object;
}

class InteractiveExample extends Component<InteractiveExampleProps, InteractiveExampleState> {
    constructor(props) {
        super(props);

        const {defaultProps} = props;

        this.state = {
            componentProps: {
                ...defaultProps,
            }
        }
    }

    // toggleChoice = (stateKey: string) => () => {
    //     this.setState((currentState) => {
    //         const currentValue = currentState[stateKey];

    //         return {
    //             [stateKey]: !currentValue,
    //         }
    //     });
    // }

    toggleComponentProp = (stateKey: string, stateValue: string) => () => {
        this.setState((currentState) => {
            const {componentProps} = currentState;
            const currentValue = componentProps[stateKey];

            return {
                componentProps: {
                    ...componentProps,
                    [stateKey]: stateValue,
                }
            }
        });
    }

    render() {
        const {
            children,
            id,
            attributesData,
            code,
            component: ComponentPreview,
        } = this.props;

        const {
            componentProps,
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
                                                                checked={componentProps[generateName] === item.value}
                                                                type={item.type === 'choice' ? 'radio' : 'checkbox'}
                                                                name={generateInputName}
                                                                label={item.value}
                                                                id={generateId}
                                                                onChange={this.toggleComponentProp(generateName, item.value)}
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
                                       {ComponentPreview({componentProps})}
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