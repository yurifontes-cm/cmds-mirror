import React, {Component, useState} from 'react';
import {Box} from '@cmds/box';
import {Lozenge} from '@cmds/lozenge';
import {Button} from '@cmds/button';
import {Toggle} from '@cmds/toggle';
import {Choice} from '@cmds/choice';
import {Divider} from '@cmds/divider';
import {Spacing} from '@cmds/spacing';
import {ArrowRightIcon, CloseCircleIcon} from '@cmds/icon';
import {Codeblock} from '@cmds/codeblock';

interface ButtonExampleConfigState {
    appearance: string;
    buttonText: string;
    isDisabled: boolean;
    isIconButton: boolean;
    isLoading: boolean;
    size: string;
    [stateKey: string]: boolean | string;
}

interface ButtonConfigExampleProps {
    setExampleCode: (code: string) => void;
}

enum ButtonAttributesKeys {
    isDisabled = 'isDisabled',
    isIconButton = 'isIconButton',
    isLoading = 'isLoading',
}

enum ButtonAppearanceKeys {
    primary = 'primary',
    secondary = 'secondary',
    danger = 'danger',
    link = 'link',
    linkSecondary = 'link-secondary',
}

enum ButtonSizeKeys {
    small = 'small',
    large = 'large',
    full = 'full',
}

class ButtonExampleConfig extends Component<ButtonConfigExampleProps, ButtonExampleConfigState> {
    constructor(props) {
        super(props);

        this.state = {
            appearance: 'primary',
            buttonText: 'Send a test campaign',
            isDisabled: false,
            isIconButton: false,
            isLoading: false,
            size: ButtonSizeKeys.large,
        };
    }

    buttonText = (appearance: string) => {
        let buttonText = '';
        switch (appearance) {
            case 'primary':
                buttonText = 'Send a test campaign';
                break;
            case 'secondary':
                buttonText = 'Add new field';
                break;
            case 'danger':
                buttonText = 'Delete this campaign';
                break;
            default:
                buttonText = 'Send a test campaign';
        }

        return buttonText;
    };

    setAppearanceChoice = (choiceKey: string) => () => {
        this.setState(() => {
            const {appearance} = this.state;

            return {
                appearance: choiceKey,
            };
        });
    };

    setSizeChoice = (choiceKey: string) => () => {
        this.setState(() => {
            const {size} = this.state;

            return {
                size: choiceKey,
            };
        });
    };

    toggleChoice = (stateKey: string) => () => {
        this.setState((currentState) => {
            const currentValue = currentState[stateKey];

            return {
                [stateKey]: !currentValue,
            };
        });
    };

    render() {
        const {setExampleCode} = this.props;

        const {appearance, isDisabled, isIconButton, isLoading, size} = this.state;

        // this is here because we need the props to match up to their configured props
        const bridgingStateProps = {
            appearance,
            isDisabled,
            isIconOnly: isIconButton,
            isLoading,
            size,
        };

        const buttonIsLink =
            this.state.appearance === ButtonAppearanceKeys.link ||
            this.state.appearance === ButtonAppearanceKeys.linkSecondary;
        const buttonIsSmall = this.state.size === ButtonSizeKeys.small;

        // we will probably need to type this
        const codeSampleConfig = {
            componentName: `Button`,
            // boolean based for now
            children: {
                default: 'Send a test',
                isIconOnly: `<CloseCircleIcon size="32" />`,
            },
            // simple for now
            defaultProperties: `id="send-a-test"`,
            properties: {
                appearance: {
                    type: 'string',
                    disabledBy: {
                        isIconOnly: true,
                    },
                },
                size: {
                    type: 'string',
                    disabledBy: {
                        isIconOnly: true,
                        // currently only a single value can disable,
                        // replace with an array of options
                        appearance: 'link',
                    },
                },
                isDisabled: {
                    type: 'boolean',
                    disabledBy: {
                        isLoading: true,
                        isIconOnly: true,
                    },
                },
                isLoading: {
                    type: 'boolean',
                    disabledBy: {},
                },
                isIconOnly: {
                    type: 'boolean',
                    disabledBy: {},
                },
            },
        };

        // todo: extract to helper functions
        const createPropertyObject = (config, stateProps) => {
            const {properties} = config;

            const propertyData = Object.keys(properties).reduce((acc, propName) => {
                const {type, disabledBy} = properties[propName];

                const isPropertyDisabled = Object.keys(disabledBy).some((disabledKey) => {
                    const disabledValue = disabledBy[disabledKey];

                    return stateProps[disabledKey] === disabledValue;
                });

                if (!stateProps[propName] || isPropertyDisabled) {
                    return acc;
                }

                // separator for string types is talking marks, everything else is expression
                const separatorStart = type === 'string' ? `"` : `{`;
                const separatorEnd = type === 'string' ? `"` : `}`;

                const propString = `${propName}=${separatorStart}${stateProps[propName]}${separatorEnd}`;

                const newProperty = {
                    [propName]: propString,
                };

                return {
                    ...acc,
                    ...newProperty,
                };
            }, {});

            return propertyData;
        };

        const propObj = createPropertyObject(codeSampleConfig, bridgingStateProps);

        // same deal with the extracted function
        const generateChildrenCode = (config, stateProps) => {
            const {children} = config;

            const firstChild =
                Object.keys(children).find((child) => {
                    return stateProps[child];
                }) || 'default';

            // find a children prop that matches a state prop
            // if you do, return its children

            return children[firstChild];
        };

        const componentPropsCode = Object.keys(propObj)
            .map((prop) => {
                return propObj[prop];
            })
            .join(' ');

        const {componentName, defaultProperties} = codeSampleConfig;

        const openingTag = [componentName, defaultProperties, componentPropsCode].join(' ');

        const constructedButton = `<${openingTag}>${generateChildrenCode(
            codeSampleConfig,
            bridgingStateProps
        )}</${componentName}>`;

        setExampleCode(constructedButton);

        return (
            <div className="doc-example-config">
                <Spacing between="large">
                    <Box appearance="dark">
                        <Spacing inside="base">
                            <Spacing below="base">
                                <h3 className="cmds-font-size--large">Component preview configuration</h3>
                            </Spacing>
                            <div className="cmds-grid cmds-grid--gutter-h-5x-large">
                                <div className="cmds-grid__item cmds-grid-2">
                                    <Spacing below="small">
                                        <h4 className="cmds-font-size--base">Appearance</h4>
                                    </Spacing>
                                    <Choice
                                        disabled={isIconButton}
                                        checked={appearance === ButtonAppearanceKeys.primary}
                                        type="radio"
                                        name="interactive-button-appearance"
                                        label="Primary"
                                        id="primary"
                                        onChange={this.setAppearanceChoice(ButtonAppearanceKeys.primary)}
                                    />
                                    <Choice
                                        disabled={isIconButton}
                                        checked={appearance === ButtonAppearanceKeys.secondary}
                                        type="radio"
                                        name="interactive-button-appearance"
                                        label="Secondary"
                                        id="secondary"
                                        onChange={this.setAppearanceChoice(ButtonAppearanceKeys.secondary)}
                                    />
                                    <Choice
                                        disabled={isIconButton}
                                        checked={appearance === ButtonAppearanceKeys.danger}
                                        type="radio"
                                        name="interactive-button-appearance"
                                        label="Danger"
                                        id="danger"
                                        onChange={this.setAppearanceChoice(ButtonAppearanceKeys.danger)}
                                    />
                                    <Choice
                                        disabled={isIconButton || this.state.size !== ButtonSizeKeys.large}
                                        checked={appearance === ButtonAppearanceKeys.link}
                                        type="radio"
                                        name="interactive-button-appearance"
                                        label="Link"
                                        id="link"
                                        onChange={this.setAppearanceChoice(ButtonAppearanceKeys.link)}
                                    />
                                    <Choice
                                        disabled={isIconButton || this.state.size !== ButtonSizeKeys.large}
                                        checked={appearance === ButtonAppearanceKeys.linkSecondary}
                                        type="radio"
                                        name="interactive-button-appearance"
                                        label="Link secondary"
                                        id="link-secondary"
                                        onChange={this.setAppearanceChoice(ButtonAppearanceKeys.linkSecondary)}
                                    />
                                </div>
                                <div className="cmds-grid__item cmds-grid-2">
                                    <Spacing below="small">
                                        <h4 className="cmds-font-size--base">Size</h4>
                                    </Spacing>
                                    <Choice
                                        disabled={isIconButton || buttonIsLink}
                                        checked={size === ButtonSizeKeys.small}
                                        type="radio"
                                        name="interactive-button-size"
                                        label="Small"
                                        id="small"
                                        onChange={this.setSizeChoice(ButtonSizeKeys.small)}
                                    />
                                    <Choice
                                        disabled={isIconButton}
                                        checked={size === ButtonSizeKeys.large}
                                        type="radio"
                                        name="interactive-button-size"
                                        label="Large"
                                        id="large"
                                        onChange={this.setSizeChoice(ButtonSizeKeys.large)}
                                    />
                                    <Choice
                                        disabled={isIconButton || buttonIsLink}
                                        checked={size === ButtonSizeKeys.full}
                                        type="radio"
                                        name="interactive-button-size"
                                        label="Full"
                                        id="full"
                                        onChange={this.setSizeChoice(ButtonSizeKeys.full)}
                                    />
                                </div>
                                <div className="cmds-grid__item cmds-grid-2">
                                    <Spacing below="small">
                                        <h4 className="cmds-font-size--base">Attributes</h4>
                                    </Spacing>
                                    <Choice
                                        disabled={isIconButton || this.state.isLoading || buttonIsLink}
                                        checked={
                                            (this.state.isDisabled || this.state.isLoading) &&
                                            !buttonIsLink &&
                                            !isIconButton
                                        }
                                        type="checkbox"
                                        name="interactive-button-attribute"
                                        label="Disabled"
                                        id="disabled"
                                        onChange={this.toggleChoice(ButtonAttributesKeys.isDisabled)}
                                    />
                                    <Choice
                                        disabled={isIconButton || buttonIsLink || buttonIsSmall}
                                        checked={
                                            this.state.isLoading && !buttonIsLink && !buttonIsSmall && !isIconButton
                                        }
                                        type="checkbox"
                                        name="interactive-button-attribute"
                                        label="Loading"
                                        id="loading"
                                        onChange={this.toggleChoice(ButtonAttributesKeys.isLoading)}
                                    />
                                    <Choice
                                        checked={isIconButton}
                                        type="checkbox"
                                        name="interactive-button-attribute"
                                        label="Icon button"
                                        id="icon-button"
                                        onChange={this.toggleChoice(ButtonAttributesKeys.isIconButton)}
                                    />
                                </div>
                            </div>
                            <Divider spacing="base" />
                            <div className="doc-component-preview doc-component-preview--no-border">
                                <div className="doc-component-preview__label">
                                    <Lozenge>Preview</Lozenge>
                                </div>
                                <Button
                                    id="button-example-config-preview"
                                    appearance={!isIconButton && appearance}
                                    isDisabled={isDisabled && !buttonIsLink && !isIconButton}
                                    isIconOnly={isIconButton}
                                    isLoading={isLoading && !buttonIsLink && !buttonIsSmall && !isIconButton}
                                    size={size}>
                                    {isIconButton ? <CloseCircleIcon size="32" /> : this.buttonText(appearance)}
                                </Button>
                            </div>
                        </Spacing>
                    </Box>
                </Spacing>
            </div>
        );
    }
}

const ButtonExamples = () => {
    const [exampleCode, setExampleCode] = useState('');
    return (
        <React.Fragment>
            <Spacing below="large">
                <ButtonExampleConfig setExampleCode={setExampleCode} />
            </Spacing>
            <h3 className="doc-h3">Code sample</h3>
            <Codeblock>{exampleCode}</Codeblock>
        </React.Fragment>
    );
};

export {ButtonExamples};
