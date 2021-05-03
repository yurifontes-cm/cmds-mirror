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
                        borderRadius: '8px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        padding: '1.5rem 2rem',
                        position: 'relative',
                        width: 'min(75%, 620px)',
                    }}>
                    <div>
                        <p className="cmds-font-graphik cmds-font-size--large" style={{fontWeight: '500'}}>
                            Cancel ‘My campaign 202058’?
                        </p>
                        <div style={{marginBottom: '32px', marginTop: '32px'}}>
                            <p>Once the scheduled campaign has been cancelled it will be moved to Drafts. Please note that this process cannot be undone.</p>
                        </div>
                    </div>
                    <div style={{display: 'flex', justifyContent: 'space-between'}}>
                        <div style={{alignItems: 'center', display: 'flex', flexDirection: 'row'}}>
                            <div style={{
                                backgroundColor: 'rgb(232, 232, 232)',
                                borderRadius: '3px',
                                lineHeight: '1.5',
                                marginRight: '24px',
                                padding: '0.5rem 1rem',
                            }}>
                                Yes, cancel
                            </div>
                            <div>No, remain scheduled</div>
                        </div>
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
                        borderRadius: '8px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        position: 'relative',
                        width: 'min(75%, 620px)',
                    }}>
                    <div
                        style={{
                            borderBottom: '1px solid #e9ebef',
                            display: 'flex',
                            justifyContent: 'space-between',
                            padding: '1.5rem 2rem',
                        }}>
                        <div>
                            <p className="cmds-font-graphik cmds-font-size--large" style={{fontWeight: '500'}}>
                                Edit campaign name
                            </p>
                        </div>
                        <div style={{alignItems: 'center', display: 'flex'}}>
                            <CloseIcon size="base" />
                        </div>
                    </div>
                    <div style={{padding: '2rem'}}>
                        <div style={{fontSize: '16px'}}>Name your campaign</div>
                        <div style={{
                            border: '1px solid #d2d7df',
                            borderRadius: '3px',
                            height: '3rem',
                            marginTop: '0.5rem',
                            width: '100%'
                        }}></div>
                    </div>
                    <div
                        style={{
                            alignItems: 'center',
                            borderTop: '1px solid #e9ebef',
                            display: 'flex',
                            flexDirection: 'row',
                            padding: '1.5rem 2rem',
                        }}>
                        <div style={{
                            backgroundColor: 'rgb(232, 232, 232)',
                            borderRadius: '3px',
                            lineHeight: '1.5',
                            marginRight: '24px',
                            padding: '0.5rem 1rem',
                        }}>
                            Save
                        </div>
                        <div>Cancel</div>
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
