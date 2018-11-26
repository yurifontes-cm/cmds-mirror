import React from 'react';

import {storiesOf} from '@storybook/react';

import {Banner} from '../src/index.js';
import {CautionIcon, CloseCircleIcon, InfoIcon, TickIcon} from '@cmds/icon';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

class BannerContainer extends React.PureComponent {
    constructor() {
        super();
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

storiesOf('Banner', module)
    .add('default (unstyled)', () => (
        <Banner>
            Good morning.
        </Banner>
    ))
    .add('info', () => (
        <BannerContainer>
            {({isActive, onClose}) => (
                <React.Fragment>
                    {isActive && (
                        <Banner appearance="info"
                            heading="Your card has been saved"
                            onClose={onClose}
                        >
                            <p>Make sure you purchase a ticket for the lottery.</p>
                        </Banner>
                    )}

                    <br /><br /><br />

                    <Banner appearance="info"
                        heading="Your card has been saved"
                    />

                    <br /><br /><br />

                    <Banner appearance="info">
                        <p>We have made a small authorization on your new card, but no funds were taken</p>
                    </Banner>
                </React.Fragment>
            )}
        </BannerContainer>
    ))
    .add('success', () => (
        <BannerContainer>
            {({isActive, onClose}) => (
                <React.Fragment>
                    {isActive && (
                        <Banner appearance="success"
                            heading="Your card has been saved"
                            onClose={onClose}
                        >
                            <p>We have made a small authorization on your new card, but no funds were taken</p>
                        </Banner>
                    )}

                    <br /><br /><br />

                    <Banner appearance="success"
                        heading="Your card has been saved"
                    />

                    <br /><br /><br />

                    <Banner appearance="success">
                        <p>We have made a small authorization on your new card, but no funds were taken</p>
                    </Banner>
                </React.Fragment>
            )}
        </BannerContainer>
    ))
    .add('error', () => (
        <BannerContainer>
            {({isActive, onClose}) => (
                <React.Fragment>
                    {isActive && (
                        <Banner appearance="error"
                            heading="Error"
                            onClose={onClose}
                        >
                            <p>Oh no, something has gone wrong.</p>
                        </Banner>
                    )}

                    <br /><br /><br />

                    <Banner appearance="error"
                        heading="Error"
                    />

                    <br /><br /><br />

                    <Banner appearance="error">
                        <p>Oh no, something has gone wrong.</p>
                    </Banner>
                </React.Fragment>
            )}
        </BannerContainer>
    ))
    .add('caution', () => (
        <BannerContainer>
            {({isActive, onClose}) => (
                <React.Fragment>
                    {isActive && (
                        <Banner appearance="caution"
                            heading="Error"
                            onClose={onClose}
                        >
                            <p>Oh no, something has gone wrong.</p>
                        </Banner>
                    )}

                    <br /><br /><br />

                    <Banner appearance="caution"
                        heading="Error"
                    />

                    <br /><br /><br />

                    <Banner appearance="caution">
                        <p>Oh no, something has gone wrong.</p>
                    </Banner>
                </React.Fragment>
            )}
        </BannerContainer>
    ));
