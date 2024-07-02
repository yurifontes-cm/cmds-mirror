import React, {useEffect} from 'react';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {Link} from 'react-router-dom';
import {ArrowDownIcon, CautionIcon, CloseIcon, SearchIcon} from '@cmds/icon';

import './SelectionPatterns.scss';
import {Checkbox} from '@cmds/checkbox';

const SelectionPatterns = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Selection Patterns`;
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Selection patterns"
                introduction="When the user needs to choose one or more options to submit to the server."
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>Depending on the scenario different selection patterns will fit the user’s needs better.</p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Select</h2>}
                        id="select"
                    />
                    <p>
                        Select is used to select one option from many options. This is used for static options with
                        values that don’t change. It can have any number of options but we recommend less than 100.
                    </p>
                </div>
                <div
                    style={{
                        alignItems: 'center',
                        background: 'var(--cmds-docs-ui-pattern-background)',
                        display: 'flex',
                        justifyContent: 'center',
                    }}>
                    <div style={{background: 'var(--cmds-docs-color-white)', width: '500px', padding: '24px', margin: '32px'}}>
                        <div style={{fontSize: '16px'}}>Language</div>
                        <div
                            style={{
                                border: '1px solid var(--cmds-docs-color-border-input)',
                                borderRadius: '3px',
                                height: '3rem',
                                marginTop: '0.5rem',
                                padding: '8px 12px',
                                width: '100%',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                            }}>
                            <span>English</span>
                            <ArrowDownIcon size="8" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Examples of <Link to="/components/select">select</Link>:
                    </p>
                    <ul>
                        <li>A user chooses a language for the hosted subscribe form.</li>
                        <li>A user chooses a custom field type.</li>
                        <li>A user chooses a segment’s rule type.</li>
                    </ul>
                </div>
            </div>

            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Typeahead</h2>}
                        id="typeahead"
                    />
                    <p>
                        Typeahead is used for two purposes: to select from a small range of options, and to add new
                        options to that range.
                    </p>
                    <p>
                        It is used when one or few options can be selected the same time. There is limited space in the
                        input so it should only be used if the maximum count of options you can select is small (e.g. 5
                        or less).
                    </p>
                    <p>
                        As it is harder to give immediate validation with a typehead, because the select box covers the
                        validation error area, the new inputted options should not have many rules nor have validation
                        that is difficult to understand.
                    </p>
                </div>
                <div
                    style={{
                        alignItems: 'center',
                        background: 'var(--cmds-docs-ui-pattern-background)',
                        display: 'flex',
                        justifyContent: 'center',
                    }}>
                    <div style={{background: 'var(--cmds-docs-color-white)', width: '500px', padding: '24px', margin: '32px'}}>
                        <div style={{fontSize: '16px'}}>Email/s</div>
                        <div
                            style={{
                                border: '1px solid var(--cmds-docs-color-border-input)',
                                borderRadius: '3px 3px 0 0',
                                height: '3rem',
                                marginTop: '0.5rem',
                                padding: '8px 12px',
                                width: '100%',
                                display: 'flex',
                                gap: '8px',
                            }}>
                            <span
                                style={{
                                    border: '1px solid var(--cmds-docs-color-border-input)',
                                    borderRadius: '3px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    width: 'fit-content',
                                    gap: '4px',
                                    padding: '2px',
                                }}>
                                testing@gmail.com <CloseIcon size="tiny" />
                            </span>
                            <span>samanth|</span>
                        </div>
                        <div
                            style={{
                                border: '1px solid var(--cmds-docs-color-border-input)',
                                borderRadius: '0 0 3px 3px',
                                height: '3rem',
                                marginTop: '-1px',
                                padding: '8px 12px',
                                width: '100%',
                                display: 'flex',
                                gap: '4px',
                            }}>
                            <span>samanthac@campaignmonitor.com</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Examples of <Link to="/components/typeahead">typeahead</Link>:
                    </p>
                    <ul>
                        <li>A user adds emails to send a test and can choose from recently sent to emails.</li>
                    </ul>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={
                            <h2 className="cmds-docs-heading-size-large">Search and checkbox selection</h2>
                        }
                        id="search-checkbox"
                    />
                    <p>
                        A combination of search and checkboxes are used to select from a large range of options. In some
                        cases this method can also be used to add new options to that range with the search acting as an
                        input to add options, which are then automatically selected as a checkbox.
                    </p>
                    <p>
                        Search can be hidden if there are not many options to select from, so the user experience
                        remains the same for the feature. This is usually when there are about ten or fewer options,
                        such as in the recipient selection dialog.
                    </p>
                    <p>
                        This method of selection is very flexible and allows other functionality to be added to the
                        experience.
                    </p>
                    <p>
                        Use <Link to="/components/inline-dialog">inline dialogs</Link> when each option is unlikely to
                        need a lot of space, and more than 10 can’t be selected (although this still does give you the
                        option of selecting more).
                    </p>
                    <p>
                        Use <a href={IS_PUBLIC ? '/foundation/#/components/dialog/examples?viewCategory=choicedialog' :
                        '/#/components/dialog/examples?viewCategory=choicedialog'}>choice
                        dialogs</a> when the option will need to take significant amount of space to be read and
                        understood, or if you want to select more than 10. This method is still good for
                        selecting one option whilst having a speedy search with easy to read results.
                    </p>
                </div>
                <div
                    style={{
                        alignItems: 'center',
                        background: 'var(--cmds-docs-ui-pattern-background)',
                        display: 'flex',
                        justifyContent: 'center',
                        minHeight: '550px',
                        pointerEvents: 'none',
                    }}>
                    <div
                        style={{
                            background: 'var(--cmds-docs-color-white)',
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
                                borderBottom: '1px solid var(--cmds-docs-color-border)',
                                display: 'flex',
                                justifyContent: 'space-between',
                                padding: '1.5rem 2rem',
                            }}>
                            <div>
                                <p className="cmds-font-graphik cmds-font-size--large" style={{fontWeight: '500'}}>
                                    Add recipients
                                </p>
                            </div>
                            <div style={{alignItems: 'center', display: 'flex'}}>
                                <CloseIcon size="base" />
                            </div>
                        </div>
                        <div style={{padding: '1rem 2rem'}}>
                            <div
                                style={{
                                    border: '1px solid var(--cmds-docs-color-border-input)',
                                    borderRadius: '3px',
                                    height: '3rem',
                                    marginTop: '0.5rem',
                                    padding: '8px 12px',
                                    width: '100%',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                }}>
                                <span>Search</span>
                                <SearchIcon size="16" />
                            </div>
                            <div
                                style={{
                                    height: '1px',
                                    width: '100%',
                                    background: 'var(--cmds-docs-color-border)',
                                    marginTop: '1rem',
                                }}></div>
                            <div
                                style={{
                                    marginTop: '1rem',
                                }}>
                                <Checkbox
                                    checked={true}
                                    name="checkbox-example"
                                    id="example"
                                    onChange={() => {}}
                                    label="Main list"
                                />
                                <Checkbox
                                    checked={false}
                                    name="checkbox-example"
                                    id="example"
                                    onChange={() => {}}
                                    label="Spring"
                                />
                                <Checkbox
                                    checked={true}
                                    name="checkbox-example"
                                    id="example"
                                    onChange={() => {}}
                                    label="Summer"
                                />
                                <Checkbox
                                    checked={false}
                                    name="checkbox-example"
                                    id="example"
                                    onChange={() => {}}
                                    label="What are you going to do?"
                                />
                                <Checkbox
                                    checked={false}
                                    name="checkbox-example"
                                    id="example"
                                    onChange={() => {}}
                                    label="Wow another list"
                                />
                            </div>
                        </div>
                        <div
                            style={{
                                alignItems: 'center',
                                borderTop: '1px solid var(--cmds-docs-color-border)',
                                display: 'flex',
                                flexDirection: 'row',
                                padding: '1.5rem 2rem',
                            }}>
                            <div
                                style={{
                                    backgroundColor: 'var(--cmds-docs-button-background-color)',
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
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>Examples of search and checkbox selection:</p>
                    <ul>
                        <li>A user wants to add tags to a campaign, and create a new tag if the tag doesn’t exist.</li>
                        <li>
                            A user wants to select recipients for their campaign by adding lists and/or segments. They
                            don’t have many lists so search isn’t required.
                        </li>
                        <li>
                            A user wants to select recipients for their campaign by adding lists and/or segments. They
                            have many lists and segments so search is required.
                        </li>
                        <li>
                            A user wants to select lists that the subscribe form will add the subscribers. They have
                            many lists and segments so search is required.
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export {SelectionPatterns};
