import React, {useEffect, useState} from 'react';
import {DrinksMenu, DrinksMenuPanel} from '@cmds/drinks-menu';
import {CloseIcon} from '@cmds/icon';
import {Box} from '@cmds/box';
import {Spacing} from '@cmds/spacing';
import {Button, IconButton} from '@cmds/button';
import './DrinksMenuPreview.scss';
import {CogIcon} from '@cmds/icon';

const DrinksMenuPreview = () => (
    <div
        style={{
            position: 'relative',
            height: '30rem',
            marginTop: '1rem',
            overflow: 'hidden',
            padding: '2rem',
            border: '1px solid rgba(255, 255, 255, 0.2)',
        }}>
        <Spacing between="medium">
            <Box id="drinks-menu-box-1" spacing="medium">
                <Spacing between="base">
                    <h2 className="cmds-heading-sub-title">Send your first email</h2>
                    <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
                    <Button id="create" onClick={() => {}} appearance="flat-primary">
                        Create campaign
                    </Button>
                </Spacing>
            </Box>
            <Box id="drinks-menu-box-2" spacing="medium">
                <Spacing between="base">
                    <h2 className="cmds-heading-sub-title">Verify your email address sydney@campaignmonitor.com</h2>
                    <p>To complete the sign-up process, click the link in the email we sent you.</p>
                </Spacing>
            </Box>
        </Spacing>
        <div
            style={{
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                bottom: '0',
                left: '0',
                position: 'absolute',
                right: '0',
                top: '0',
                zIndex: '1',
            }}></div>
        <div className="cmds-drinks-menu-panel is-active cmds-drinks-menu-panel--horizontal-spacing-medium cmds-drinks-menu-panel--primary">
            <div
                className="cmds-drinks-menu-panel__inner js-drinks-menu-panel-primary"
                style={{
                    height: '30rem',
                    position: 'absolute',
                    transform: 'none',
                    zIndex: '2',
                }}>
                <div className="cmds-drinks-menu-panel__header">
                    <h2 className="cmds-typography-subtitle">Assistant</h2>
                    <div className="cmds-drinks-menu-panel__controls">
                        <IconButton
                            appearance="simple"
                            id="drinks-menu-example-1"
                            onClick={() => {
                                console.log('clicked DrinksMenu button');
                            }}
                            iconTitle="Settings"
                        >
                            <CogIcon size="20" />
                        </IconButton>
                        <IconButton
                            appearance="simple"
                            id="drinks-menu-example-2"
                            onClick={() => {
                                console.log('clicked DrinksMenu button');
                            }}
                            iconTitle="Close"
                        >
                            <CloseIcon size="20" />
                        </IconButton>
                    </div>
                </div>
                <div className="cmds-drinks-menu-panel__contents">
                    <div className="cmds-drinks-menu-panel__contents-inner">
                        <Spacing bottom="small">
                            <h3 className="cmds-typography-subtitle">1 issue</h3>
                        </Spacing>
                        <div className="c-suggestion-item c-suggestion-item--issue">
                            <div className="c-suggestion-item__inner">
                                <div className="c-suggestion-item__indicator"></div>
                                <div className="c-suggestion-item__content">
                                    <div className="c-suggestion-item__label cmds-typography-mini">Design</div>
                                    <h3 className="c-suggestion-item__title">The countdown timer has expired</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export {DrinksMenuPreview};
