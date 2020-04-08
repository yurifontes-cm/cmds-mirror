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
import {getPropsFromQueryString, setQueryFromState} from '../Examples/exampleHelpers';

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

    onPropChange?: (change: any) => void;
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
        };
    }

    componentDidMount() {
        const {onPropChange} = this.props;
        const {componentProps} = this.state;

        const queryProps = getPropsFromQueryString();

        this.setState(() => {
            return {
                componentProps: {
                    ...componentProps,
                    ...queryProps,
                },
            };
        });

        if (onPropChange) {
            onPropChange(componentProps);
        }
    }

    componentDidUpdate(props, state) {
        const {onPropChange} = this.props;
        const {componentProps} = this.state;

        setQueryFromState({
            state: componentProps,
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });

        if (onPropChange) {
            onPropChange(componentProps);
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
            };
        });
    };

    toggleComponentProp = (stateKey: string, stateValue: string) => () => {
        this.setState((currentState) => {
            const {componentProps} = currentState;
            const currentValue = componentProps[stateKey];

            return {
                componentProps: {
                    ...componentProps,
                    [stateKey]: stateValue,
                },
            };
        });
    };

    displayProperties = (id, data, componentProps) => {
        return Object.keys(data).map((key, index) => {
            const attributeObject = data[key];
            const generateName = key.toLowerCase().replace(/\s+/g, '-');

            const isSelectType =
                data[key][0].type === 'select' || (attributeObject[index] && attributeObject[index].type === 'select'); // checks for arrays without explicit object

            if (key !== 'Explicit') {
                return (
                    <div className="cmds-grid__item cmds-grid-3">
                        <Spacing below="small">
                            <h4 className="cmds-font-size--base">{key}</h4>
                        </Spacing>
                        {isSelectType ? (
                            <Select
                                id={`${id}-${generateName}`}
                                value={componentProps[attributeObject[index].propName]}
                                onChange={(event) => {
                                    const propToUpdate = attributeObject[index].propName;
                                    const valueToUpdate = event.currentTarget.value;
                                    this.toggleComponentProp(propToUpdate, valueToUpdate)();
                                }}>
                                {attributeObject.map((item) => (
                                    <option value={item.value}>{item.displayName}</option>
                                ))}
                            </Select>
                        ) : (
                            attributeObject.map((item) => {
                                const generateName = key.toLowerCase().replace(/\s+/g, '-');
                                const generateDisplayName = item.displayName.toLowerCase();
                                const generateId = `${id}-${generateName}-${generateDisplayName}`;
                                const generateGroupName = `interactive-${id}-${item.propName}`;

                                const isPropertyDisabled = item.disabledByProps && (
                                    Object.keys(item.disabledByProps).some((disabledKey) => {
                                        const disabledArray = item.disabledByProps[disabledKey];

                                        return disabledArray.some((disabledValue) => componentProps[disabledKey] === disabledValue);
                                    }
                                ));

                                if (item.type === 'choice') {
                                    return (
                                        <Choice
                                            disabled={isPropertyDisabled}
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
                                            disabled={isPropertyDisabled}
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
            }
        });
    };

    displayExplicitProperties = (id, data, componentProps) => {
        return Object.keys(data).map((key, index) => {
            const attributeObject = data[key];
            const generateName = key.toLowerCase().replace(/\s+/g, '-');

            if (key === 'Explicit') {
                return attributeObject.map((item, index) =>
                    Object.keys(item).map((key, index) => {
                        const generateName = key.toLowerCase().replace(/\s+/g, '-');
                        const properties = item[key];
                        return (
                            <div className="cmds-grid__item">
                                <h4 className="cmds-font-size--base">{key}</h4>
                                <Select
                                    id={`${id}-${generateName}`}
                                    value={componentProps[properties[index].propName]}
                                    onChange={(event) => {
                                        const propToUpdate = properties[index].propName;
                                        const valueToUpdate = event.currentTarget.value;
                                        this.toggleComponentProp(propToUpdate, valueToUpdate)();
                                    }}>
                                    {properties.map((propertyObject) => (
                                        <option value={propertyObject.value}>{propertyObject.displayName}</option>
                                    ))}
                                </Select>
                            </div>
                        );
                    })
                );
            }
            return undefined;
        });
    };

    displayButtonControls = (id, controlsData, componentProps) => {
        return (
            Object.keys(controlsData).map((controlType, index) => {
                const item = controlsData[index];
                const generateDisplayName = item.displayName
                    .toLowerCase()
                    .replace(/\s+/g, '-');
                const generateId = `${id}-${generateDisplayName}`;

                if (item.type === 'button') {
                    return (
                        <Button
                            id={generateId}
                            appearance="secondary"
                            size="small"
                            onClick={item.onClick}
                        >
                            {item.displayName}
                        </Button>
                    );
                }
            })
        );
    }

    displayToggleControls = (id, controlsData, componentProps) => {
        return (
            Object.keys(controlsData).map((controlType, index) => {
                const item = controlsData[index];
                const generateDisplayName = item.displayName
                    .toLowerCase()
                    .replace(/\s+/g, '-');
                const generateId = `${id}-${generateDisplayName}`;

                if (item.type === 'toggle') {
                    return (
                        <Toggle
                            checked={componentProps[item.propName] === true}
                            id={generateId}
                            label={item.displayName}
                            onChange={this.toggleChoice(item.propName)}
                        />
                    );
                }
            })
        );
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

        const {componentProps} = this.state;

        const showComponentPreview = (
            <div className="doc-component-preview doc-component-preview--no-border">
                <div className="doc-component-preview__label">
                    <Lozenge>Preview</Lozenge>
                </div>
                {ComponentPreview({componentProps})}
            </div>
        );

        return (
            <React.Fragment>
                <Spacing below="large">
                    <div className="doc-example-config">
                        <Spacing between="large">
                            <Box appearance="dark">
                                <Spacing inside="base">
                                    <Spacing below="base">
                                        <h3 className="cmds-font-size--large">Component preview configuration</h3>
                                    </Spacing>
                                    {attributesData.hasOwnProperty('Explicit') ? (
                                        <React.Fragment>
                                            <Spacing below="medium">
                                                <div className="cmds-grid cmds-grid--gutter-h-large">
                                                    {this.displayProperties(id, attributesData, componentProps)}
                                                </div>
                                            </Spacing>
                                            <Spacing below="tiny">
                                                <h4 className="cmds-font-size--base">Explicit properties</h4>
                                            </Spacing>
                                            <Spacing below="base">
                                                <p className="cmds-font-size--small">
                                                    These properties are more specific and will override any of the
                                                    regular properties. Choose the default option to reset.
                                                </p>
                                            </Spacing>
                                            <div className="cmds-grid cmds-grid--gutter-h-large">
                                                {this.displayExplicitProperties(id, attributesData, componentProps)}
                                            </div>
                                        </React.Fragment>
                                    ) : (
                                        <div className="cmds-grid cmds-grid--gutter-h-5x-large">
                                            {this.displayProperties(id, attributesData, componentProps)}
                                        </div>
                                    )}
                                    {hasDisclaimer && (
                                        <Spacing top="base">
                                            <p className="cmds-font-size--x-small">{disclaimerText}</p>
                                        </Spacing>
                                    )}
                                    <Divider spacing="base" />
                                    {controlsData && (
                                        <React.Fragment>
                                            <div className="cmds-g-layout-pinned">
                                                <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                                                    {this.displayButtonControls(id, controlsData, componentProps)}
                                                </div>
                                                <Spacing between="small">
                                                    {this.displayToggleControls(id, controlsData, componentProps)}
                                                </Spacing>
                                            </div>
                                            <Divider spacing="base" />
                                        </React.Fragment>
                                    )}
                                    {showComponentPreview}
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
        );
    }
}

export {InteractiveExample};
