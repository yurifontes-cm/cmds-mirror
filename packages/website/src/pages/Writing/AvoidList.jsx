import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../components/PageHeading';

const AvoidList = () => {
    useEffect(() => {
        document.title = `CMDS Website | Words and phrases to avoid`;
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Words and phrases to avoid"
                introduction="In addition to words that are discriminatory or offensive, there are certain words and phrases that should be avoided when writing UX copy. Usually this is related to promising too much, but sometimes there may be certain connotations attached to a word that should be avoided."
            />
            <div className="cmds-docs-typography">
                <h2>ESP-specific</h2>
                <ul>
                    <li>
                        <strong>Clean</strong> &mdash; specifically to do with lists. There are &ldquo;list
                        cleaning&rdquo; services that are illegitimate operators. Use &ldquo;list health&rdquo; instead.
                    </li>
                    <li>
                        <strong>Received</strong> &mdash; we can&rsquo;t always guarantee someone will receive an email.
                        Use &ldquo;sent&rdquo; instead.
                    </li>
                </ul>
                <h2>Absolutes</h2>
                <p>
                    There are exceptions when you want to emphasise security with users. Otherwise, don&rsquo;t use the
                    words below.
                </p>
                <ul>
                    <li>
                        <strong>Absolutely</strong>
                    </li>
                    <li>
                        <strong>Always</strong>
                    </li>
                    <li>
                        <strong>Best</strong>
                    </li>
                    <li>
                        <strong>Certainly</strong>
                    </li>
                    <li>
                        <strong>Definitely</strong>
                    </li>
                    <li>
                        <strong>Every time</strong>
                    </li>
                    <li>
                        <strong>Never</strong>
                    </li>
                    <li>
                        <strong>Worst</strong>
                    </li>
                    <li>
                        <strong>Will</strong> &mdash; This is a maybe, depending on context. If you can&rsquo;t
                        guarantee something will happen, don&rsquo;t use it.
                    </li>
                </ul>
                <h2>Exclusionaries</h2>
                <p>
                    Speak to the reader as if they&rsquo;re an equal. The following words and phrases run the risk of
                    sounding condescending.
                </p>
                <ul>
                    <li>
                        <strong>Clearly</strong>
                    </li>
                    <li>
                        <strong>Just</strong>
                    </li>
                    <li>
                        <strong>Obviously</strong>
                    </li>
                    <li>
                        <strong>Of course</strong>
                    </li>
                    <li>
                        <strong>Only</strong>
                    </li>
                </ul>
                <h2>Negatives</h2>
                <p>
                    There are exceptions when you want to emphasise security with users. Otherwise, don&rsquo;t use the
                    words below.
                </p>
                <ul>
                    <li>
                        <strong>Can&rsquo;t</strong>
                    </li>
                    <li>
                        <strong>Don&rsquo;t</strong>
                    </li>
                    <li>
                        <strong>Shouldn&rsquo;t</strong>
                    </li>
                    <li>
                        <strong>Won&rsquo;t</strong>
                    </li>
                </ul>
                <h2>Weasel words</h2>
                <p>These words can make your sentence sound unsure, or are superfluous.</p>
                <ul>
                    <li>
                        <strong>Could</strong>
                    </li>
                    <li>
                        <strong>Few</strong>
                    </li>
                    <li>
                        <strong>If</strong> &mdash; There are exceptions, but &ldquo;if&rdquo; can make your sentence
                        wordy.
                    </li>
                    <li>
                        <strong>Many</strong>
                    </li>
                    <li>
                        <strong>May</strong>
                    </li>
                    <li>
                        <strong>Maybe</strong>
                    </li>
                    <li>
                        <strong>Might</strong>
                    </li>
                    <li>
                        <strong>Mostly</strong>
                    </li>
                    <li>
                        <strong>Possibly</strong>
                    </li>
                    <li>
                        <strong>Quite</strong>
                    </li>
                    <li>
                        <strong>Very</strong>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export {AvoidList};
