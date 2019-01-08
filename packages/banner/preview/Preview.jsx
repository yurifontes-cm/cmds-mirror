import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import { Banner } from '../src/index.js';
import { CautionIcon, CloseCircleIcon, InfoIcon, TickIcon } from '@cmds/icon';
import '@cm-utils/polyfills';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

class BannerContainer extends React.PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: true
        };
    }

    onClose = () => {
        this.setState((state, props) => ({ isActive: !state.isActive }));
    };

    render() {
        const { children: render } = this.props;

        return render({
            isActive: this.state.isActive,
            onClose: this.onClose
        });
    }
}

const infoBanner = () => (
    <BannerContainer>
        {({ isActive, onClose }) => (
            <React.Fragment>
                {isActive && (
                    <Banner appearance="info"
heading="Your card has been saved"
onClose={onClose}>
                        <p>Make sure you purchase a ticket for the lottery.</p>
                    </Banner>
                )}

                <br />
                <br />
                <br />

                <Banner appearance="info"
heading="Your card has been saved" />

                <br />
                <br />
                <br />

                <Banner appearance="info">
                    <p>We have made a small authorization on your new card, but no funds were taken</p>
                </Banner>
            </React.Fragment>
        )}
    </BannerContainer>
);

const successBanner = () => (
    <BannerContainer>
        {({ isActive, onClose }) => (
            <div>
                {isActive && (
                    <Banner appearance="success"
heading="Your card has been saved"
onClose={() => {}}>
                        <p>We have made a small authorization on your new card, but no funds were taken</p>
                    </Banner>
                )}

                <br />
                <br />
                <br />

                <Banner appearance="success"
heading="Your card has been saved" />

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
        {({ isActive, onClose }) => (
            <React.Fragment>
                {isActive && (
                    <Banner appearance="error"
heading="Error"
onClose={onClose}>
                        <p>Oh no, something has gone wrong.</p>
                    </Banner>
                )}

                <br />
                <br />
                <br />

                <Banner appearance="error"
heading="Error" />

                <br />
                <br />
                <br />

                <Banner appearance="error">
                    <p>Oh no, something has gone wrong.</p>
                </Banner>
            </React.Fragment>
        )}
    </BannerContainer>
);

const cautionBanner = () => (
    <BannerContainer>
        {({ isActive, onClose }) => (
            <React.Fragment>
                {isActive && (
                    <Banner appearance="caution"
heading="Error"
onClose={onClose}>
                        <p>Oh no, something has gone wrong.</p>
                    </Banner>
                )}

                <br />
                <br />
                <br />

                <Banner appearance="caution"
heading="Error" />

                <br />
                <br />
                <br />

                <Banner appearance="caution">
                    <p>Oh no, something has gone wrong.</p>
                </Banner>
            </React.Fragment>
        )}
    </BannerContainer>
);

const examples = [
    {
        name: 'Default',
        component: () => <Banner>Good morning.</Banner>
    },
    {
        name: 'Info',
        component: infoBanner
    },
    {
        name: 'Success',
        component: successBanner
    },
    {
        name: 'Error',
        component: errorBanner
    },
    {
        name: 'Caution',
        component: cautionBanner
    }
];

export { Preview };
