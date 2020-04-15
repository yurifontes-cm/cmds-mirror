import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import {Banner} from '@cmds/banner';
import {Feedback} from '~components/Feedback';
class Lists extends PureComponent {
    constructor(props) {
        super(props);
    }

    componentDidMount() {
        document.title = 'Lists | CMDS Website';
    }

    render() {
        return (
            <div className="c-content">
                <div className="doc-description">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">Lists</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="Lists" />
                        </div>
                    </div>
                    <p>
                        We follow the{' '}
                        <a href="https://docs.microsoft.com/en-us/style-guide/scannable-content/lists">Microsoft guidelines</a> for lists.
                        Parts of this standard are reproduced below.
                    </p>

                    <ul>
                        <li>
                            <strong>Ordered lists</strong> &mdash; Only use ordered lists for instructions.
                        </li>
                        <li>
                            <strong>Number of items</strong> &mdash; Lists should contain two to seven items.
                        </li>
                        <li>
                            <strong>Purpose</strong> &mdash; Make sure the purpose of the list is clear. Introduce the list with a heading,
                            a complete sentence, or a fragment that ends with a colon.<ul>
                                <li>
                                    If you introduce a list with a heading, don&rsquo;t use explanatory text after the heading. Also,
                                    don&rsquo;t use a colon or period after the heading.
                                </li>
                            </ul>
                        </li>
                        <li>
                            <strong>Keep list items short</strong> &mdash; It&rsquo;s okay to have a couple of short paragraphs in a list
                            item, but don&rsquo;t exceed that length too often.
                        </li>
                        <li>
                            <strong>Aligned language</strong> &mdash; Where possible, make items in a list parallel. For example, each item
                            should be a noun or a phrase that starts with a verb.
                        </li>
                        <li>
                            <strong>Capitalization</strong> &mdash; Begin each item in a list with a capital letter unless there&rsquo;s a
                            reason not to (for example, it&rsquo;s a command that&rsquo;s always lowercase). If necessary, rewrite the list
                            item so that all items begin with capital letters or all items begin with lowercase words.
                        </li>
                        <li>
                            <strong>Periods</strong> &mdash; In unordered and ordered lists, end each list item with a period if:
                            <ul>
                                <li>
                                    Any item forms a complete sentence when combined with the list introduction that precedes the colon.
                                    <br />
                                    <strong>Exception</strong> &mdash; Don’t use periods if all items have three or fewer words or if the
                                    items are UI labels, headings, subheadings, or strings.
                                </li>
                                <li>Any item by itself is a complete sentence.</li>
                            </ul>
                        </li>
                        <li>
                            <strong>Other sentence terminators</strong> &mdash; Don&rsquo;t use semicolons, commas, or conjunctions (like
                            and or or) at the end of list items.
                        </li>
                    </ul>

                    <Banner appearance="info"
                        className="cmds-spacing--outer-3x-large cmds-spacing--auto-large cmds-spacing--inner-large">
                        If your content will be localized, avoid lists where an introductory fragment is completed by the list items below
                        it. This can be difficult to translate.
                    </Banner>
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

export {Lists};
