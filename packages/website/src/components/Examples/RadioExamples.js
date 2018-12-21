import React, {Component} from 'react';
import {Radio} from '@cmds/radio';
import {CodeBlockExample} from '~components/CodeBlock';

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
        <CodeBlockExample
            codeString={`<Radio
    id="buffalo"
    label="Buffalo buffalo Buffalo buffalo buffalo buffalo Buffalo buffalo 🐃"
/>`}
            id="radio-default"
            title="Single radio button"
        >
            <Radio id="buffalo"
                label="Buffalo buffalo Buffalo buffalo buffalo buffalo Buffalo buffalo 🐃" />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<form>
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
            id="radio-group"
            title="Radio group"
        >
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
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<StateContainer>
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
            id="radio-group-preselected"
            title="Radio group with pre-selected option"
        >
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
        </CodeBlockExample>
    </React.Fragment>
);

export {RadioExamples};
