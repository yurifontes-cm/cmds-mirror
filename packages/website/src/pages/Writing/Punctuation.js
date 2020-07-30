import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../components/PageHeading';
import {Alert} from '../../components/Alert';
import {Table, Tr, Th, Td} from '../../components/Table';

const Punctuation = () => {
    useEffect(() => {
        document.title = `CMDS Website | Punctuation`;
    }, []);

    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
            <PageHeading
                title="Punctuation"
                introduction={
                    <span>
                        UX copy should be kept concise, reducing the punctuation required. For the most part,
                        punctuation usage follows the same standard as{' '}
                        <a href="https://material.io/guidelines/style/writing.html">Google&rsquo;s Material Design</a>,
                        with some notable exceptions surrounding period and comma use with quotation marks and
                        parentheses.
                    </span>
                }
            />
            <Alert>
                These guidelines are for full sentences only. Data in tables and code examples will have their own
                requirements depending on the situation.
            </Alert>
            <Table>
                <thead>
                    <Tr>
                        <Th>Punctuation</Th>
                        <Th>Notes</Th>
                        <Th>Example</Th>
                    </Tr>
                </thead>
                <tbody>
                    <Tr>
                        <Td>
                            <strong>Ampersands</strong>
                            <br />
                            <code>
                                &amp;
                                <br />
                                &amp;amp;
                                <br />
                                \u0026
                            </code>
                        </Td>
                        <Td>
                            Don&rsquo;t use ampersands, unless they are part of a brand name. Instead, use
                            &ldquo;and&rdquo;.
                        </Td>
                        <Td>&nbsp;</Td>
                    </Tr>
                    <Tr>
                        <Td>
                            <strong>Colons</strong>
                            <br />
                            <code>
                                &#58;
                                <br />
                                &amp;#58;
                                <br />
                                \u003A
                            </code>
                        </Td>
                        <Td>
                            <p>Don&rsquo;t use colons on labels.</p>
                            <p>Precedes a list.</p>
                        </Td>
                        <Td>
                            Make sure to:
                            <ul>
                                <li>Do this</li>
                                <li>Do that</li>
                            </ul>
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            <strong>Commas</strong>
                            <br />
                            <code>
                                ,<br />
                                &nbsp;
                                <br />
                                &nbsp;
                            </code>
                        </Td>
                        <Td>
                            <p>
                                Place outside quotation marks and parentheses. Only place inside quotation marks if you
                                are splitting a quote.
                            </p>
                            <p>Use the serial, or &ldquo;Oxford&rdquo; comma for lists of three or more things.</p>
                        </Td>
                        <Td>
                            <ul className="nolist">
                                <li>
                                    Select an option below &ldquo;Setup&rdquo;, then click <strong>Next</strong>.
                                </li>
                                <li>
                                    &ldquo;Sometimes,&rdquo; she said, &ldquo;I like to end the sentence on a
                                    quote.&rdquo;
                                </li>
                                <li>Campaigns, journeys, and transactional email.</li>
                            </ul>
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            <strong>Em dashes</strong>
                            <br />
                            <code>
                                &mdash;
                                <br />
                                &amp;mdash;
                                <br />
                                \u2014
                            </code>
                        </Td>
                        <Td>
                            Avoid using em dashes in UX copy. If you feel the need to use one, it&rsquo;s a good
                            indicator your sentence is too long.
                        </Td>
                        <Td>&nbsp;</Td>
                    </Tr>
                    <Tr>
                        <Td>
                            <strong>En dashes</strong>
                            <br />
                            <code>
                                &ndash;
                                <br />
                                &amp;ndash;
                                <br />
                                \u2013
                            </code>
                        </Td>
                        <Td>
                            Use to indicate a range, with no space on either side. Spaces are added if your range ends
                            in months, for clarity.
                        </Td>
                        <Td>
                            <ul className="nolist">
                                <li>1980&ndash;2018</li>
                                <li>2 Sep &ndash; 8 Oct</li>
                                <li>3pm&ndash;4pm</li>
                            </ul>
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            <strong>Ellipses</strong>
                            <br />
                            <code>
                                &hellip;
                                <br />
                                &amp;hellip;
                                <br />
                                \u2026
                            </code>
                        </Td>
                        <Td>
                            <p>
                                Use to truncate text that won&rsquo;t fit in the desired space, or to indicate the user
                                should wait while something completes.
                            </p>
                            <p>Do not use on menu items or buttons.</p>
                        </Td>
                        <Td>Sending&hellip;</Td>
                    </Tr>
                    <Tr>
                        <Td>
                            <strong>Exclamation points (exclamation marks)</strong>
                            <br />
                            <code>!</code>
                        </Td>
                        <Td>Only use when welcoming or celebrating an action. Otherwise, avoid.</Td>
                        <Td>Welcome!</Td>
                    </Tr>
                    <Tr>
                        <Td>
                            <strong>Hyphens</strong>
                            <br />
                            <code>-</code>
                        </Td>
                        <Td>Use sparingly, to indicate a negative number or create compound words.</Td>
                        <Td>
                            -8
                            <br />
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            <strong>Parentheses</strong>
                            <br />
                            <code>()</code>
                        </Td>
                        <Td>Only use parentheses to define initialisms, acronyms or jargon.</Td>
                        <Td>
                            ESP (email service provider)
                            <br />
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            <strong>Periods (full stops)</strong>
                            <br />
                            <code>.</code>
                        </Td>
                        <Td>
                            <p>
                                Place outside quotation marks and parentheses. Only place inside quotation marks if
                                it&rsquo;s part of the actual quote. If the sentence ends with a quote that contains a
                                period, don&rsquo;t put another period outside the quotation marks.
                            </p>
                            <p>
                                As a general rule, if you have two or more sentences, use periods. Don&rsquo;t use
                                periods for headings, sentence fragments, or single sentences.
                            </p>
                        </Td>
                        <Td>
                            <ul className="no-list">
                                <li>
                                    Select an option below &ldquo;Setup&rdquo;, then click <strong>Next</strong>.
                                </li>
                                <li>
                                    &ldquo;Sometimes,&rdquo; she said, &ldquo;I like to end the sentence on a
                                    quote.&rdquo;
                                </li>
                            </ul>
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            <strong>Quotation marks</strong>
                            <br />
                            &ldquo;
                            <br />
                            <code>
                                &amp;ldquo;
                                <br />
                                \u201C
                            </code>
                            <br />
                            &rdquo;
                            <br />
                            <code>
                                &amp;rdquo;
                                <br />
                                \u201D
                            </code>
                            <br />
                            &lsquo;
                            <br />
                            <code>
                                &amp;lsquo;
                                <br />
                                \u2018
                            </code>
                            <br />
                            &rsquo;
                            <br />
                            <code>
                                &amp;rsquo;
                                <br />
                                \u2019
                            </code>
                        </Td>
                        <Td>
                            <p>
                                Use &ldquo;curly&rdquo; quotation marks in UX copy, except for code examples, which use
                                straight quotes.
                            </p>
                            <p>Use the right single quotation mark for apostrophes.</p>
                            <p>
                                Depending on font and font-size, there may be no visible difference between the right
                                and left angled quotes. They should still be used in case a font is changed in the
                                future.
                            </p>
                        </Td>
                        <Td>&nbsp;</Td>
                    </Tr>
                    <Tr>
                        <Td>
                            <strong>Semicolons</strong>
                            <br />
                            <code>;</code>
                        </Td>
                        <Td>Only use semicolons in code examples, not in regular UX copy.</Td>
                        <Td>&nbsp;</Td>
                    </Tr>
                </tbody>
            </Table>
        </div>
    );
};

export {Punctuation};
