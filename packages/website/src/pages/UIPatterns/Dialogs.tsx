import React, {useEffect, useState} from 'react';
import {Spacing} from '../../components/Spacing';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {CloseIcon} from '@cmds/icon';
import {Link} from 'react-router-dom';

const Dialogs = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Dialogs`;
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Dialogs"
                introduction="A dialog is a type of modal window that appears in front of the app to provide critical
                information or ask for a decision."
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
            <figure id="alert-dialog">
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
                                <p>
                                    Once the scheduled campaign has been cancelled it will be moved to Drafts. Please note
                                    that this process cannot be undone.
                                </p>
                            </div>
                        </div>
                        <div style={{display: 'flex', justifyContent: 'space-between'}}>
                            <div style={{alignItems: 'center', display: 'flex', flexDirection: 'row'}}>
                                <div
                                    style={{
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
                <figcaption>
                    Example of an Alert dialog’s appearance and possible copy.
                </figcaption>
            </figure>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Examples of{' '}
                        <Link to="/components/dialog?appearance=dialog&viewCategory=alertdialog&hasSecondaryButton=true">
                            alert dialogs
                        </Link>
                        :
                    </p>
                    <Spacing bottom="32">
                        <ul>
                            <li>a user deletes a campaign</li>
                            <li>a user cancels a subscriber import</li>
                            <li>a user leaves the campaign creation checklist without saving</li>
                        </ul>
                    </Spacing>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Content dialog</h2>}
                        id="content-dialog"
                    />
                    <p>
                        Content dialogs give users the create, edit, or view data without leaving the context of the
                        page. They allow the user to confirm the choice or inputted data before committing to it.
                    </p>
                    <p>
                        Content dialogs typically contain various form components such as a list of options (eg. radio
                        buttons, checkboxes) and inputs (e.g. text fields) but can appear in a variety of layouts and
                        components.
                    </p>
                    <p>
                        Content dialogs have a page body scroll rather than within the dialog to better handle pop-up
                        elements such as calendar or typeaheads.
                    </p>
                    <p>
                        Content dialogs can have a sticky footer with actions to make sure the action is always visible
                        to the user and there is a path forward.
                    </p>
                    <p>
                        Content dialogs can appear without the user having taken an action, but only if there is a
                        decision to be made before continuing to use the product.
                    </p>
                    <p>
                        The overlay should not close the dialog when the dialog contains a complex or multi-step task,
                        to avoid the user accidentally losing work.
                    </p>
                </div>
            </div>
            <figure id="content-dialog">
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
                            borderRadius: '8px 8px 0 0',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            position: 'relative',
                            width: 'min(75%, 620px)',
                            marginTop: '12px',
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
                                    Edit your details
                                </p>
                            </div>
                            <div style={{alignItems: 'center', display: 'flex'}}>
                                <CloseIcon size="base" />
                            </div>
                        </div>
                        <div style={{padding: '2rem'}}>
                            <div style={{fontSize: '16px'}}>Your name</div>
                            <div
                                style={{
                                    border: '1px solid #d2d7df',
                                    borderRadius: '3px',
                                    height: '3rem',
                                    marginTop: '0.5rem',
                                    width: '100%',
                                }}></div>
                            <div style={{fontSize: '16px', paddingTop: '16px'}}>Your address</div>
                            <div
                                style={{
                                    border: '1px solid #d2d7df',
                                    borderRadius: '3px',
                                    height: '3rem',
                                    marginTop: '0.5rem',
                                    width: '100%',
                                }}></div>
                            <p
                                style={{
                                    paddingTop: '16px',
                                }}>
                                Terms of service: Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo
                                unde quod porro odio repellat sed aut qui asperiores inventore quisquam corporis eveniet
                                quas ipsam aliquam laborum sint, quidem est. Lorem ipsum dolor sit amet consectetur,
                                adipisicing elit.
                            </p>
                        </div>
                        <div
                            style={{
                                alignItems: 'center',
                                borderTop: '1px solid #e9ebef',
                                display: 'flex',
                                flexDirection: 'row',
                                padding: '1.5rem 2rem',
                            }}>
                            <div
                                style={{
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
                <figcaption>
                    Example of a Content dialog’s appearance and possible copy.
                </figcaption>
            </figure>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Examples of{' '}
                        <Link to="/components/dialog?appearance=dialog&viewCategory=contentdialog">
                            content dialogs
                        </Link>
                        :
                    </p>
                    <ul>
                        <li>a user edits a person</li>
                        <li>a user selects one or many lists</li>
                        <li>a user prepares to send a campaign</li>
                    </ul>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Create dialog</h2>}
                        id="create-dialog"
                    />
                    <p>Create dialogs give users the ability to one click choose from a selection of options.</p>
                    <p>
                        Create dialogs typically are used to create a new thing. If it is 4 or less items it should have
                        a horizontal layout of options. If it is 5 or more options, or is on a small screen, it should
                        have a vertical option layout.
                    </p>
                    <p>
                        Create dialogs should only appear after clicking a button (e.g. create button or create content
                        button).
                    </p>
                    <p>The overlay can close the dialog, and a close button should be present.</p>
                </div>
            </div>
            <figure id="create-dialog">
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
                                What do you want to create?
                            </p>
                        </div>
                        <div style={{alignItems: 'center', display: 'flex'}}>
                            <CloseIcon size="base" />
                        </div>
                    </div>
                    <div
                        style={{
                            alignItems: 'stretch',
                            width: 'min-content',
                            display: 'flex',
                            gap: '2rem',
                            padding: '24px',
                        }}>
                        <div
                            style={{
                                flex: '1',
                                display: 'flex',
                                gap: '8px',
                                flexDirection: 'column',
                                alignItems: 'center',
                                padding: '24px',
                                boxShadow: '0 0 0 2px #e9ebef',
                                borderRadius: '3px',
                            }}>
                            <div style={{width: '192px', height: '192px', background: '#e9ebef'}}></div>
                            <div style={{textAlign: 'center'}}>
                                <p
                                    style={{
                                        fontSize: '1.125rem',
                                        fontWeight: '500',
                                        marginBottom: '0.5rem',
                                        width: '100%',
                                    }}>
                                    Campaign
                                </p>
                                <p style={{fontSize: '14px'}}>
                                    Design your email and choose to send immediately or schedule for later.
                                </p>
                            </div>
                        </div>
                        <div
                            style={{
                                flex: '1',
                                display: 'flex',
                                gap: '8px',
                                flexDirection: 'column',
                                alignItems: 'center',
                                padding: '24px',
                                boxShadow: '0 0 0 2px #e9ebef',
                                borderRadius: '3px',
                            }}>
                            <div style={{width: '192px', height: '192px', background: '#e9ebef'}}></div>
                            <div style={{textAlign: 'center'}}>
                                <p
                                    style={{
                                        fontSize: '1.125rem',
                                        fontWeight: '500',
                                        marginBottom: '0.5rem',
                                        width: '100%',
                                    }}>
                                    List of subscribers
                                </p>
                                <p style={{fontSize: '14px'}}>
                                    Grow your audience by uploading a file or adding new subscribers manually.
                                </p>
                            </div>
                        </div>
                        <div
                            style={{
                                flex: '1',
                                display: 'flex',
                                gap: '8px',
                                flexDirection: 'column',
                                alignItems: 'center',
                                padding: '24px',
                                boxShadow: '0 0 0 2px #e9ebef',
                                borderRadius: '3px',
                            }}>
                            <div style={{width: '192px', height: '192px', background: '#e9ebef'}}></div>
                            <div style={{textAlign: 'center'}}>
                                <p
                                    style={{
                                        fontSize: '1.125rem',
                                        fontWeight: '500',
                                        marginBottom: '0.5rem',
                                        width: '100%',
                                    }}>
                                    Automated journey
                                </p>
                                <p style={{fontSize: '14px'}}>
                                    Set up automated emails based on a trigger such as an event, date or subscriber
                                    activity.
                                </p>
                            </div>
                        </div>
                    </div>
                    </div>
                </div>
                <figcaption>
                    Example of an Create dialog’s appearance and possible copy.
                </figcaption>
            </figure>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Examples of{' '}
                        <Link to="/components/dialog?appearance=dialog&viewCategory=createdialog&hasSecondaryButton=true">
                            create dialogs
                        </Link>
                        :
                    </p>
                    <ul>
                        <li>a user wants to create an automation</li>
                        <li>a user wants to choose a content type</li>
                    </ul>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Choice dialog</h2>}
                        id="confirmation-dialog"
                    />
                    <p>Should use the ContentDialog instead as it handles large amounts of content better.</p>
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
            <figure id="choice-dialog">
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
                            <div
                                style={{
                                    border: '1px solid #d2d7df',
                                    borderRadius: '3px',
                                    height: '3rem',
                                    marginTop: '0.5rem',
                                    width: '100%',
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
                            <div
                                style={{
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
                <figcaption>
                    Example of an Choice dialog’s appearance and possible copy.
                </figcaption>
            </figure>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Examples of{' '}
                        <Link to="/components/dialog?appearance=dialog&viewCategory=choicedialog&hasSecondaryButton=true">
                            choice dialogs
                        </Link>
                        :
                    </p>
                    <ul>
                        <li>a user renames a campaign</li>
                    </ul>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Dialog (base)</h2>}
                        id="base-dialog"
                    />
                    <p>
                        The base dialog can be used to have a little more flexibility with the internals of the dialog.
                        However it is still quite restricted in regards to headers, location and behaviour of close, and
                        location and behaviour of footer actions.
                    </p>
                    <p>It can be used to create center aligned content dialogs, such as for upsell dialogs.</p>
                    <p>
                        It is recommended to use a particular type of dialog (CreateDialog, ContentDialog, AlertDialog)
                        where possible.
                    </p>
                </div>
            </div>
        </div>
    );
};

export {Dialogs};
