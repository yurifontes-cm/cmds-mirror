import React, {PureComponent, useState, Component} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample, getPropsFromQueryString, setQueryFromState} from './exampleHelpers';
import {Button} from '@cmds/button';
import {Banner} from '@cmds/banner';

enum BannerAppearanceKeys {
    info = 'info',
    error = 'error',
    caution = 'caution',
    success = 'success',
}

enum BannerTypeKeys {
    default = 'default',
    simple = 'simple',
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

interface ComponentProps {
    [key: string]: any;
}

const BannerExamplePreview = ({componentProps}: ComponentProps) => {
    const [isActive, setActive] = useState(true);

    const {appearance, hasIcon, onClose, type} = componentProps;

    const getBannerMessage = (appearance: string) => {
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

    const onCloseFunction = () => {
        setActive(!isActive);
    };

    return (
        <React.Fragment>
            {isActive ? (
                <Banner
                    appearance={appearance}
                    hasIcon={hasIcon}
                    heading={getBannerMessage(appearance).bannerHeading}
                    onClose={onClose && onCloseFunction}
                    type={type === BannerTypeKeys.default || type}>
                    {getBannerMessage(appearance).bannerText}
                </Banner>
            ) : (
                <Button
                    appearance="secondary"
                    size="small"
                    onClick={() => {
                        setActive(!isActive);
                    }}>
                    Reset example
                </Button>
            )}
        </React.Fragment>
    );
};

interface BannerStateProps {
    appearance: 'info' | 'error' | 'caution' | 'success';
    isActive: boolean;
}

const BannerExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const {appearance, isActive} = stateProps as BannerStateProps;

    const bridgingStateProps = {
        ...stateProps,
    };

    const codeSampleConfig = {
        componentName: `Banner`,
        children: bannerMessages.info.text,
        wrapper: `const BannerWrapper = () => {
    const [isActive, setActive] = useState(true);`,
        implicitProperties: {
            onClose: false,
            hasIcon: true,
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
        properties: {
            appearance: {
                type: 'string',
                disabledBy: {},
            },
            type: {
                type: 'string',
                disabledBy: {
                    type: ['default'],
                },
            },
            onClose: {
                type: 'function',
                disabledBy: {},
            },
            hasIcon: {
                type: 'boolean',
                disabledBy: {},
            },
        },
    };

    const codeSample = generateCodeSample(codeSampleConfig, bridgingStateProps);

    return (
        <InteractiveExample
            id="banner"
            onPropChange={(change) => onSetStateProps(change)}
            defaultProps={{
                appearance: BannerAppearanceKeys.info,
                children: bannerMessages.info.text,
                onClose: false,
                hasIcon: true,
                type: BannerTypeKeys.default,
            }}
            attributesData={{
                Appearance: [
                    {
                        type: 'choice',
                        propName: 'appearance',
                        value: BannerAppearanceKeys.info,
                        displayName: 'Info',
                    },
                    {
                        type: 'choice',
                        propName: 'appearance',
                        value: BannerAppearanceKeys.error,
                        displayName: 'Error',
                    },
                    {
                        type: 'choice',
                        propName: 'appearance',
                        value: BannerAppearanceKeys.caution,
                        displayName: 'Caution',
                    },
                    {
                        type: 'choice',
                        propName: 'appearance',
                        value: BannerAppearanceKeys.success,
                        displayName: 'Success',
                    },
                ],
                Type: [
                    {
                        type: 'choice',
                        propName: 'type',
                        value: BannerTypeKeys.default,
                        displayName: 'Default (no `type` prop required)',
                    },
                    {
                        type: 'choice',
                        propName: 'type',
                        value: BannerTypeKeys.simple,
                        displayName: 'Simple',
                    },
                ],
                Attributes: [
                    {
                        type: 'boolean',
                        propName: 'onClose',
                        value: true,
                        displayName: 'Dismissible',
                    },
                    {
                        type: 'boolean',
                        propName: 'hasIcon',
                        value: true,
                        displayName: 'Has Icon',
                    },
                ],
            }}
            component={(componentProps) => <BannerExamplePreview {...componentProps} />}
            code={codeSample}
        />
    );
};

export {BannerExamples};
