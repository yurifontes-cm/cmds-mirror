import React, {PureComponent, useState, Component} from 'react';
import {Box} from '@cmds/box';
import {Lozenge} from '@cmds/lozenge';
import {Button} from '@cmds/button';
import {Toggle} from '@cmds/toggle';
import {Choice} from '@cmds/choice';
import {Divider} from '@cmds/divider';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

import {generateCodeSample, getPropsFromQueryString, setQueryFromState} from './exampleHelpers';

import {Banner} from '@cmds/banner';

interface BannerExampleConfigProps {
    setExampleCode: React.ReactNode;
}

interface BannerExampleConfigState {
    appearance: 'info' | 'error' | 'caution' | 'success';
    isActive: boolean;
    isDismissible: boolean;
    [stateKey: string]: boolean | string;
}

enum BannerAppearanceKeys {
    info = 'info',
    error = 'error',
    caution = 'caution',
    success = 'success',
}

const bannerMessages = {
    info: {
        heading: 'Your engagement segments are being calculated',
        text:
            'It can take up to 48 hours to set up your engagement segments for the first time, but it’s usually less.',
    },
    error: {
        heading: 'Your settings can’t be saved',
        text: 'Correct the issues below and try again.',
    },
    caution: {
        heading: 'Before you can send to a list of this size, you’ll need approval',
        text:
            'You’ll be prompted to start the approval process when a campaign has been created and this list, or a similar number of subscribers, are added as recipients.',
    },
    success: {
        heading: 'Welcome to the Premier plan',
        text:
            'Thanks for upgrading! You have access to everything you’ve already been enjoying plus the features that are exclusive to Premier.',
    },
};

enum BannerAttributesKeys {
    isActive = 'isActive',
    isDismissible = 'isDismissible',
}

class BannerExampleConfig extends Component<BannerExampleConfigProps, BannerExampleConfigState> {
    constructor(props) {
        super(props);

        this.state = {
            appearance: BannerAppearanceKeys.info,
            isActive: true,
            isDismissible: false,
        };
    }

    componentDidMount() {
        const queryProps = getPropsFromQueryString();

        this.setState(() => {
            return {
                ...queryProps,
            };
        });
    }

    componentDidUpdate() {
        setQueryFromState({state: this.state, filterKeys: ['isActive']});
    }

    setAppearanceChoice = (choiceKey: string) => () => {
        this.setState(() => {
            const {appearance} = this.state;

            return {
                appearance: choiceKey,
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

    resetExample = () => {
        this.setState(() => {
            return {
                appearance: BannerAppearanceKeys.info,
                isActive: true,
                isDismissible: false,
            };
        });
    };

    getBannerMessage = (appearance: string) => {
        let bannerHeading = '';
        let bannerText = '';
        switch (appearance) {
            case BannerAppearanceKeys.info:
                bannerHeading = bannerMessages.info.heading;
                bannerText = bannerMessages.info.text;
                break;
            case BannerAppearanceKeys.error:
                bannerHeading = bannerMessages.error.heading;
                bannerText = bannerMessages.error.text;
                break;
            case BannerAppearanceKeys.caution:
                bannerHeading = bannerMessages.caution.heading;
                bannerText = bannerMessages.caution.text;
                break;
            case BannerAppearanceKeys.success:
                bannerHeading = bannerMessages.success.heading;
                bannerText = bannerMessages.success.text;
                break;
        }

        return {
            bannerHeading,
            bannerText,
        };
    };

    render() {
        const {appearance, isActive, isDismissible} = this.state;

        const {setExampleCode} = this.props;

        const bridgingStateProps = {
            appearance,
            onClose: isDismissible,
        };

        const codeSampleConfig = {
            componentName: `Banner`,
            // boolean based for now
            children: '',
            wrapper: `const BannerWrapper = () => {
    const [isActive, setActive] = useState(true);`,
            implicitProperties: {
                onClose: false,
            },
            conditionalProperties: {
                onClose: {
                    true: {
                        onClose: `() => {setActive(!isActive)}`,
                    },
                },
                appearance: {
                    info: {
                        heading: bannerMessages.info.heading,
                        children: bannerMessages.info.text,
                    },
                    error: {
                        heading: bannerMessages.error.heading,
                        children: bannerMessages.error.text,
                    },
                    caution: {
                        heading: bannerMessages.caution.heading,
                        children: bannerMessages.caution.text,
                    },
                    success: {
                        heading: bannerMessages.success.heading,
                        children: bannerMessages.success.text,
                    },
                },
            },
            // simple for now
            // different appearances set different headings/text
            properties: {
                appearance: {
                    type: 'string',
                    disabledBy: {},
                },
                onClose: {
                    type: 'function',
                    disabledBy: {},
                },
            },
        };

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
                                        checked={appearance === BannerAppearanceKeys.info}
                                        type="radio"
                                        name="interactive-banner-appearance"
                                        label="Info"
                                        id="info"
                                        onChange={this.setAppearanceChoice(BannerAppearanceKeys.info)}
                                    />
                                    <Choice
                                        checked={appearance === BannerAppearanceKeys.error}
                                        type="radio"
                                        name="interactive-banner-appearance"
                                        label="Error"
                                        id="error"
                                        onChange={this.setAppearanceChoice(BannerAppearanceKeys.error)}
                                    />
                                    <Choice
                                        checked={appearance === BannerAppearanceKeys.caution}
                                        type="radio"
                                        name="interactive-banner-appearance"
                                        label="Caution"
                                        id="caution"
                                        onChange={this.setAppearanceChoice(BannerAppearanceKeys.caution)}
                                    />
                                    <Choice
                                        checked={appearance === BannerAppearanceKeys.success}
                                        type="radio"
                                        name="interactive-banner-appearance"
                                        label="Success"
                                        id="success"
                                        onChange={this.setAppearanceChoice(BannerAppearanceKeys.success)}
                                    />
                                </div>
                                <div className="cmds-grid__item cmds-grid-2">
                                    <Spacing below="small">
                                        <h4 className="cmds-font-size--base">Attributes</h4>
                                    </Spacing>
                                    <Choice
                                        checked={isDismissible}
                                        type="checkbox"
                                        name="interactive-banner-attribute"
                                        label="Dismissible"
                                        id="dismissible"
                                        onChange={this.toggleChoice(BannerAttributesKeys.isDismissible)}
                                    />
                                </div>
                            </div>
                            <Divider spacing="base" />
                            <div className="cmds-g-layout-grouping">
                                <Button
                                    isDisabled={!isDismissible}
                                    appearance="secondary"
                                    size="small"
                                    onClick={this.resetExample}>
                                    Reset example
                                </Button>
                            </div>
                            <Divider spacing="base" />
                            <div className="doc-component-preview doc-component-preview--no-border">
                                <div className="doc-component-preview__label">
                                    <Lozenge>Preview</Lozenge>
                                </div>
                                {isActive && (
                                    <Banner
                                        appearance={appearance}
                                        heading={this.getBannerMessage(appearance).bannerHeading}
                                        onClose={isDismissible && this.toggleChoice(BannerAttributesKeys.isActive)}>
                                        {this.getBannerMessage(appearance).bannerText}
                                    </Banner>
                                )}
                            </div>
                        </Spacing>
                    </Box>
                </Spacing>
            </div>
        );
    }
}

const BannerExamples = () => {
    const [exampleCode, setExampleCode] = useState('');

    return (
        <React.Fragment>
            <Spacing below="large">
                <BannerExampleConfig setExampleCode={setExampleCode} />
            </Spacing>
            <h3 className="doc-h3">Code sample</h3>
            <Codeblock>{exampleCode}</Codeblock>
        </React.Fragment>
    );
};

export {BannerExamples};

/**
 * `<Banner
    appearance="info"
    heading="Your engagement segments are being calculated"
>
    <p>It can take up to 48 hours to set up your engagement segments for the first time, but it’s usually less.</p>
</Banner>

<Banner appearance="success"
    heading="Your card has been saved"
/>

// Create your own wrapper to control state
<BannerWrapper>
    {({isActive, onClose}) => (
        <div>
            {isActive && (
                <Banner
                    appearance="caution"
                    heading="Before you can send to a list of this size, you’ll need approval"
                    onClose={onClose}
                >
                    <p>You’ll be prompted to start the approval process when a campaign has been created and this list, or a similar number of subscribers, are added as recipients.</p>
                </Banner>
            )}
        </div>
    )}
</BannerWrapper>`
 */

//  const BannerWrapper = () => {
//      const [isActive, setActive] = useState(true);

//      return (

//      )
//  }
