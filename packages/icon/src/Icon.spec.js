import React from 'react';
import {
    AddIcon,
    ArrowDownIcon,
    ArrowRightIcon,
    CaretIcon,
    CloseCircleIcon,
    CloseIcon,
    Icon,
    RemoveIcon,
    ResetIcon,
    SearchIcon
} from './index';

import {mount} from 'enzyme';

describe('Icon', () => {
    it('should render AddIcon', () => {
        const wrapper = mount(<AddIcon color="red"
            size="16"
                              />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render ArrowDownIcon', () => {
        const wrapper = mount(<ArrowDownIcon color="red"
            size="16"
                              />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render ArrowRightIcon', () => {
        const wrapper = mount(<ArrowRightIcon color="red"
            size="16"
                              />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render CaretIcon', () => {
        const wrapper = mount(<CaretIcon color="red"
            size="16"
                              />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render CloseCircleIcon', () => {
        const wrapper = mount(<CloseCircleIcon color="red"
            size="16"
                              />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render CloseIcon', () => {
        const wrapper = mount(<CloseIcon color="red"
            size="16"
                              />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render RemoveIcon', () => {
        const wrapper = mount(<RemoveIcon color="red"
            size="16"
                              />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render ResetIcon', () => {
        const wrapper = mount(<ResetIcon color="red"
            size="16"
                              />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render SearchIcon', () => {
        const wrapper = mount(<SearchIcon color="red"
            size="16"
                              />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render TickIcon', () => {
        const wrapper = mount(<TickIcon color="red"
            size="16"
                              />);

        expect(wrapper).toMatchSnapshot();
    });
});
