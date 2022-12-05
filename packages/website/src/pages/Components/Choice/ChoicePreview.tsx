import React, {Component, useState} from 'react';
import {Choice} from '@cmds/choice';
import {Spacing} from '../../../components/Spacing';

const ChoicePreview = () => {

    const [selectedChoicePanel, setSelectedChoicePanel] = useState('bowie')
    return (
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gridGap: '0.5rem'}}>
                <Choice
                    appearance="panel"
                    checked={selectedChoicePanel === 'bowie'}
                    label="Musician, deceased"
                    name="radio-panel"
                    heading="David Bowie"
                    id="preview-panel-1"
                    onChange={() => {
                        setSelectedChoicePanel('bowie');
                    }}
                />

                <Choice
                    appearance="panel"
                    checked={selectedChoicePanel ==='kobain'}
                    label="Musician, deceased"
                    defaultChecked={true}
                    name="radio-panel"
                    heading="Kurt Cobain"
                    id="preview-panel-2"
                    onChange={() => {
                        setSelectedChoicePanel('kobain');
                    }}
                />

                <Choice
                    appearance="panel"
                    checked={selectedChoicePanel === 'grohl'}
                    label="Foo Fighters"
                    name="radio-panel"
                    heading="Dave Grohl"
                    id="preview-panel-3"
                    onChange={() => {
                        setSelectedChoicePanel('grohl');
                    }}
                />

                <Choice
                    appearance="panel"
                    checked={selectedChoicePanel === 'ramsay'}
                    label="Marianas Trench"
                    name="radio-panel"
                    heading="Josh Ramsay"
                    id="preview-panel-4"
                    onChange={() => {
                        setSelectedChoicePanel('ramsay');
                    }}
                />
        </div>
    );
};

export {ChoicePreview};
