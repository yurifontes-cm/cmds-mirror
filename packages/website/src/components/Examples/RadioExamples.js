import React from 'react';
import {Radio} from '@cmds/radio';
import {CodeBlock} from '~components/CodeBlock';


const RadioExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="default"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Single radio button</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Radio
    id="buffalo"
    label="Buffalo buffalo Buffalo buffalo buffalo buffalo Buffalo buffalo 🐃"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Radio
                    id="buffalo"
                    label="Buffalo buffalo Buffalo buffalo buffalo buffalo Buffalo buffalo 🐃"
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="group"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Radio group</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="group">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<form>
    <Radio
        id="songs_1"
        label="Island in the Sun 🌴"
        name="songs"
    />
    <Radio
        id="songs_2"
        label="Video Killed the Radio Star 📼"
        name="songs"
    />
    <Radio
        id="songs_3"
        label="Lightning Crashes 🌩"
        name="songs"
    />
    <Radio
        id="songs_4"
        label="The Ballad of John and Yoko 🎶"
        name="songs"
    />
</form>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <form>
                    <Radio
                        id="songs_1"
                        label="Island in the Sun 🌴"
                        name="songs"
                    />
                    <Radio
                        id="songs_2"
                        label="Video Killed the Radio Star 📼"
                        name="songs"
                    />
                    <Radio
                        id="songs_3"
                        label="Lightning Crashes 🌩"
                        name="songs"
                    />
                    <Radio
                        id="songs_4"
                        label="The Ballad of John and Yoko 🎶"
                        name="songs"
                    />
                </form>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="group-pre-selected"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Radio group with pre-selected option</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="group-pre-selected">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<form>
    <Radio
        id="songs-pre-selected_1"
        label="Island in the Sun 🌴"
        name="songs-pre-selected"
    />
    <Radio
        defaultChecked={true}
        id="songs-pre-selected_2"
        label="Video Killed the Radio Star 📼"
        name="songs-pre-selected"
    />
    <Radio
        id="songs-pre-selected_3"
        label="Lightning Crashes 🌩"
        name="songs-pre-selected"
    />
    <Radio
        id="songs-pre-selected_4"
        label="The Ballad of John and Yoko 🎶"
        name="songs-pre-selected"
    />
</form>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <form>
                    <Radio
                        id="songs-pre-selected_1"
                        label="Island in the Sun 🌴"
                        name="songs-pre-selected"
                    />
                    <Radio
                        defaultChecked={true}
                        id="songs-pre-selected_2"
                        label="Video Killed the Radio Star 📼"
                        name="songs-pre-selected"
                    />
                    <Radio
                        id="songs-pre-selected_3"
                        label="Lightning Crashes 🌩"
                        name="songs-pre-selected"
                    />
                    <Radio
                        id="songs-pre-selected_4"
                        label="The Ballad of John and Yoko 🎶"
                        name="songs-pre-selected"
                    />
                </form>
            </div>
        </div>

    </React.Fragment>
);

export {RadioExamples};
