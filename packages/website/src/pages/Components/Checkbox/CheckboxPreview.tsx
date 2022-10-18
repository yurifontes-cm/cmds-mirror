import React, {Component, useState} from 'react';
import {Checkbox} from '@cmds/checkbox';
import {Spacing} from '../../../components/Spacing';

const CheckboxPreview = () => {

    return (
    <Spacing between="32">
        <div>
            <div>
                <Checkbox
                    type="checkbox"
                    name="checkboxes"
                    label="Ur Life One Night"
                    id="preview-checkbox-1"
                    onChange={() => {}}
                />
                <Checkbox
                    type="checkbox"
                    name="checkboxes"
                    label="Can’t Keep Checking My Phone"
                    id="preview-checkbox-2"
                    onChange={() => {}}
                />
                <Checkbox
                    type="checkbox"
                    name="checkboxes"
                    label="Extreme Wealth and Casual Cruelty"
                    id="preview-checkbox-3"
                    onChange={() => {}}
                />
                <Checkbox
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
