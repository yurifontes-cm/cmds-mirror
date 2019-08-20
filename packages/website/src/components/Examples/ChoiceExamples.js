import React, {Component} from 'react';
import {Choice} from '@cmds/choice';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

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

interface RenderProps {
    radioKey: string | null;
    toggleRadio: (radioKey: string) => (event: React.FormEvent<HTMLInputElement>) => void;
}

type RenderCallback = (args: RenderProps) => JSX.Element;

type State = {
    radioKey: null | string;
};

interface Props {
    children: RenderCallback;
}

class StatePanel extends Component<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            radioKey: null
        };
    }

    toggleRadio = (key: string) => (event: React.FormEvent<HTMLInputElement>) => {
        this.setState(() => {
            return {
                radioKey: key
            };
        });
    };

    render() {
        const {children: render} = this.props;
        const {radioKey} = this.state;

        return render({
            radioKey,
            toggleRadio: this.toggleRadio
        });
    }
}

const ChoiceExamples = () => (
    <React.Fragment>
        <Spacing type="children">
            <h3 className="doc-h3">Radio group</h3>
            <form>
                <Choice id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs" />
                <Choice id="songs_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs" />
                <Choice id="songs_3"
                    label="Lightning Crashes 🌩"
                    name="songs" />
                <Choice id="songs_4"
                    label="The Ballad of John and Yoko 🎶"
                    name="songs" />
            </form>
            <CodeBlock>
{`<form>
    <Choice
        id="songs_1"
        label="Island in the Sun 🌴"
        name="songs"
    />
    <Choice
        id="songs_2"
        label="Video Killed the Radio Star 📼"
        name="songs"
    />
    <Choice
        id="songs_3"
        label="Lightning Crashes 🌩"
        name="songs"
    />
    <Choice
        id="songs_4"
        label="The Ballad of John and Yoko 🎶"
        name="songs"
    />
</form>`}
            </CodeBlock>
            <h3 className="doc-h3">Checkbox group</h3>
            <StatePanel>
                {({handleCheckboxChange, checkbox}) => {
                    return (
                        <div>
                            <Choice
                                type="checkbox"
                                name="checkboxes"
                                label="Ur Life One Night"
                                id="checkbox-1"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                type="checkbox"
                                name="checkboxes"
                                label="Can’t Keep Checking My Phone"
                                id="checkbox-2"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                type="checkbox"
                                name="checkboxes"
                                label="Extreme Wealth and Casual Cruelty"
                                id="checkbox-3"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                type="checkbox"
                                name="checkboxes"
                                label="The World Is Crowded"
                                id="checkbox-4"
                                onChange={handleCheckboxChange}
                            />
                        </div>
                    );
                }}
            </StatePanel>
            <CodeBlock>
{`<StateContainer>
    {({handleCheckboxChange, checked}) => {
        return (
            <form>
                <Choice
                    type="checkbox"
                    name="checkboxes"
                    label="Ur Life One Night"
                    id="checkbox-1"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    type="checkbox"
                    name="checkboxes"
                    label="Can’t Keep Checking My Phone"
                    id="checkbox-2"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    type="checkbox"
                    name="checkboxes"
                    label="Extreme Wealth and Casual Cruelty"
                    id="checkbox-3"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    type="checkbox"
                    name="checkboxes"
                    label="The World Is Crowded"
                    id="checkbox-4"
                    onChange={handleCheckboxChange}
                />
            </form>
        );
    }}
</StateContainer>`}
            </CodeBlock>
            <h3 className="doc-h3">Radio group with pre-selected option</h3>
            <StateContainer>
                {({onCheck, checked}) => (
                    <form>
                        <Choice
                            checked={checked === '1'}
                            onChange={onCheck('1')}
                            id="songs-pre-selected_1"
                            label="Island in the Sun 🌴"
                            name="songs-pre-selected"
                        />
                        <Choice
                            checked={checked === '2'}
                            onChange={onCheck('2')}
                            id="songs-pre-selected_2"
                            label="Video Killed the Radio Star 📼"
                            name="songs-pre-selected"
                        />
                        <Choice
                            checked={checked === '3'}
                            onChange={onCheck('3')}
                            id="songs-pre-selected_3"
                            label="Lightning Crashes 🌩"
                            name="songs-pre-selected"
                        />
                        <Choice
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
    {({onCheck, checked}) => {
        return (
            <form>
                <Choice
                    checked={checked === '1'}
                    onChange={onCheck('1')}
                    id="songs-pre-selected_1"
                    label="Island in the Sun 🌴"
                    name="songs-pre-selected"
                />
                <Choice
                    checked={checked === '2'}
                    onChange={onCheck('2')}
                    id="songs-pre-selected_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs-pre-selected"
                />
                <Choice
                    checked={checked === '3'}
                    onChange={onCheck('3')}
                    id="songs-pre-selected_3"
                    label="Lightning Crashes 🌩"
                    name="songs-pre-selected"
                />
                <Choice
                    checked={checked === '4'}
                    onChange={onCheck('4')}
                    id="songs-pre-selected_4"
                    label="The Ballad of John and Yoko 🎶"
                    name="songs-pre-selected"
                />
            </form>
        )
    }}
</StateContainer>`}
            </CodeBlock>
            <h3 className="doc-h3">Choice radio group with panel appearance</h3>
            <StatePanel>
                {({toggleRadio, radioKey}) => {
                    return (
                        <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--gutter-v">
                            <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                <Choice
                                    appearance="panel"
                                    checked={radioKey === 'one'}
                                    label="Musician, deceased"
                                    name="radio-panel"
                                    heading="David Bowie"
                                    id="panel-1"
                                    onChange={toggleRadio('one')}
                                />
                            </div>
                            <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                <Choice
                                    appearance="panel"
                                    checked={radioKey === 'two'}
                                    defaultChecked={true}
                                    name="radio-panel"
                                    label="I Bet That You Look Good on the Dancefloor"
                                    id="panel-2"
                                    onChange={toggleRadio('two')}
                                />
                            </div>
                            <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                <Choice
                                    appearance="panel"
                                    checked={radioKey === 'three'}
                                    label="Avocado enthusiast"
                                    name="radio-panel"
                                    heading="Christopher Wright"
                                    id="panel-3"
                                    onChange={toggleRadio('three')}
                                />
                            </div>
                            <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                <Choice
                                    appearance="panel"
                                    checked={radioKey === 'four'}
                                    label="That green rubbery dude"
                                    name="radio-panel"
                                    heading="Gumbo"
                                    id="panel-4"
                                    onChange={toggleRadio('four')}
                                />
                            </div>
                            <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                <Choice
                                    appearance="panel"
                                    checked={radioKey === 'five'}
                                    label="He doesn’t even go here!"
                                    name="radio-panel"
                                    heading="Mitchell Busby"
                                    id="panel-5"
                                    onChange={toggleRadio('five')}
                                />
                            </div>
                        </div>
                    );
                }}
            </StatePanel>
            <CodeBlock>
{`<StatePanel>
    {({toggleRadio, radioKey}) => {
        return (
            <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--gutter-v">
                <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                    <Choice
                        appearance="panel"
                        checked={radioKey === 'one'}
                        label="Musician, deceased"
                        name="radio-panel"
                        heading="David Bowie"
                        id="panel-1"
                        onChange={toggleRadio('one')}
                    />
                </div>
                <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                    <Choice
                        appearance="panel"
                        checked={radioKey === 'two'}
                        defaultChecked={true}
                        name="radio-panel"
                        label="I Bet That You Look Good on the Dancefloor"
                        id="panel-2"
                        onChange={toggleRadio('two')}
                    />
                </div>
                <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                    <Choice
                        appearance="panel"
                        checked={radioKey === 'three'}
                        label="Avocado enthusiast"
                        name="radio-panel"
                        heading="Christopher Wright"
                        id="panel-3"
                        onChange={toggleRadio('three')}
                    />
                </div>
                <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                    <Choice
                        appearance="panel"
                        checked={radioKey === 'four'}
                        label="That green rubbery dude"
                        name="radio-panel"
                        heading="Gumbo"
                        id="panel-4"
                        onChange={toggleRadio('four')}
                    />
                </div>
                <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                    <Choice
                        appearance="panel"
                        checked={radioKey === 'five'}
                        label="He doesn’t even go here!"
                        name="radio-panel"
                        heading="Mitchell Busby"
                        id="panel-5"
                        onChange={toggleRadio('five')}
                    />
                </div>
            </div>
        );
    }}
</StatePanel>`}
            </CodeBlock>
            <h3 className="doc-h3">Choice radio group with compact panel appearance</h3>
            <StatePanel>
                {({toggleRadio, radioKey}) => {
                    return (
                        <Spacing type="children" size="small">
                            <Choice
                                appearance="compact-panel"
                                checked={radioKey === 'compact-one'}
                                heading="1 – 10"
                                name="radio-compact-panel"
                                label="That is small"
                                id="compact-panel-1"
                                onChange={toggleRadio('compact-one')}
                            />
                            <Choice
                                appearance="compact-panel"
                                checked={radioKey === 'compact-two'}
                                name="radio-compact-panel"
                                label="11 - 100"
                                id="compact-panel-2"
                                onChange={toggleRadio('compact-two')}
                            />
                            <Choice
                                appearance="compact-panel"
                                checked={radioKey === 'compact-three'}
                                name="radio-compact-panel"
                                label="101 - 1,000"
                                id="compact-panel-3"
                                onChange={toggleRadio('compact-three')}
                            />
                            <Choice
                                appearance="compact-panel"
                                checked={radioKey === 'compact-four'}
                                heading="1,000+ "
                                name="radio-compact-panel"
                                label="Quite a lot"
                                id="compact-panel-4"
                                onChange={toggleRadio('compact-four')}
                            />
                        </Spacing>
                    );
                }}
            </StatePanel>
            <CodeBlock>
{`<StatePanel>
    {({toggleRadio, radioKey}) => {
        return (
            <Spacing type="children" size="small">
                <Choice
                    appearance="compact-panel"
                    checked={radioKey === 'compact-one'}
                    heading="1 – 10"
                    name="radio-compact-panel"
                    label="That is small"
                    id="compact-panel-1"
                    onChange={toggleRadio('compact-one')}
                />
                <Choice
                    appearance="compact-panel"
                    checked={radioKey === 'compact-two'}
                    name="radio-compact-panel"
                    label="11 - 100"
                    id="compact-panel-2"
                    onChange={toggleRadio('compact-two')}
                />
                <Choice
                    appearance="compact-panel"
                    checked={radioKey === 'compact-three'}
                    name="radio-compact-panel"
                    label="101 - 1,000"
                    id="compact-panel-3"
                    onChange={toggleRadio('compact-three')}
                />
                <Choice
                    appearance="compact-panel"
                    checked={radioKey === 'compact-four'}
                    heading="1,000+ "
                    name="radio-compact-panel"
                    label="Quite a lot"
                    id="compact-panel-4"
                    onChange={toggleRadio('compact-four')}
                />
            </Spacing>
        );
    }}
</StatePanel>`}
            </CodeBlock>
            <h3 className="doc-h3">Choice checkbox group with compact panel appearance</h3>
            <StatePanel>
                {({handleCheckboxChange, checkbox}) => {
                    return (
                        <Spacing type="children" size="small">
                            <Choice
                                appearance="compact-panel"
                                type="checkbox"
                                name="checkbox-compact-panel"
                                label="Blueberry bonanza"
                                id="checkbox-compact-panel-1"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="compact-panel"
                                type="checkbox"
                                name="checkbox-compact-panel"
                                label="Go go grape"
                                id="checkbox-compact-panel-2"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="compact-panel"
                                type="checkbox"
                                name="checkbox-compact-panel"
                                label="Poached peach and pear"
                                id="checkbox-compact-panel-3"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="compact-panel"
                                type="checkbox"
                                name="checkbox-compact-panel"
                                label="Succulent sherbet strawberry"
                                id="checkbox-compact-panel-4"
                                onChange={handleCheckboxChange}
                            />
                        </Spacing>
                    );
                }}
            </StatePanel>
            <CodeBlock>
{`<StatePanel>
    {({handleCheckboxChange, checkbox}) => {
        return (
            <Spacing type="children" size="small">
                <Choice
                    appearance="compact-panel"
                    type="checkbox"
                    name="checkbox-compact-panel"
                    label="Blueberry bonanza"
                    id="checkbox-compact-panel-1"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="compact-panel"
                    type="checkbox"
                    name="checkbox-compact-panel"
                    label="Go go grape"
                    id="checkbox-compact-panel-2"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="compact-panel"
                    type="checkbox"
                    name="checkbox-compact-panel"
                    label="Poached peach and pear"
                    id="checkbox-compact-panel-3"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="compact-panel"
                    type="checkbox"
                    name="checkbox-compact-panel"
                    label="Succulent sherbet strawberry"
                    id="checkbox-compact-panel-4"
                    onChange={handleCheckboxChange}
                />
            </Spacing>
        );
    }}
</StatePanel>`}
            </CodeBlock>
            <h3 className="doc-h3">Choice checkbox group with list appearance</h3>
            <StatePanel>
                {({handleCheckboxChange, checkbox}) => {
                    return (
                        <div>
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="Multi-Love"
                                id="choice-1"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="Like Acid Rain"
                                id="choice-2"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="Ur Life One Night"
                                id="choice-3"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="Can’t Keep Checking My Phone"
                                id="choice-4"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="Extreme Wealth and Casual Cruelty"
                                id="choice-5"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="The World Is Crowded"
                                id="choice-6"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="Stage or Screen"
                                id="choice-7"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="Necessary Evil"
                                id="choice-8"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="Puzzles"
                                id="choice-9"
                                onChange={handleCheckboxChange}
                            />
                        </div>
                    );
                }}
            </StatePanel>
            <CodeBlock>
{`<StatePanel>
    {({handleCheckboxChange, checkbox}) => {
        return (
            <div>
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="Multi-Love"
                    id="choice-1"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="Like Acid Rain"
                    id="choice-2"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="Ur Life One Night"
                    id="choice-3"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="Can’t Keep Checking My Phone"
                    id="choice-4"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="Extreme Wealth and Casual Cruelty"
                    id="choice-5"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="The World Is Crowded"
                    id="choice-6"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="Stage or Screen"
                    id="choice-7"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="Necessary Evil"
                    id="choice-8"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="Puzzles"
                    id="choice-9"
                    onChange={handleCheckboxChange}
                />
            </div>
        );
    }}
</StatePanel>`}
            </CodeBlock>
        </Spacing>
    </React.Fragment>
);

export {ChoiceExamples};
