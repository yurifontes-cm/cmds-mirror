import React, {Component, useState} from 'react';
import {Box} from '@cmds/box';
import {Lozenge} from '@cmds/lozenge';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {Divider} from '@cmds/divider';
import {Spacing} from '@cmds/spacing';
import {AddIcon, ArrowRightIcon, CloseCircleIcon} from '@cmds/icon';
import {Codeblock} from '@cmds/codeblock';

import {generateCodeSample} from './exampleHelpers';
import {valueContainerCSS} from 'react-select/src/components/containers';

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
    hasIcon = 'hasIcon',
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

const getPropsFromQuery = () => {
    const {location} = window;
    const {href} = location;
    const {hash} = location;

    const queryString = hash.split('?')[1];

    if (!queryString) {
        return {};
    }

    const properties = queryString.split('&');

    const appliedProperties = properties.reduce((acc, curr) => {
        const [key, value] = curr.split('=');

        const isAttributes = key === 'attributes';

        const parsedValues = isAttributes
            ? value.split(',').reduce((itemObj, itemValue) => {
                  return {
                      ...itemObj,
                      [itemValue]: true,
                  };
              }, {})
            : value;

        const property = key !== 'attributes' ? {[key]: parsedValues} : parsedValues;

        return {
            ...acc,
            ...property,
        };
    }, {});

    return appliedProperties;
};

const setQueryStringFromProps = () => {
    const queryString = Object.keys(stateProps)
        .map((key) => key + '=' + stateProps[key])
        .join('&');

    const cleanHash = window.location.hash.split('?')[0];

    window.history.replaceState({}, '', `${cleanHash}?${queryString}`);
};

const codeSampleConfig = {
    componentName: `Button`,
    // boolean based for now
    children: 'Send a test campaign',
    implicitProperties: {
        hasIcon: false,
        isDisabled: false,
        isIconOnly: false,
        isLoading: false,
    },
    conditionalProperties: {
        appearance: {
            primary: {
                children: `Send a test campaign`,
            },
            secondary: {
                children: `Add new field`,
            },
            danger: {
                children: `Delete this campaign`,
            },
            link: {
                children: `Send a test campaign`,
            },
            'link-secondary': {
                children: `Send a test campaign`,
            },
        },
        isIconOnly: {
            true: {
                children: `<CloseCircleIcon size="32" />`,
            },
        },
        hasIcon: {
            true: {
                children: `<AddIcon size="16" /> Manage tags`,
            },
        },
    },
    properties: {
        appearance: {
            type: 'string',
            disabledBy: {
                isIconOnly: [true],
            },
        },
        size: {
            type: 'string',
            disabledBy: {
                isIconOnly: [true],
                appearance: ['link', 'link-secondary'],
            },
        },
        isDisabled: {
            type: 'boolean',
            disabledBy: {
                isLoading: [true],
                isIconOnly: [true],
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
        hasIcon: {
            type: 'boolean',
            disabledBy: {
                hasIcon: [true],
                isIconOnly: [true],
            },
        },
    },
};

const getStatePropsForQuery = ({state, filterKeys = []}) => {
    const stateProps = Object.keys(state)
        .filter((key) => {
            return !filterKeys.includes(key);
        })
        .reduce((acc, currentKey) => {
            const {attributes = []} = acc;

            const currentValue = state[currentKey];

            const isBoolean = typeof currentValue === 'boolean';

            const appendValue = !isBoolean
                ? {[currentKey]: currentValue}
                : {
                      attributes: [...attributes, ...(currentValue === true ? [currentKey] : [])],
                  };

            return {
                ...acc,
                ...appendValue,
            };
        }, {});

    const queryString = Object.keys(stateProps)
        .map((key) => key + '=' + stateProps[key])
        .join('&');

    const cleanHash = window.location.hash.split('?')[0];

    window.history.replaceState({}, '', `${cleanHash}?${queryString}`);
};

class ButtonExampleConfig extends Component<ButtonConfigExampleProps, ButtonExampleConfigState> {
    constructor(props) {
        super(props);

        this.state = {
            appearance: 'primary',
            buttonText: 'Send a test campaign',
            isDisabled: false,
            hasIcon: false,
            isIconButton: false,
            isLoading: false,
            size: ButtonSizeKeys.large,
        };
    }

    componentDidMount() {
        const queryProps = getPropsFromQuery();

        // TODO: need validation
        // protect against state values that shouldnt exist
        // set query string when options are selected

        this.setState(() => {
            return {
                ...queryProps,
            };
        });
    }

    componentDidUpdate(prevProps, prevState) {
        getStatePropsForQuery({state: this.state, filterKeys: ['buttonText']});
    }

    setAppearanceChoice = (choiceKey: string) => () => {
        this.setState(() => {
            return {
                appearance: choiceKey,
            };
        });
    };

    setSizeChoice = (choiceKey: string) => () => {
        this.setState(() => {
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

        const {appearance, hasIcon, isDisabled, isIconButton, isLoading, size} = this.state;

        // this is here because we need the props to match up to their configured props
        const bridgingStateProps = {
            appearance,
            hasIcon,
            isDisabled,
            isIconOnly: isIconButton,
            isLoading,
            size,
        };

        const buttonIsLink =
            this.state.appearance === ButtonAppearanceKeys.link ||
            this.state.appearance === ButtonAppearanceKeys.linkSecondary;
        const buttonIsSmall = this.state.size === ButtonSizeKeys.small;
        const buttonIsFull = this.state.size === ButtonSizeKeys.full;

        const buttonText = (appearance: string) => {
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

        // we will probably need to type this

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
                                        disabled={isIconButton || buttonIsLink || hasIcon}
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
                                        disabled={isIconButton || buttonIsLink || hasIcon}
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
                                        disabled={isIconButton || buttonIsLink || buttonIsSmall || buttonIsFull}
                                        checked={this.state.hasIcon && !isIconButton}
                                        type="checkbox"
                                        name="interactive-button-attribute"
                                        label="Has icon with text"
                                        id="icon-text-button"
                                        onChange={this.toggleChoice(ButtonAttributesKeys.hasIcon)}
                                    />
                                    <Choice
                                        disabled={hasIcon}
                                        checked={this.state.isIconButton}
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
                                    {isIconButton && <CloseCircleIcon size="32" />}
                                    {!isIconButton && hasIcon && <AddIcon size="16" />}
                                    {!isIconButton && hasIcon && 'Manage tags'}
                                    {!isIconButton && !hasIcon && buttonText(appearance)}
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
