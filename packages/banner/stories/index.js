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

    toggleActive = () => {
        this.setState((state, props) => ({isActive: !state.isActive}));
    };

    render() {
        const {children: render} = this.props;

        return render({
            isActive: this.state.isActive,
            toggleActive: this.toggleActive,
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
            {({isActive, toggleActive}) => (
                <React.Fragment>
                    {isActive && (
                        <Banner appearance="info"
                            toggleActive={toggleActive}
                        >
                            <div className="cmds-grid cmds-grid--fluid">
                                <div className="cmds-banner__icon">
                                    <InfoIcon isActive={true} size="28" />
                                </div>
                                <div className="cmds-banner__content">
                                    <h2 className="cmds-banner__heading">Your card has been saved</h2>
                                    <div className="cmds-banner__text">
                                        <p>Make sure you purchase a ticket for the lottery.</p>
                                    </div>
                                </div>
                            </div>
                        </Banner>
                    )}

                    <br /><br /><br />

                    <Banner appearance="info">
                        <div className="cmds-grid cmds-grid--fluid">
                            <div className="cmds-banner__icon">
                                <InfoIcon isActive={true} size="28" />
                            </div>
                            <div className="cmds-banner__content">
                                <h2 className="cmds-banner__heading">Your card has been saved</h2>
                            </div>
                        </div>
                    </Banner>

                    <br /><br /><br />

                    <Banner appearance="info">
                        <div className="cmds-grid cmds-grid--fluid">
                            <div className="cmds-banner__icon">
                                <InfoIcon isActive={true} size="28" />
                            </div>
                            <div className="cmds-banner__content">
                                <div className="cmds-banner__text">
                                    <p>We have made a small authorization on your new card, but no funds were taken</p>
                                </div>
                            </div>
                        </div>
                    </Banner>
                </React.Fragment>
            )}
        </BannerContainer>
    ))
    .add('success', () => (
        <BannerContainer>
            {({isActive, toggleActive}) => (
                <React.Fragment>
                    {isActive && (
                        <Banner appearance="success"
                            toggleActive={toggleActive}
                        >
                            <div className="cmds-grid cmds-grid--fluid">
                                <div className="cmds-banner__icon">
                                    <TickIcon isActive={true} size="28" />
                                </div>
                                <div className="cmds-banner__content">
                                    <h2 className="cmds-banner__heading">Your card has been saved</h2>
                                    <div className="cmds-banner__text">
                                        <p>We have made a small authorization on your new card, but no funds were taken</p>
                                    </div>
                                </div>
                            </div>
                        </Banner>
                    )}

                    <br /><br /><br />

                    <Banner appearance="success">
                        <div className="cmds-grid cmds-grid--fluid">
                            <div className="cmds-banner__icon">
                                <TickIcon isActive={true} size="28" />
                            </div>
                            <div className="cmds-banner__content">
                                <h2 className="cmds-banner__heading">Your card has been saved</h2>
                            </div>
                        </div>
                    </Banner>

                    <br /><br /><br />

                    <Banner appearance="success">
                        <div className="cmds-grid cmds-grid--fluid">
                            <div className="cmds-banner__icon">
                                <TickIcon isActive={true} size="28" />
                            </div>
                            <div className="cmds-banner__content">
                                <div className="cmds-banner__text">
                                    <p>We have made a small authorization on your new card, but no funds were taken</p>
                                </div>
                            </div>
                        </div>
                    </Banner>
                </React.Fragment>
            )}
        </BannerContainer>
    ))
    .add('error', () => (
        <BannerContainer>
            {({isActive, toggleActive}) => (
                <React.Fragment>
                    {isActive && (
                        <Banner appearance="error"
                            toggleActive={toggleActive}
                        >
                            <div className="cmds-grid cmds-grid--fluid">
                                <div className="cmds-banner__icon">
                                    <CloseCircleIcon isActive={true} size="28" />
                                </div>
                                <div className="cmds-banner__content">
                                    <h2 className="cmds-banner__heading">Error</h2>
                                    <div className="cmds-banner__text">
                                        <p>Oh no, something has gone wrong.</p>
                                    </div>
                                </div>
                            </div>
                        </Banner>
                    )}

                    <br /><br /><br />

                    <Banner appearance="error">
                        <div className="cmds-grid cmds-grid--fluid">
                            <div className="cmds-banner__icon">
                                <CloseCircleIcon isActive={true} size="28" />
                            </div>
                            <div className="cmds-banner__content">
                                <h2 className="cmds-banner__heading">Error.</h2>
                            </div>
                        </div>
                    </Banner>

                    <br /><br /><br />

                    <Banner appearance="error">
                        <div className="cmds-grid cmds-grid--fluid">
                            <div className="cmds-banner__icon">
                                <CloseCircleIcon isActive={true} size="28" />
                            </div>
                            <div className="cmds-banner__content">
                                <div className="cmds-banner__text">
                                    <p>Oh no, something has gone wrong.</p>
                                </div>
                            </div>
                        </div>
                    </Banner>
                </React.Fragment>
            )}
        </BannerContainer>
    ))
    .add('caution', () => (
        <BannerContainer>
            {({isActive, toggleActive}) => (
                <React.Fragment>
                    {isActive && (
                        <Banner appearance="caution"
                            toggleActive={toggleActive}
                        >
                            <div className="cmds-grid cmds-grid--fluid">
                                <div className="cmds-banner__icon">
                                    <CautionIcon isActive={true} size="28" />
                                </div>
                                <div className="cmds-banner__content">
                                    <h2 className="cmds-banner__heading">Error</h2>
                                    <div className="cmds-banner__text">
                                        <p>Oh no, something has gone wrong.</p>
                                    </div>
                                </div>
                            </div>
                        </Banner>
                    )}

                    <br /><br /><br />

                    <Banner appearance="caution">
                        <div className="cmds-grid cmds-grid--fluid">
                            <div className="cmds-banner__icon">
                                <CautionIcon isActive={true} size="28" />
                            </div>
                            <div className="cmds-banner__content">
                                <h2 className="cmds-banner__heading">Error.</h2>
                            </div>
                        </div>
                    </Banner>

                    <br /><br /><br />

                    <Banner appearance="caution">
                        <div className="cmds-grid cmds-grid--fluid">
                            <div className="cmds-banner__icon">
                                <CautionIcon isActive={true} size="28" />
                            </div>
                            <div className="cmds-banner__content">
                                <div className="cmds-banner__text">
                                    <p>Oh no, something has gone wrong.</p>
                                </div>
                            </div>
                        </div>
                    </Banner>
                </React.Fragment>
            )}
        </BannerContainer>
    ));
