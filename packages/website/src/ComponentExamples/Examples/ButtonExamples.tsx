import React, {Component, useState} from 'react';
import {Button} from '@cmds/button';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';

import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';

enum ButtonAttributesKeys {
    hasIcon = 'hasIcon',
    disabled = 'disabled',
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

interface ComponentProps {
    [key: string]: any;
}

const ButtonExamplePreview = ({componentProps}: ComponentProps) => {
    const {
        appearance,
        isIconButton,
        disabled,
        isLoading,
        size,
        hasIcon
    } = componentProps;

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

    return (
        <Button
            id="button-example-config-preview"
            appearance={appearance}
            disabled={disabled}
            isIconOnly={isIconButton}
            isLoading={isLoading}
            size={size}>
            {isIconButton && <CloseCircleIcon size="32" />}
            {hasIcon && <AddIcon size="16" />}
            {hasIcon && 'Manage tags'}
            {!isIconButton && !hasIcon && buttonText(appearance)}
        </Button>
    )
}

const codeSampleConfig = {
    componentName: `Button`,
    children: 'Send a test campaign',
    implicitProperties: {
        hasIcon: false,
        disabled: false,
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
        disabled: {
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

interface ButtonStateProps {
    appearance: ButtonAppearanceKeys.primary | ButtonAppearanceKeys.secondary | ButtonAppearanceKeys.link | ButtonAppearanceKeys.linkSecondary;
    buttonText: string;
    hasIcon: boolean;
    disabled: boolean;
    isIconButton: boolean;
    isLoading: boolean;
    size: string;
}

const ButtonExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const {appearance, hasIcon, disabled, isIconButton, isLoading, size} = stateProps as ButtonStateProps;

    const bridgingStateProps = {
        ...stateProps,
        isIconOnly: isIconButton,
    };

    const codeSample = generateCodeSample(codeSampleConfig, bridgingStateProps);

    return (
        <InteractiveExample
            id="ffffbutton"
            onPropChange={(change) => onSetStateProps(change)}
            defaultProps={{
                appearance: ButtonAppearanceKeys.primary,
                size: ButtonSizeKeys.large,
                children: 'Send a test campaign',
                isIconOnly: false,
            }}
            attributesData={{
                Appearance: [
                    {
                        type: 'choice',
                        propName: 'appearance',
                        value: ButtonAppearanceKeys.primary,
                        displayName: 'Primary',
                        disabledByProps: {
                            isIconButton: [true],
                        }
                    },
                    {
                        type: 'choice',
                        propName: 'appearance',
                        value: ButtonAppearanceKeys.secondary,
                        displayName: 'Secondary',
                        disabledByProps: {
                            isIconButton: [true],
                        }
                    },
                    {
                        type: 'choice',
                        propName: 'appearance',
                        value: ButtonAppearanceKeys.danger,
                        displayName: 'Danger',
                        disabledByProps: {
                            isIconButton: [true],
                        }
                    },
                    {
                        type: 'choice',
                        propName: 'appearance',
                        value: ButtonAppearanceKeys.link,
                        displayName: 'Link',
                        disabledByProps: {
                            size: [ButtonSizeKeys.small, ButtonSizeKeys.full],
                            isIconButton: [true],
                        }
                    },
                    {
                        type: 'choice',
                        propName: 'appearance',
                        value: ButtonAppearanceKeys.linkSecondary,
                        displayName: 'Link secondary',
                        disabledByProps: {
                            size: [ButtonSizeKeys.small, ButtonSizeKeys.full],
                            isIconButton: [true],
                        }
                    },
                ],
                Size: [
                    {
                        type: 'choice',
                        propName: 'size',
                        value: ButtonSizeKeys.small,
                        displayName: 'Small',
                        disabledByProps: {
                            appearance: [ButtonAppearanceKeys.link, ButtonAppearanceKeys.linkSecondary],
                            isIconButton: [true],
                            hasIcon: [true],
                        }
                    },
                    {
                        type: 'choice',
                        propName: 'size',
                        value: ButtonSizeKeys.large,
                        displayName: 'Large',
                        disabledByProps: {
                            isIconButton: [true],
                        }
                    },
                    {
                        type: 'choice',
                        propName: 'size',
                        value: ButtonSizeKeys.full,
                        displayName: 'Full',
                        disabledByProps: {
                            appearance: [ButtonAppearanceKeys.link, ButtonAppearanceKeys.linkSecondary],
                            isIconButton: [true],
                            hasIcon: [true],
                        }
                    },
                ],
                Attributes: [
                    {
                        type: 'boolean',
                        propName: 'disabled',
                        value: false,
                        displayName: 'Disabled',
                        disabledByProps: {
                            appearance: [ButtonAppearanceKeys.link, ButtonAppearanceKeys.linkSecondary],
                            isLoading: [true],
                            isIconButton: [true],
                        }
                    },
                    {
                        type: 'boolean',
                        propName: 'isLoading',
                        value: false,
                        displayName: 'Loading',
                        disabledByProps: {
                            appearance: [ButtonAppearanceKeys.link, ButtonAppearanceKeys.linkSecondary],
                            size: [ButtonSizeKeys.small],
                            isIconButton: [true],
                        }
                    },
                    {
                        type: 'boolean',
                        propName: 'hasIcon',
                        value: false,
                        displayName: 'Has icon with text',
                        disabledByProps: {
                            appearance: [ButtonAppearanceKeys.link, ButtonAppearanceKeys.linkSecondary],
                            size: [ButtonSizeKeys.small, ButtonSizeKeys.full],
                            isIconButton: [true],
                        }
                    },
                    {
                        type: 'boolean',
                        propName: 'isIconButton',
                        value: false,
                        displayName: 'Icon button',
                        disabledByProps: {
                            hasIcon: [true]
                        }
                    },
                ],
            }}
            component={(componentProps) => <ButtonExamplePreview {...componentProps} />}
            code={codeSample}
        />
    );
}


export {ButtonExamples};
