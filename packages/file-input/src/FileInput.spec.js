import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {FileInput} from './index';

describe('FileInput', () => {
    it('should render the FileInput correctly', () => {
        const {container} = render(
            <FileInput
                id="test"
                onChange={() => {}}
                placeholder="Select file or drop it here"
            />
        );

        expect(container.querySelector('.qa-file-input-test')).toBeTruthy();
    });

});
