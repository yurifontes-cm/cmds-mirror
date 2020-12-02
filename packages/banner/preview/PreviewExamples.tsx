
import React, {PureComponent, useState} from 'react';

import {Banner} from '../src/index';

type State = {
    isActive: boolean;
};

interface Props {
    children: RenderCallback;
}

type RenderProps = {
    isActive: boolean;
    onClose: () => void;
};

type RenderCallback = (args: RenderProps) => JSX.Element;

class BannerContainer extends PureComponent<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            isActive: true,
        };
    }

    onClose = () => {
        this.setState((state, props) => ({isActive: !state.isActive}));
    };

    render() {
        const {children: render} = this.props;

        return render({
            isActive: this.state.isActive,
            onClose: this.onClose,
        });
    }
}

const infoBanner = () => (
    <BannerContainer>
        {({isActive, onClose}) => (
            <div>
                {isActive && (
                    <Banner appearance="info" heading="Your card has been saved" onClose={onClose}>
                        <p>Make sure you purchase a ticket for the lottery.</p>
                    </Banner>
                )}

                <br />
                <br />
                <br />

                <Banner appearance="info" heading="Your card has been saved" />

                <br />
                <br />
                <br />

                <Banner appearance="info">
                    <p>We have made a small authorization on your new card, but no funds were taken</p>
                </Banner>
            </div>
        )}
    </BannerContainer>
);

const successBanner = () => (
    <BannerContainer>
        {({isActive, onClose}) => (
            <div>
                {isActive && (
                    <Banner appearance="success" heading="Your card has been saved" onClose={() => {}}>
                        <p>We have made a small authorization on your new card, but no funds were taken</p>
                    </Banner>
                )}

                <br />
                <br />
                <br />

                <Banner appearance="success" heading="Your card has been saved" />

                <br />
                <br />
                <br />

                <Banner appearance="success">
                    <p>We have made a small authorization on your new card, but no funds were taken</p>
                </Banner>
            </div>
        )}
    </BannerContainer>
);

const errorBanner = () => (
    <BannerContainer>
        {({isActive, onClose}) => (
            <div>
                {isActive && (
                    <Banner appearance="error" heading="Error" onClose={onClose}>
                        <p>Oh no, something has gone wrong.</p>
                    </Banner>
                )}

                <br />
                <br />
                <br />

                <Banner appearance="error" heading="Error" />

                <br />
                <br />
                <br />

                <Banner appearance="error">
                    <p>Oh no, something has gone wrong.</p>
                </Banner>
            </div>
        )}
    </BannerContainer>
);

const cautionBanner = () => (
    <BannerContainer>
        {({isActive, onClose}) => (
            <div>
                {isActive && (
                    <Banner appearance="caution" heading="Error" onClose={onClose}>
                        <p>Oh no, something has gone wrong.</p>
                    </Banner>
                )}

                <br />
                <br />
                <br />

                <Banner appearance="caution" heading="Error" />

                <br />
                <br />
                <br />

                <Banner appearance="caution">
                    <p>Oh no, something has gone wrong.</p>
                </Banner>
            </div>
        )}
    </BannerContainer>
);

const noIcon = () => (
    <BannerContainer>
        {({isActive, onClose}) => (
            <div>
                {isActive && (
                    <Banner hasIcon={false} heading="Error" onClose={onClose}>
                        <p>Oh no, something has gone wrong.</p>
                    </Banner>
                )}

                <br />
                <br />
                <br />

                <Banner appearance="success" heading="With Icon" />

                <br />
                <br />
                <br />

                <Banner hasIcon={false} appearance="caution">
                    <p>Oh no, something has gone wrong.</p>
                </Banner>
            </div>
        )}
    </BannerContainer>
);

const simpleType = () => (
    <BannerContainer>
        {({isActive, onClose}) => (
            <Banner appearance="caution" type="simple">
                <p>Oh no, something has gone wrong.</p>
            </Banner>
        )}
    </BannerContainer>
);


const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Info (default)',
                id: 'info',
            },
            {
                name: 'Error',
                id: 'error',
            },
            {
                name: 'Caution',
                id: 'caution',
            },
            {
                name: 'Success',
                id: 'success',
            },
        ],
    },
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Simple',
                id: 'simple',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Dismissible',
                id: 'isDismissible',
            },
            {
                name: 'Has Icon',
                id: 'hasIcon',
            },
        ],
    },
];

const appearanceContent: {[key: string]: any} = {
    info: {
        heading: 'Your engagement segments are being calculated',
        children:
            'It can take up to 48 hours to set up your engagement segments for the first time, but it’s usually less.',
    },
    error: {
        heading: 'Your settings can’t be saved',
        children: 'Correct the issues below and try again.',
    },
    caution: {
        heading: 'Before you can send to a list of this size, you’ll need approval',
        children:
            'You’ll be prompted to start the approval process when a campaign has been created and this list, or a similar number of subscribers, are added as recipients.',
    },
    success: {
        heading: 'Welcome to the Premier plan',
        children:
            'Thanks for upgrading! You have access to everything you’ve already been enjoying plus the features that are exclusive to Premier.',
    },
};

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'info',
        type: 'default',
        hasIcon: true,
        isDismissible: false,
    },
}

const AdvancedExample = ({controlState}) => {

    const bannerContent = appearanceContent[controlState.appearance];

    return (
        <div>
            <Banner
                type={controlState.type}
                hasIcon={controlState.hasIcon}
                id="ok"
                onClose={controlState.isDismissible ? () => {
                    console.log('close me!');
                } : undefined}
                heading={bannerContent.heading}
                appearance={controlState.appearance}>
                    {bannerContent.children}
            </Banner>
        </div>
    );
}


export const examples = [
    {
        name: 'Banner',
        component: AdvancedExample,
        category: 'Interactive',
        controlSetup,
        description: <p>Hey hows it going</p>,
        codeSample: ({controlState}) => `<Banner type="${controlState.type}" appearance="${controlState.appearance}" />`,
    },
    {
        name: 'Default',
        component: () => <Banner>Good morning.</Banner>,
    },
    {
        name: 'Info',
        component: infoBanner,
    },
    {
        name: 'Success',
        component: successBanner,
    },
    {
        name: 'Error',
        component: errorBanner,
    },
    {
        name: 'Caution',
        component: cautionBanner,
    },
    {
        name: 'No Icon',
        component: noIcon,
    },
    {
        name: 'Simple type',
        component: simpleType,
    },
];
