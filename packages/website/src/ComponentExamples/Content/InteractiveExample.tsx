import React, {Component} from 'react';
import {Box} from '@cmds/box';
import {Lozenge} from '@cmds/lozenge';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {Select} from '@cmds/select';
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
     * An object containing supplementary controls for the preview.
     */
    controlsData?: object;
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
     * Indicates that the component preview options has some sort of disclaimer, e.g. changes that can only be seen
     * once the component is interacted with.
     */
    hasDisclaimer?: boolean;
    /**
     * Disclaimer text.
     */
    disclaimerText?: string;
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
            controlsData,
            code,
            component: ComponentPreview,
            hasDisclaimer,
            disclaimerText,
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
                                    {attributesData.hasOwnProperty('Explicit') ? (
                                        <React.Fragment>
                                            <Spacing outsideSize="medium">
                                                <div className="cmds-grid cmds-grid--gutter-h-large">
                                                    {Object.keys(attributesData).map((key, index) => {
                                                        const attributeObject = attributesData[key];
                                                        const generateName = key.toLowerCase().replace(/\s+/g, '-');

                                                        if (key !== 'Explicit') {
                                                            return (
                                                                <div className="cmds-grid__item cmds-grid-2">
                                                                    <Spacing outsideSize="small">
                                                                        <h4 className="cmds-font-size--base">{key}</h4>
                                                                    </Spacing>
                                                                    {attributeObject[index].type === 'select' ? (
                                                                        <Select
                                                                            id={`${id}-${generateName}`}
                                                                            value={componentProps[attributeObject[index].propName]}
                                                                            onChange={(event) => {
                                                                                const propToUpdate = attributeObject[index].propName;
                                                                                const valueToUpdate = event.currentTarget.value;
                                                                                this.toggleComponentProp(propToUpdate, valueToUpdate)();
                                                                            }}
                                                                        >
                                                                            {attributeObject.map((item) => {
                                                                                return (
                                                                                    <option value={item.value}>
                                                                                        {item.displayName}
                                                                                    </option>
                                                                                )
                                                                            })}
                                                                        </Select>
                                                                    ) :
                                                                    attributeObject.map((item) => {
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
                                                        }
                                                    })}
                                                </div>
                                            </Spacing>
                                            <Spacing outsideSize="tiny">
                                                <h4 className="cmds-font-size--base">Explicit properties</h4>
                                            </Spacing>
                                            <Spacing outsideSize="base">
                                                <p className="cmds-font-size--small">These properties are more specific and will override any of the regular properties. Choose the default option to reset.</p>
                                            </Spacing>
                                            <div className="cmds-grid cmds-grid--gutter-h-large">
                                                {Object.keys(attributesData).map((key, index) => {
                                                    const attributeObject = attributesData[key];
                                                    const generateName = key.toLowerCase().replace(/\s+/g, '-');

                                                    if (key === 'Explicit') {
                                                        return (
                                                            <React.Fragment>
                                                                {attributeObject.map((item, index) => {
                                                                    return (
                                                                        <React.Fragment>
                                                                            {Object.keys(item).map((key, index) => {
                                                                                const generateName = key.toLowerCase().replace(/\s+/g, '-');
                                                                                const explicitProperties = item[key];
                                                                                return (
                                                                                    <div className="cmds-grid__item">
                                                                                        <h4 className="cmds-font-size--base">{key}</h4>
                                                                                        <Select
                                                                                            id={`${id}-${generateName}`}
                                                                                            value={componentProps[explicitProperties[index].propName]}
                                                                                            onChange={(event) => {
                                                                                                const propToUpdate = explicitProperties[index].propName;
                                                                                                const valueToUpdate = event.currentTarget.value;
                                                                                                this.toggleComponentProp(propToUpdate, valueToUpdate)();
                                                                                            }}
                                                                                        >
                                                                                            {explicitProperties.map((propertyObject) => {
                                                                                                return (
                                                                                                    <option value={propertyObject.value}>
                                                                                                        {propertyObject.displayName}
                                                                                                    </option>
                                                                                                )
                                                                                            })}
                                                                                        </Select>
                                                                                    </div>
                                                                                )
                                                                            })}
                                                                        </React.Fragment>
                                                                    );
                                                                })}
                                                            </React.Fragment>
                                                        );
                                                    }
                                                })}
                                            </div>
                                        </React.Fragment>
                                    ) : (
                                        <div className="cmds-grid cmds-grid--gutter-h-5x-large">
                                            {Object.keys(attributesData).map((key, index) => {
                                                const attributeObject = attributesData[key];
                                                const generateName = key.toLowerCase().replace(/\s+/g, '-');
                                                return (
                                                    <div className="cmds-grid__item cmds-grid-2">
                                                        <Spacing outsideSize="small">
                                                            <h4 className="cmds-font-size--base">{key}</h4>
                                                        </Spacing>
                                                        {attributesData[key][0].type === 'select' ? (
                                                            <Select
                                                                id={`${id}-${generateName}`}
                                                                value={componentProps[attributeObject[index].propName]}
                                                                onChange={(event) => {
                                                                    const propToUpdate = attributeObject[index].propName;
                                                                    const valueToUpdate = event.currentTarget.value;
                                                                    this.toggleComponentProp(propToUpdate, valueToUpdate)();
                                                                }}
                                                            >
                                                                {attributeObject.map((item) => {
                                                                    return (
                                                                        <option value={item.value}>
                                                                            {item.displayName}
                                                                        </option>
                                                                    )
                                                                })}
                                                            </Select>
                                                        ) : (
                                                            attributeObject.map((item) => {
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
                                                            })
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                    {hasDisclaimer &&
                                        <Spacing topSize="base">
                                            <p className="cmds-font-size--x-small">{disclaimerText}</p>
                                        </Spacing>
                                    }
                                    <Divider spacing="base" />
                                    {controlsData && (
                                        <React.Fragment>
                                            <div className="cmds-g-layout-pinned">
                                                <div></div>
                                                {Object.keys(controlsData).map((key, index) => {
                                                    const item = controlsData[key];
                                                    const generateDisplayName = item.displayName.toLowerCase().replace(/\s+/g, '-');
                                                    const generateId = `${id}-${generateDisplayName}`;

                                                    if (item.type === 'toggle') {
                                                        return (
                                                            <Toggle
                                                                checked={componentProps[item.propName] === true}
                                                                id={generateId}
                                                                label={item.displayName}
                                                                onChange={this.toggleChoice(item.propName)}
                                                            />
                                                        )
                                                    }
                                                })}
                                            </div>
                                            <Divider spacing="base" />
                                        </React.Fragment>
                                    )}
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
                {code && (
                    <React.Fragment>
                        <h3 className="doc-h3">Code sample</h3>
                        <Codeblock>{code}</Codeblock>
                    </React.Fragment>
                )}
            </React.Fragment>
        )
    }
}

export {InteractiveExample};