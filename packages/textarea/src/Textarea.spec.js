import {mount, shallow} from 'enzyme';
import React from 'react';
import { Textarea } from './Textarea';

describe('Textarea', () => {
    it('should render correctly', () => {
        const wrapper = shallow(<Textarea
            id="textarea"
            label="Standard textarea"
        />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render focused', () => {
        const wrapper = shallow(<Textarea
            id="focus"
            isFocused={true }
            label="Standard with focus"
            placeholder="Placeholder text"
        />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with a placeholder', () => {
        const wrapper = shallow(<Textarea
            id="placeholder"
            label="Standard with placeholder"
            placeholder="Placeholder text"
        />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with pre-filled text', () => {
        const wrapper = shallow(<Textarea
            id="pre-filled"
            label="Standard with pre-filled text"
        >
            Hello!
        </Textarea>);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with a placeholder and pre-filled text', () => {
        const wrapper = shallow(<Textarea
            id="placeholder-pre-filled"
            label="Standard with placeholder and pre-filled text"
            placeholder="Fill me out!"
        >
            Hello!
        </Textarea>);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with a description', () => {
        const wrapper = shallow(<Textarea
            id="description"
            description="Type something in the textarea"
            label="Standard with description"
        />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with a hidden label', () => {
        const wrapper = shallow(<Textarea
            id="hidden-label"
            hideLabel={true}
            label="Standard with hidden label"
        />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with an error', () => {
        const wrapper = shallow(<Textarea
            id="error-message"
            errorMessage="Oh dear"
            isInvalid={true}
            label="Standard with error"
        />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render disabled', () => {
        const wrapper = shallow(<Textarea
            disabled={true}
            id="disabled"
            label="Standard disabled textarea"
        />);

        expect(wrapper).toMatchSnapshot();
    });
});
