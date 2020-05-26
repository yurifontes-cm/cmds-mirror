import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import {Table, Th, Td} from '@cmds/table';
import {Banner} from '@cmds/banner';
import {Spacing} from '@cmds/spacing';
import {Feedback} from '~components/Feedback';
class Punctuation extends PureComponent {
    constructor(props) {
        super(props);
    }

    componentDidMount() {
        document.title = 'Punctuation | CMDS Website';
    }

    render() {
        return (
            <div className="c-content">
                <div className="doc-description">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">Punctuation</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="Punctuation" />
                        </div>
                    </div>
                    <p>
                        UX copy should be kept concise, reducing the punctuation required. For the most part, punctuation usage follows the
                        same standard as <a href="https://material.io/guidelines/style/writing.html">Google&rsquo;s Material Design</a>,
                        with some notable exceptions surrounding period and comma use with quotation marks and parentheses. If you&rsquo;re
                        unsure how to use punctuation in a certain circumstance, ask in{' '}
                        <span style={{whiteSpace: 'nowrap'}}>
                            <a href="https://slack.com/app_redirect?channel=C0EUL8SQ1">
                                <img
                                    alt="Slack logo"
                                    className="inline"
                                    src={require('./slack.png')}
                                    style={{height: 13 + 'px', padding: '0 3px 0 4px'}}
                                />technical-writing
                            </a>
                        </span>.
                    </p>
                    <Spacing below="medium">
                        <Banner appearance="info"
                            className="cmds-spacing--outer-3x-large cmds-spacing--auto-large cmds-spacing--inner-large">
                            These guidelines are for full sentences only. Data in tables and code examples will have their own requirements
                            depending on the situation.
                        </Banner>
                    </Spacing>
                    <Table>
                        <thead>
                            <tr>
                                <Th textAlign="left"
                                    verticalAlign="top">
                                    Punctuation
                                </Th>
                                <Th textAlign="left"
                                    verticalAlign="top">
                                    Notes
                                </Th>
                                <Th textAlign="left"
                                    verticalAlign="top">
                                    Example
                                </Th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    <strong>Ampersands</strong>
                                    <br />
                                    <code>
                                        &amp;<br />&amp;amp;<br />\u0026
                                    </code>
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Don&rsquo;t use ampersands, unless they are part of a brand name. Instead, use &ldquo;and&rdquo;.
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    &nbsp;
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    <strong>Colons</strong>
                                    <br />
                                    <code>
                                        &#58;<br />&amp;#58;<br />\u003A
                                    </code>
                                </Td>
                                <Td className="u-remove-vertical-spacing"
                                    textAlign="left"
                                    verticalAlign="top">
                                    <p>Don&rsquo;t use colons on labels.</p>
                                    <p>Precedes a list.</p>
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Make sure to:<ul>
                                        <li>Do this</li>
                                        <li>Do that</li>
                                    </ul>
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    <strong>Commas</strong>
                                    <br />
                                    <code>
                                        ,<br />&nbsp;<br />&nbsp;
                                    </code>
                                </Td>
                                <Td className="u-remove-vertical-spacing"
                                    textAlign="left"
                                    verticalAlign="top">
                                    <p>
                                        Place outside quotation marks and parentheses. Only place inside quotation marks if you are
                                        splitting a quote.
                                    </p>
                                    <p>Use the serial, or &ldquo;Oxford&rdquo; comma for lists of three or more things.</p>
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    <ul className="nolist">
                                        <li>
                                            Select an option below &ldquo;Setup&rdquo;, then click <strong>Next</strong>.
                                        </li>
                                        <li>&ldquo;Sometimes,&rdquo; she said, &ldquo;I like to end the sentence on a quote.&rdquo;</li>
                                        <li>Campaigns, journeys, and transactional email.</li>
                                    </ul>
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    <strong>Em dashes</strong>
                                    <br />
                                    <code>
                                        &mdash;<br />&amp;mdash;<br />\u2014
                                    </code>
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Avoid using em dashes in UX copy. If you feel the need to use one, it&rsquo;s a good indicator your
                                    sentence is too long.
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    &nbsp;
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    <strong>En dashes</strong>
                                    <br />
                                    <code>
                                        &ndash;<br />&amp;ndash;<br />\u2013
                                    </code>
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Use to indicate a range, with no space on either side. Spaces are added if your range ends in months,
                                    for clarity.
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    <ul className="nolist">
                                        <li>1980&ndash;2018</li>
                                        <li>2 Sep &ndash; 8 Oct</li>
                                        <li>3pm&ndash;4pm</li>
                                    </ul>
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    <strong>Ellipses</strong>
                                    <br />
                                    <code>
                                        &hellip;<br />&amp;hellip;<br />\u2026
                                    </code>
                                </Td>
                                <Td className="u-remove-vertical-spacing"
                                    textAlign="left"
                                    verticalAlign="top">
                                    <p>
                                        Use to truncate text that won&rsquo;t fit in the desired space, or to indicate the user should wait
                                        while something completes.
                                    </p>
                                    <p>Do not use on menu items or buttons.</p>
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Sending&hellip;
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    <strong>Exclamation points (exclamation marks)</strong>
                                    <br />
                                    <code>!</code>
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Only use when welcoming or celebrating an action. Otherwise, avoid.
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Welcome!
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    <strong>Hyphens</strong>
                                    <br />
                                    <code>-</code>
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Use sparingly, to indicate a negative number or create compound words.
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    -8<br />
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    <strong>Parentheses</strong>
                                    <br />
                                    <code>()</code>
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Only use parentheses to define initialisms, acronyms or jargon.
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    ESP (email service provider)<br />
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    <strong>Periods (full stops)</strong>
                                    <br />
                                    <code>.</code>
                                </Td>
                                <Td className="u-remove-vertical-spacing"
                                    textAlign="left"
                                    verticalAlign="top">
                                    <p>
                                        Place outside quotation marks and parentheses. Only place inside quotation marks if it&rsquo;s part
                                        of the actual quote. If the sentence ends with a quote that contains a period, don&rsquo;t put
                                        another period outside the quotation marks.
                                    </p>
                                    <p>
                                        As a general rule, if you have two or more sentences, use periods. Don&rsquo;t use periods for
                                        headings, sentence fragments, or single sentences.
                                    </p>
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    <ul className="no-list">
                                        <li>
                                            Select an option below &ldquo;Setup&rdquo;, then click <strong>Next</strong>.
                                        </li>
                                        <li>&ldquo;Sometimes,&rdquo; she said, &ldquo;I like to end the sentence on a quote.&rdquo;</li>
                                    </ul>
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    <strong>Quotation marks</strong>
                                    <br />&ldquo;<br />
                                    <code>
                                        &amp;ldquo;<br />\u201C
                                    </code>
                                    <br />&rdquo;<br />
                                    <code>
                                        &amp;rdquo;<br />\u201D
                                    </code>
                                    <br />&lsquo;<br />
                                    <code>
                                        &amp;lsquo;<br />\u2018
                                    </code>
                                    <br />&rsquo;<br />
                                    <code>
                                        &amp;rsquo;<br />\u2019
                                    </code>
                                </Td>
                                <Td className="u-remove-vertical-spacing"
                                    textAlign="left"
                                    verticalAlign="top">
                                    <p>
                                        Use &ldquo;curly&rdquo; quotation marks in UX copy, except for code examples, which use straight
                                        quotes.
                                    </p>
                                    <p>Use the right single quotation mark for apostrophes.</p>
                                    <p>
                                        Depending on font and font-size, there may be no visible difference between the right and left
                                        angled quotes. They should still be used in case a font is changed in the future.
                                    </p>
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    &nbsp;
                                </Td>
                            </tr>
                            <tr>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    <strong>Semicolons</strong>
                                    <br />
                                    <code>;</code>
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    Only use semicolons in code examples, not in regular UX copy.
                                </Td>
                                <Td textAlign="left"
                                    verticalAlign="top">
                                    &nbsp;
                                </Td>
                            </tr>
                        </tbody>
                    </Table>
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

export {Punctuation};
