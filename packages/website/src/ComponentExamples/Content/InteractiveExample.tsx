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
    propName: string;
    value: string;
    displayName: string;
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
    /**
     * Indicates that the component preview options have changes that can only be seen once the component is interacted with.
     */
    hasHiddenConfiguration?: boolean;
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
            },
        }
    }

    toggleChoice = (stateKey: string) => () => {
        this.setState((currentState) => {
            const {componentProps} = currentState;
            const currentValue = componentProps[stateKey];

            return {
                ...currentState,

                componentProps: {
                    ...componentProps,
                    [stateKey]: !currentValue,
                },
            }
        });
    }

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
            hasHiddenConfiguration,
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
                                    <Spacing childrenSize="base">
                                        <div className="cmds-grid cmds-grid--gutter-h-5x-large">
                                            {Object.keys(attributesData).map((key, index) => {
                                                const attributeObject = attributesData[key];

                                                return (
                                                    <div className="cmds-grid__item cmds-grid-2">
                                                        <Spacing outsideSize="small">
                                                            <h4 className="cmds-font-size--base">{key}</h4>
                                                        </Spacing>
                                                        {attributeObject.map((item) => {
                                                            const generateName = key.toLowerCase().replace(/\s+/g, '-');
                                                            const generateDisplayName = item.displayName.toLowerCase();
                                                            const generateId = `${id}-${generateName}-${generateDisplayName}`;
                                                            const generateGroupName = `interactive-${id}-${item.propName}`;

                                                            if (item.type === 'choice') {
                                                                return (
                                                                    <Choice
                                                                        checked={componentProps[item.propName] === item.value}
                                                                        type="radio"
                                                                        name={generateGroupName}
                                                                        label={item.displayName}
                                                                        id={generateId}
                                                                        onChange={this.toggleComponentProp(item.propName, item.value)}
                                                                    />
                                                                );
                                                            }

                                                            if (item.type === 'boolean') {
                                                                return (
                                                                    <Choice
                                                                        // disabled={item.isDisabled}
                                                                        checked={componentProps[item.propName] === true}
                                                                        type="checkbox"
                                                                        name={generateGroupName}
                                                                        label={item.displayName}
                                                                        id={generateId}
                                                                        onChange={this.toggleChoice(item.propName)}
                                                                    />
                                                                );
                                                            }
                                                        })}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                        {hasHiddenConfiguration && <p className="cmds-font-size--x-small">* You may need to interact with the component to see this change.</p>}
                                    </Spacing>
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