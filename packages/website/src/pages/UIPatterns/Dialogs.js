import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {CloseIcon} from '@cmds/icon';
import {Spacing} from '@cmds/spacing';

const Dialogs = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Dialogs`;
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Dialogs"
                introduction={
                    <p>
                        A dialog is a type of modal window that appears in front of the app to provide critical
                        information or ask for a decision.
                    </p>
                }
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        All dialogs appear after the user has taken an action. Dialogs disable all app functionality
                        when they appear, and remain on screen until confirmed, dismissed, or a required action has been
                        taken.
                    </p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Alert dialog</h2>}
                        id="alert-dialog"
                    />
                    <p>Alert dialogs interrupt users with urgent information, details or actions.</p>
                    <p>
                        In alert dialogs, the user must make a decision, so there is no close button and clicking on the
                        overlay should not close the dialog.
                    </p>
                </div>
            </div>
            <div
                style={{
                    alignItems: 'center',
                    background: 'rgb(189, 189, 203)',
                    display: 'flex',
                    justifyContent: 'center',
                    minHeight: '550px',
                }}>
                <div
                    style={{
                        background: '#fff',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        height: '420px',
                        padding: '1rem 1.5rem',
                        position: 'relative',
                        width: 'min(75%, 620px)',
                    }}>
                    <div>
                        <p className="cmds-font-graphik cmds-font-size--large" style={{fontWeight: '500'}}>
                            Dialog heading
                        </p>
                        <p style={{marginTop: '16px'}}>Dialog content</p>
                    </div>
                    <div style={{display: 'flex', justifyContent: 'space-between'}}>
                        <div style={{display: 'flex', flexDirection: 'row'}}>
                            <div style={{marginRight: '24px'}}>Primary action</div>
                            <div>Secondary action</div>
                        </div>
                        <div>Learn more</div>
                    </div>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>Examples of alert dialogs:</p>
                    <Spacing bottom="medium">
                        <ul>
                            <li>a user deletes a campaign</li>
                            <li>a user cancels a subscriber import</li>
                            <li>a user leaves the campaign creation checklist without saving</li>
                        </ul>
                    </Spacing>
                    {/* <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Simple dialog</h2>}
                        id="simple-dialog"
                    />
                    <p>Simple dialogs display items that are immediately actionable when selected. They do not have buttons.</p>
                    <p>Simple dialogs can be dismissed by clicking the overlay.</p> */}
                </div>
            </div>
            {/* <Spacing bottom="medium">
                <div
                    style={{
                        alignItems: 'center',
                        background: 'rgb(189, 189, 203)',
                        display: 'flex',
                        justifyContent: 'center',
                        minHeight: '550px',
                    }}>
                    <div
                        style={{
                            background: '#fff',
                            height: '420px',
                            padding: '1rem 1rem 1rem 1.5rem',
                            position: 'relative',
                            width: 'min(75%, 620px)',
                        }}>
                        <div style={{display: 'flex', justifyContent: 'space-between'}}>
                            <div>
                                <p className="cmds-font-graphik cmds-font-size--large" style={{fontWeight: '500'}}>
                                    Dialog heading
                                </p>
                            </div>
                            <div>
                                <CloseIcon size="base" />
                            </div>
                        </div>
                    </div>
                </div>
            </Spacing> */}
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Choice dialog</h2>}
                        id="confirmation-dialog"
                    />
                    <p>
                        Choice dialogs give users the ability to confirm a choice before committing to it, so they have
                        a chance to change their mind if necessary.
                    </p>
                    <p>
                        Choice dialogs typically contain a list of options (eg. radio buttons, checkboxes), but can
                        appear in a variety of layouts and components (e.g. text fields).
                    </p>
                    <p>
                        Choice dialogs can appear without the user having taken an action, but only if there is a
                        decision to be made before continuing to use the product.
                    </p>
                    <p>
                        The overlay should not close the dialog when the dialog contains a complex or multi-step task,
                        to avoid the user accidentally losing work.
                    </p>
                </div>
            </div>
            <div
                style={{
                    alignItems: 'center',
                    background: 'rgb(189, 189, 203)',
                    display: 'flex',
                    justifyContent: 'center',
                    minHeight: '550px',
                }}>
                <div
                    style={{
                        background: '#fff',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        height: '420px',
                        position: 'relative',
                        width: 'min(75%, 620px)',
                    }}>
                    <div
                        style={{
                            borderBottom: '1px solid #ddd',
                            display: 'flex',
                            justifyContent: 'space-between',
                            padding: '1rem 1rem 1rem 1.5rem',
                        }}>
                        <div>
                            <p className="cmds-font-graphik cmds-font-size--large" style={{fontWeight: '500'}}>
                                Dialog heading
                            </p>
                        </div>
                        <div style={{alignItems: 'center', display: 'flex'}}>
                            <CloseIcon size="base" />
                        </div>
                    </div>
                    <div
                        style={{
                            borderTop: '1px solid #ddd',
                            display: 'flex',
                            flexDirection: 'row',
                            padding: '1rem 1.5rem',
                        }}>
                        <div style={{marginRight: '24px'}}>Primary action</div>
                        <div>Secondary action</div>
                    </div>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>Examples of choice dialogs:</p>
                    <ul>
                        <li>a user renames a campaign</li>
                        <li>a user prepares to send a campaign</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export {Dialogs};
