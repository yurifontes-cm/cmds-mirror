import React, {useEffect, useState} from 'react';
import './Writing.css';
import {PageHeading} from '../../components/PageHeading';
import {Alert} from '../../components/Alert';
import {CalloutPanel} from '../../components/CalloutPanel';
import {ContentList} from '../../components/ContentList';

const Lists = () => {
    useEffect(() => {
        document.title = `CMDS Website | Lists`;
    }, []);

    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
            <PageHeading
                title="Lists"
                introduction={
                    <span>
                        We follow the{' '}
                        <a href="https://docs.microsoft.com/en-us/style-guide/scannable-content/lists">
                            Microsoft guidelines
                        </a>{' '}
                        for lists. Parts of this standard are reproduced below.
                    </span>
                }
            />
            <div className="cmds-docs-stage-content-block">
                <CalloutPanel>
                    <ContentList
                        items={[
                            <li>
                                <strong>Ordered lists</strong> &mdash; Only use ordered lists for instructions.
                            </li>,
                            <li>
                                <strong>Number of items</strong> &mdash; Lists should contain two to seven items.
                            </li>,
                            <li>
                                <strong>Purpose</strong> &mdash; Make sure the purpose of the list is clear. Introduce
                                the list with a heading, a complete sentence, or a fragment that ends with a colon.
                                <ul className="cmds-docs-content-list">
                                    <li className="cmds-docs-content-list__item">
                                        If you introduce a list with a heading, don&rsquo;t use explanatory text after
                                        the heading. Also, don&rsquo;t use a colon or period after the heading.
                                    </li>
                                </ul>
                            </li>,
                            <li>
                                <strong>Keep list items short</strong> &mdash; It&rsquo;s okay to have a couple of short
                                paragraphs in a list item, but don&rsquo;t exceed that length too often.
                            </li>,
                            <li>
                                <strong>Aligned language</strong> &mdash; Where possible, make items in a list parallel.
                                For example, each item should be a noun or a phrase that starts with a verb.
                            </li>,
                            <li>
                                <strong>Capitalization</strong> &mdash; Begin each item in a list with a capital letter
                                unless there&rsquo;s a reason not to (for example, it&rsquo;s a command that&rsquo;s
                                always lowercase). If necessary, rewrite the list item so that all items begin with
                                capital letters or all items begin with lowercase words.
                            </li>,
                            <li>
                                <strong>Periods</strong> &mdash; In unordered and ordered lists, end each list item with
                                a period if:
                                <ul className="cmds-docs-content-list">
                                    <li className="cmds-docs-content-list__item">
                                        Any item forms a complete sentence when combined with the list introduction that
                                        precedes the colon.
                                        <br />
                                        <strong>Exception</strong> &mdash; Don’t use periods if all items have three or
                                        fewer words or if the items are UI labels, headings, subheadings, or strings.
                                    </li>
                                    <li className="cmds-docs-content-list__item">
                                        Any item by itself is a complete sentence.
                                    </li>
                                </ul>
                            </li>,
                            <li>
                                <strong>Other sentence terminators</strong> &mdash; Don&rsquo;t use semicolons, commas,
                                or conjunctions (like and or or) at the end of list items.
                            </li>,
                        ]}
                    />
                </CalloutPanel>
            </div>
            <Alert>
                If your content will be localized, avoid lists where an introductory fragment is completed by the list
                items below it. This can be difficult to translate.
            </Alert>
        </div>
    );
};

export {Lists};
