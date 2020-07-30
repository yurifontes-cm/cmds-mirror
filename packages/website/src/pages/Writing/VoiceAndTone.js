import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../components/PageHeading';
import {CalloutPanel} from '../../components/CalloutPanel';
import {ContentList} from '../../components/ContentList';

const VoiceAndTone = () => {
    useEffect(() => {
        document.title = `CMDS Website | Voice and tone`;
    }, []);

    return (
        <div>
            <PageHeading
                title="Voice and tone"
                introduction="Campaign Monitor is approachable, professional, and friendly, with a can-do attitude. We’re here to help people get the job done quickly, make tricky jobs easy, and make sure they’re never stuck at a dead end."
            />

            <div className="cmds-docs-stage-content-block cmds-docs-styled-links">
                <div className="cmds-docs-stage-content-block__inner" style={{paddingBottom: '2rem'}}>
                    <CalloutPanel>
                        <h3 className="cmds-docs-callout-panel__heading">When writing UX copy:</h3>
                        <ContentList
                            items={[
                                <li>
                                    <strong>Start with the most important thing first</strong> — Otherwise the point can
                                    be lost.
                                </li>,
                                <li>
                                    <strong>Brevity and detail</strong> — Be concise, keep things scannable, but don’t
                                    skimp on precision. It’s a balancing act.
                                </li>,
                                <li>
                                    <strong>Don’t be a robot</strong> — Use conversational, welcoming, simple, and
                                    direct language. Don’t be afraid to use contractions. Avoid technical terms and
                                    slang wherever possible.
                                </li>,
                                <li>
                                    <strong>Be positive, humble, and honest</strong> — We’re upbeat and inviting,
                                    without selling or making outlandish promises.
                                </li>,
                                <li>
                                    <strong>Use active voice</strong> — Write sentences so the subject performs the
                                    action, instead of being acted upon.
                                </li>,
                                <li>
                                    <strong>Use US English</strong> — As an international brand, we use the
                                    international business language. For precision, there are exceptions surrounding
                                    period and comma use. For spelling, check{' '}
                                    <a
                                        rel="noopener noreferrer"
                                        target="_blank"
                                        href="https://www.merriam-webster.com/">
                                        Merriam Webster.
                                    </a>
                                </li>,
                                <li>
                                    <strong>UX first</strong> — If you’re writing too much, the solution is in the
                                    design, not the copy. Consider redoing the flow.
                                </li>,
                            ]}
                        />
                    </CalloutPanel>
                </div>
            </div>
        </div>
    );
};

export {VoiceAndTone};
