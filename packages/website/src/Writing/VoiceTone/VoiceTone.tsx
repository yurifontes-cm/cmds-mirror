import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import {Feedback} from '~components/Feedback';
class VoiceTone extends PureComponent {
    constructor(props) {
        super(props);
    }

    componentDidMount() {
        document.title = 'Voice and tone | CMDS Website';
    }

    render() {
        return (
            <div className="c-content">
                <div className="doc-description">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">Voice and tone</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="voice-and-tone" />
                        </div>
                    </div>
                    <p>
                        Campaign Monitor is approachable, professional, and friendly, with a can-do attitude.
                        We&rsquo;re here to help people get the job done quickly, make tricky jobs easy,
                        and make sure they&rsquo;re never stuck at a dead end.
                    </p>

                    <p>When writing UX copy:</p>

                    <ul>
                        <li><strong>Start with the most important thing first</strong> &mdash; Otherwise the point can be lost.</li>
                        <li>
                            <strong>Brevity and detail</strong> &mdash; Be concise, keep things scannable,
                            but don&rsquo;t skimp on precision.
                            It&rsquo;s a balancing act.
                        </li>
                        <li>
                            <strong>Don&rsquo;t be a robot</strong> &mdash; Use conversational, welcoming, simple, and direct language.
                            Don&rsquo;t be afraid to use contractions. Avoid technical terms and slang wherever possible.
                        </li>
                        <li>
                            <strong>Be positive, humble, and honest</strong> &mdash;
                            We&rsquo;re upbeat and inviting, without selling or making outlandish promises.
                        </li>
                        <li>
                            <strong>Use active voice</strong> &mdash;
                            Write sentences so the subject performs the action, instead of being acted upon.
                        </li>
                        <li>
                            <strong>Use US English</strong> &mdash; As an international brand,
                            we use the international business language. For precision, there are <a href="/#/punctuation">exceptions</a> surrounding period and comma use. For spelling, check <a href="https://www.merriam-webster.com/">Merriam Webster</a>.
                        </li>
                        <li>
                            <strong>UX first</strong> &mdash; If you&rsquo;re writing too much,
                            the solution is in the design, not the copy. Consider redoing the flow.
                        </li>
                    </ul>

                </div>

                <div className="doc-changelog cmds-spacing--auto-large cmds-spacing--inside-vertical-base">
                    <h2 className="cmds-heading-headline--large"
                        id="changelog">Changelog</h2>
                    <div className="c-changelog">
                        <ReactMarkdown className="c-changelog__content"
                            source={changelog} />
                    </div>
                </div>
            </div>
        );
    }
}

export {VoiceTone};
