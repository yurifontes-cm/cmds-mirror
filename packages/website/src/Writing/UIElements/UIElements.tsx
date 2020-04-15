import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import {Button} from '@cmds/button';
import {Table, Th, Td} from '@cmds/table';
import {Feedback} from '~components/Feedback';
class UIElements extends PureComponent {
    constructor(props) {
        super(props);
    }

    componentDidMount() {
        document.title = 'UI Elements | CMDS Website';
    }

    render() {
        return (
            <div className="c-content">
                <div className="doc-description">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">UI Elements</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="UI-Elements" />
                        </div>
                    </div>
                    <p>Specific UI elements have specific guidelines.</p>

                    <hr />

                    <h2 className="doc-h2" id="buttons">Buttons</h2>
                    <p>
                        Button text should be descriptive, short, and relevant. Ensure the primary CTA describes the action that will be
                        performed.
                    </p>

                    <div className="cmds-grid cmds-grid--gutter-h">
                        <span className="cmds-g-visuallyhidden">Example of correct (“do”) usage.</span>
                        <div className="cmds-grid-12 cmds-grid__item">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide c-usage-guide--dialog u-remove-vertical-spacing cmds-spacing--inner-x-large">
                                <p>
                                    Copy the <strong>new business</strong> template to <strong>this client</strong>?
                                </p>
                                <Button>Copy template</Button>
                                <Button appearance="secondary"
                                    style={{marginLeft: '12px'}}>
                                    Cancel
                                </Button>
                            </div>
                            <div className="cmds-spacing--inner c-usage-guide-correct">
                                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h"
                                    role="presentation">
                                    <div className="cmds-grid__item">✔</div>
                                    <div className="cmds-grid__item">Do</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="cmds-grid cmds-grid--gutter-h">
                        <span className="cmds-g-visuallyhidden">Example of incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-12 cmds-grid__item">
                            <span className="cmds-g-visuallyhidden">Don’t:</span>
                            <div className="c-usage-guide c-usage-guide--dialog u-remove-vertical-spacing cmds-spacing--inner-x-large">
                                <p>
                                    Copy the <strong>new business</strong> template to <strong>this client</strong>?
                                </p>
                                <Button>OK</Button>
                                <Button appearance="secondary"
                                    style={{marginLeft: '12px'}}>
                                    Cancel
                                </Button>
                            </div>
                            <div className="cmds-spacing--inner c-usage-guide-incorrect">
                                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h"
                                    role="presentation">
                                    <div className="cmds-grid__item">✘</div>
                                    <div className="cmds-grid__item">Don’t</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <h3 className="doc-h3" id="button-labels">Button labels</h3>
                    <p>Always make clear exactly what action each button represents, unlike this classic screenshot.</p>

                    <img
                        alt="A dialog box asking if the user wants to cancel their reservation,
                        with the options &quot;Cancel&quot; and &quot;Yes&quot;"
                        src={require('./button-confusion.jpg')}
                    />

                    <p>
                        For standard button responses, we mostly follow{' '}
                        <a href="https://material.io/guidelines/style/writing.html?account=all">Google&rsquo;s Material Design</a>.
                    </p>

                    <Table>
                        <thead>
                            <tr>
                                <Th textAlign="left"
                                    verticalAlign="top">
                                    Button
                                </Th>
                                <Th textAlign="left"
                                    verticalAlign="top">
                                    Usage
                                </Th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    [Action]
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Make sure the terms and verbs used are consistent across the application.
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Back
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Allows multi-step processes.
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Cancel
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Cancels an action.
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Dismiss
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Causes a message or dialog to disappear without any consequences.
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Done
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Confirms the completion of a multi-step process.
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Learn more
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Takes a user to additional content.
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Cancel
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Cancels an action.
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Next
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Takes a user to the next step of a multi-step process.
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    No thanks
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Allows a user to decline.
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Not now
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Lets a user postpone an action or decision. Use only when the call to cation in the dialog is essential
                                    to the functionality of the product, for legal reasons, or another urgent reason. Do not use as an
                                    alternative to &ldquo;No thanks&rdquo;.
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    OK
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Allows the user to confirm an action that&rsquo;s relevant to the task at hand.
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Skip
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Gives the user a way to avoid an interruption and proceed with a task.
                                </Td>
                            </tr>
                        </tbody>
                    </Table>

                    <hr />

                    <h2 className="doc-h2" id="headings">Headings and subheadings</h2>
                    <p>Headings and subheadings have no periods. Subheadings should be no longer than one sentence in length.</p>

                    <div className="cmds-grid cmds-grid--gutter-h cmds-spacing--outer-large">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large u-flex-grow">
                                <div>
                                    <h3>Import subscribers</h3>
                                    <p>Import manually, or drag a CSV file into the box</p>
                                </div>
                            </div>
                            <div className="cmds-spacing--inner c-usage-guide-correct">
                                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h"
                                    role="presentation">
                                    <div className="cmds-grid__item">✔</div>
                                    <div className="cmds-grid__item">Do</div>
                                </div>
                            </div>
                        </div>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Don’t:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large u-flex-grow">
                                <div>
                                    <h3>
                                        Import subscribers<span className="c-highlight-error">.</span>
                                    </h3>
                                    <p>
                                        Import manually, or drag a CSV file into the box<span className="c-highlight-error">.</span>
                                    </p>
                                </div>
                            </div>
                            <div className="cmds-spacing--inner c-usage-guide-incorrect">
                                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h"
                                    role="presentation">
                                    <div className="cmds-grid__item">✘</div>
                                    <div className="cmds-grid__item">Don’t</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <hr />

                    <h2 className="doc-h2" id="links">Links</h2>
                    <p>If a sentence ends with a link, don&rsquo;t follow it with a period.</p>

                    <div className="cmds-grid cmds-grid--gutter-h cmds-spacing--outer-large">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large u-flex-grow">
                                <div>
                                    <p>
                                        Import manually, or drag a CSV file into the box. <a href="#/ui-elements">Learn more</a>
                                    </p>
                                </div>
                            </div>
                            <div className="cmds-spacing--inner c-usage-guide-correct">
                                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h"
                                    role="presentation">
                                    <div className="cmds-grid__item">✔</div>
                                    <div className="cmds-grid__item">Do</div>
                                </div>
                            </div>
                        </div>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Don’t:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large u-flex-grow">
                                <div>
                                    <p>
                                        Import manually, or drag a CSV file into the box. <a href="#/ui-elements">Learn more</a>
                                        <span className="c-highlight-error">.</span>
                                    </p>
                                </div>
                            </div>
                            <div className="cmds-spacing--inner c-usage-guide-incorrect">
                                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h"
                                    role="presentation">
                                    <div className="cmds-grid__item">✘</div>
                                    <div className="cmds-grid__item">Don’t</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="doc-changelog cmds-spacing--auto-large cmds-spacing--inside-vertical-base">
                    <h2 className="cmds-heading-headline--large"
                        id="changelog">
                        Changelog
                    </h2>
                    <div className="c-changelog">
                        <ReactMarkdown className="c-changelog__content"
                            source={changelog} />
                    </div>
                </div>
            </div>
        );
    }
}

export {UIElements};
