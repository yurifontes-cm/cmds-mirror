import React, {Component, useState} from 'react';
import {Choice} from '@cmds/choice';
import {Spacing} from '../../../components/Spacing';

const CheckboxPreview = () => {

    return (
    <Spacing between="32">
        <div>
            <div>
                <Choice
                    type="checkbox"
                    name="checkboxes"
                    label="Ur Life One Night"
                    id="preview-checkbox-1"
                    onChange={() => {}}
                />
                <Choice
                    type="checkbox"
                    name="checkboxes"
                    label="Can’t Keep Checking My Phone"
                    id="preview-checkbox-2"
                    onChange={() => {}}
                />
                <Choice
                    type="checkbox"
                    name="checkboxes"
                    label="Extreme Wealth and Casual Cruelty"
                    id="preview-checkbox-3"
                    onChange={() => {}}
                />
                <Choice
                    type="checkbox"
                    name="checkboxes"
                    label="The World Is Crowded"
                    id="preview-checkbox-4"
                    onChange={() => {}}
                />
            </div>
        </div>
    </Spacing>
)
            };

export {CheckboxPreview};
