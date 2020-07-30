import React, {useEffect, useState} from 'react';
import './Writing.css';
import {PageHeading} from '../../components/PageHeading';

const AvoidList = () => {
    useEffect(() => {
        document.title = `CMDS Website | Words and phrases to avoid`;
    }, []);

    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
            <PageHeading
                title="Words and phrases to avoid"
                introduction="In addition to words that are discriminatory or offensive, there are certain words and phrases that should be avoided when writing UX copy. Usually this is related to promising too much, but sometimes there may be certain connotations attached to a word that should be avoided."
            />
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">ESP-specific</h2>
                <ul className="cmds-docs-writing-list">
                    <li className="cmds-docs-writing-list__item">
                        <strong>Clean</strong> &mdash; specifically to do with lists. There are &ldquo;list
                        cleaning&rdquo; services that are illegitimate operators. Use &ldquo;list health&rdquo; instead.
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Received</strong> &mdash; we can&rsquo;t always guarantee someone will receive an email.
                        Use &ldquo;sent&rdquo; instead.
                    </li>
                </ul>
                <h2 className="cmds-docs-heading-size-large">Absolutes</h2>
                <p>
                    There are exceptions when you want to emphasise security with users. Otherwise, don&rsquo;t use the
                    words below.
                </p>
                <ul className="cmds-docs-writing-list">
                    <li className="cmds-docs-writing-list__item">
                        <strong>Absolutely</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Always</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Best</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Certainly</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Definitely</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Every time</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Never</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Worst</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Will</strong> &mdash; This is a maybe, depending on context. If you can&rsquo;t
                        guarantee something will happen, don&rsquo;t use it.
                    </li>
                </ul>
                <h2 className="cmds-docs-heading-size-large">Exclusionaries</h2>
                <p>
                    Speak to the reader as if they&rsquo;re an equal. The following words and phrases run the risk of
                    sounding condescending.
                </p>
                <ul className="cmds-docs-writing-list">
                    <li className="cmds-docs-writing-list__item">
                        <strong>Clearly</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Just</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Obviously</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Of course</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Only</strong>
                    </li>
                </ul>
                <h2 className="cmds-docs-heading-size-large">Negatives</h2>
                <p>
                    There are exceptions when you want to emphasise security with users. Otherwise, don&rsquo;t use the
                    words below.
                </p>
                <ul className="cmds-docs-writing-list">
                    <li className="cmds-docs-writing-list__item">
                        <strong>Can&rsquo;t</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Don&rsquo;t</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Shouldn&rsquo;t</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Won&rsquo;t</strong>
                    </li>
                </ul>
                <h2 className="cmds-docs-heading-size-large">Weasel words</h2>
                <p>These words can make your sentence sound unsure, or are superfluous.</p>
                <ul className="cmds-docs-writing-list">
                    <li className="cmds-docs-writing-list__item">
                        <strong>Could</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Few</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>If</strong> &mdash; There are exceptions, but &ldquo;if&rdquo; can make your sentence
                        wordy.
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Many</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>May</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Maybe</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Might</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Mostly</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Possibly</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Quite</strong>
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        <strong>Very</strong>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export {AvoidList};
