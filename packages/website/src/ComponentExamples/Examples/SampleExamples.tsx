import React, {useState} from 'react';
import {Sample} from '@cmds/Sample';
import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';

interface ComponentProps {
    [key: string]: any;
}

/**
 * 🎨 🖌 🖼
 *
 * Re-create your component here, passing through relevant properties and configs.
 *
 * Passing {...componentProps} will often suffice, but you might have to deconstruct
 * if you are going to get specific:
 *
 * ```
 * const {hasIcon} = componentProps;
 *
 * <Sample {...componentProps}>
 *     {hasIcon && <Icon />}
 *     Hello
 * </Sample>
 * ```
 */

const SampleExamplePreview = ({componentProps}: ComponentProps) => (
    <React.Fragment>
        <Sample {...componentProps}>
            Hello and welcome to the sample
        </Sample>
    </React.Fragment>
);

/**
 * 🤖 ⚡️ 🚘
 *
 * Generate the code for the example.
 *
 * Note: This behaves independently of the configuration panel and the preview.
 * You can work on this separately.
 *
 * 🌯 `wrapper`:
 * Wrapping content. The end part of the wrapper will be applied automatically.
 *
 * 🧒 `children`:
 * Appears like <Sample>Send a test</Sample>
 *
 * 📭 `implicitProperties`:
 * Implicit properties are configurations that are excluded from the code
 * generation, e.g. default settings. Leave implicitProperties empty if you
 * have nothing to add – don’t remove.
 *
 * 🍚 `defaultProperties`:
 * Default properties add property code that is always present, no matter what
 * configuration is selected. This might be things like `id`s.
 *
 * 🍣 `conditionalProperties`:
 * Conditional properties determine what the code displays when a configuration
 * configuration is selected. Make sure you add the property to the below
 * `properties` first.
 *
 * 🐟 `properties`:
 * Specify any properties that should be part of the code generation. This
 * would typically be all the properties associated with the component that you
 * want to add in the preview.
 * For `type`, you can choose string, boolean, or function.
 */

const codeSampleConfig = {
    componentName: `Sample`,
    wrapper: `const [selectedValue, setSelectedValue] = useState('');`,
    children: 'Send a test',
    implicitProperties: {
        // isLoading: false,
    },
    defaultProperties: `id="sample-default-properties"
        onChange={(event) => {setSelectedValue(event.currentTarget.value)}}
        label="Oh hello?"`,
    conditionalProperties: {
        appearance: {
            primary: {
                // The `children` prop content will update when the primary
                // appearance is selected.
                children: `Send a test campaign`,
                // You can also add new props that may not be in the configuration.
                heading: `UI Services`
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
        hasIcon: {
            true: {
                // The `children` prop content will update when `hasIcon`
                // is checked.
                children: `<AddIcon size="16" /> Manage tags`,
            },
        },
    },
    properties: {
        appearance: {
            type: 'string',
            disabledBy: {
                // `disabledBy` will disable and hide properties from the code
                // based on what you pass to it. Leave it empty if you have
                // nothing to add – don’t remove.
                //
                // The appearance prop will not be shown when the `hasIcon`
                // value is true.
                //
                // hasIcon: [true],
                //
                // The appearance prop will not be shown when the `type`
                // value is `link` or `button`.
                //
                // type: ['link', 'button'],
            },
        },
    },
};

/**
 * 🔘 ✅ ♦️
 *
 * Display the examples using the `InteractiveExample` component.
 *
 * The component displays a series of controls that maps to the component preview in SampleExamplePreview.
 * The controls will be radios, checkboxes, or select menus, depending on what you choose.
 *
 * 📒
 * If a configuration name does not exactly map to the name of the name of the property in the component:
 * You will need to use bridgingStateProps to map the real propName to the “fake” one.
 * You will also need to type the props and deconstruct them as well. See the commented out code below.
 */

// interface SampleStateProps {
//     hasLabel?: boolean;
//     menuOption?: 'default' | 'pre-selected' | 'disabled-options';
// }

const SampleExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    // const {hasLabel, menuOption} = stateProps as SampleStateProps;

    // const bridgingStateProps = {
    //     ...stateProps,
    //     hideLabel: !hasLabel, // `hideLabel` is the real label, and maps to the “fake” one
    //     menuOption, // example of a “fake” prop that gets passed to SampleExamplePreview
    // };

    // Replace `stateProps` with `bridgingStateProps` if you use bridging props
    const codeSample = generateCodeSample(codeSampleConfig, stateProps);

    return (
        <React.Fragment>
            <InteractiveExample
                id="sample" // must be provided
                onPropChange={(change) => onSetStateProps(change)}
                defaultProps={{
                    appearance: 'primary',
                    size: 'large',
                    children: 'Send a test',
                    hasIcon: false,
                }}
                // 📝 ❓
                //
                // Optional disclaimer text for the component preview.
                // You will need to add the asterisk in the displayName of the relevant prop below.
                //
                // hasDisclaimer={true}
                // disclaimerText="* You may need to interact with the component to see this change."
                attributesData={{
                    // Each title displays in a new column, in this case “Appearance” is the title of
                    // this group of controls.
                    //
                    // 🔘
                    // `type`:
                    // For `type`, you have some options:
                    // • 'choice' – multi radio option
                    // • 'boolean' – checkbox option
                    // • 'select' – multi select option
                    // Choose what best corresponds to the component’s prop and what best displays the
                    // amount of options.
                    //
                    // 🔧
                    // `propName`:
                    // propName most likely corresponds to the actual prop name in the component, e.g.
                    // `size`, but in some cases may be different if you are displaying the data in a
                    // different way. For example, the prop name may be “hasIcon” because you have a
                    // variant of the component that allows you to add an icon but not necessarily via
                    // a prop.
                    //
                    // 🖥
                    // `displayName`:
                    // The name that is visually displayed next to the control.
                    //
                    // ➗
                    // `value`:
                    // The value should correspond to the actual value that should be passed to the control.
                    // That may be a string or a boolean.
                    //
                    // 🚫
                    // `disabledByProps`:
                    // Some configurations in the preview are not/should not be possible, so we want to
                    // disable those controls. Specify when this control should be disabled.
                    Appearance: [
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'primary',
                            displayName: 'Primary',
                            disabledByProps: {
                                isIconButton: [true],
                            }
                        },
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'secondary',
                            displayName: 'Secondary',
                            disabledByProps: {
                                isIconButton: [true],
                            }
                        },
                    ],
                    Attributes: [
                        {
                            type: 'boolean',
                            propName: 'isLoading',
                            value: false,
                            displayName: 'Loading',
                            disabledByProps: {
                                appearance: ['link', 'link-secondary'],
                                size: ['small'],
                                isIconButton: [true],
                            }
                        },
                        {
                            type: 'boolean',
                            propName: 'hasIcon',
                            value: false,
                            displayName: 'Has icon with text',
                            disabledByProps: {
                                appearance: ['link', 'link-secondary'],
                                size: ['small'],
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
                component={(componentProps) => <SampleExamplePreview {...componentProps} />}
                code={codeSample}
            />
        </React.Fragment>
    );
}

export {SampleExamples};
