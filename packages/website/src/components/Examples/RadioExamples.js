import React, {Component} from 'react';
import {Radio} from '@cmds/radio';
import {Spacing} from '@cmds/spacing';
import {CodeBlock, CodeBlockExample} from '~components/CodeBlock';

class StateContainer extends Component {
    constructor() {
        super();
        this.state = {
            checked: '2',
        };
    }

    onCheck = key => () => {
        this.setState(() => {
            return {
                checked: key,
            };
        });
    };

    render() {
        const {children: render} = this.props;

        const {checked} = this.state;

        return render({
            onCheck: this.onCheck,
            checked,
        });
    }
}

const RadioExamples = () => (
    <React.Fragment>
        <Spacing type="inside-vertical">
        <Spacing type="children" size="large">
            <Radio id="buffalo"
                label="Buffalo buffalo Buffalo buffalo buffalo buffalo Buffalo buffalo 🐃" />
            <CodeBlock>
{`<Radio
    id="buffalo"
    label="Buffalo buffalo Buffalo buffalo buffalo buffalo Buffalo buffalo 🐃"
/>`}
            </CodeBlock>
            <h3 className="doc-h3">Radio group</h3>
            <form>
                <Radio id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs" />
                <Radio id="songs_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs" />
                <Radio id="songs_3"
                    label="Lightning Crashes 🌩"
                    name="songs" />
                <Radio id="songs_4"
                    label="The Ballad of John and Yoko 🎶"
                    name="songs" />
            </form>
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
            <h3 className="doc-h3">Radio group with pre-selected option</h3>
            <StateContainer>
                {({onCheck, checked}) => (
                    <form>
                        <Radio
                            checked={checked === '1'}
                            onChange={onCheck('1')}
                            id="songs-pre-selected_1"
                            label="Island in the Sun 🌴"
                            name="songs-pre-selected"
                        />
                        <Radio
                            checked={checked === '2'}
                            onChange={onCheck('2')}
                            id="songs-pre-selected_2"
                            label="Video Killed the Radio Star 📼"
                            name="songs-pre-selected"
                        />
                        <Radio
                            checked={checked === '3'}
                            onChange={onCheck('3')}
                            id="songs-pre-selected_3"
                            label="Lightning Crashes 🌩"
                            name="songs-pre-selected"
                        />
                        <Radio
                            checked={checked === '4'}
                            onChange={onCheck('4')}
                            id="songs-pre-selected_4"
                            label="The Ballad of John and Yoko 🎶"
                            name="songs-pre-selected"
                        />
                    </form>
                )}
            </StateContainer>
            <CodeBlock>
{`<StateContainer>
    {({onCheck, checked}) => (
        <form>
            <Radio
                checked={checked === '1'}
                onChange={onCheck('1')}
                id="songs-pre-selected_1"
                label="Island in the Sun 🌴"
                name="songs-pre-selected"
            />
            <Radio
                checked={checked === '2'}
                onChange={onCheck('2')}
                id="songs-pre-selected_2"
                label="Video Killed the Radio Star 📼"
                name="songs-pre-selected"
            />
            <Radio
                checked={checked === '3'}
                onChange={onCheck('3')}
                id="songs-pre-selected_3"
                label="Lightning Crashes 🌩"
                name="songs-pre-selected"
            />
            <Radio
                checked={checked === '4'}
                onChange={onCheck('4')}
                id="songs-pre-selected_4"
                label="The Ballad of John and Yoko 🎶"
                name="songs-pre-selected"
            />
        </form>
    )}
</StateContainer>`}
            </CodeBlock>
        </Spacing>
        </Spacing>
    </React.Fragment>
);

export {RadioExamples};
