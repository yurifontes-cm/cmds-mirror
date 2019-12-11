import React from 'react';
import {
    AddIcon,
    ArrowDownIcon,
    ArrowRightIcon,
    CaretIcon,
    CautionIcon,
    CheckIcon,
    CloseCircleIcon,
    CloseIcon,
    DownloadIcon,
    HorizontalArrowIcon,
    Icon,
    InfoIcon,
    OverflowIcon,
    RemoveIcon,
    ResetIcon,
    SearchIcon,
    StarIcon,
    StepsIcon,
    TickIcon,
} from './index';

import {mount} from 'enzyme';

describe('Icon', () => {
    it('should render AddIcon', () => {
        const wrapper = mount(<AddIcon color="red" size="16" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render ArrowDownIcon', () => {
        const wrapper = mount(<ArrowDownIcon color="red" size="16" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render ArrowRightIcon', () => {
        const wrapper = mount(<ArrowRightIcon color="red" size="16" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render CaretIcon', () => {
        const wrapper = mount(<CaretIcon color="red" size="16" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render CautionIcon', () => {
        const wrapper = mount(<CautionIcon color="red" size="16" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render CheckIcon', () => {
        const wrapper = mount(<CheckIcon color="red" size="16" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render CloseCircleIcon', () => {
        const wrapper = mount(<CloseCircleIcon color="red" size="16" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render CloseIcon', () => {
        const wrapper = mount(<CloseIcon color="red" size="16" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render DownloadIcon', () => {
        const wrapper = mount(<DownloadIcon color="red" size="16" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render HorizontalArrowIcon', () => {
        const wrapper = mount(<HorizontalArrowIcon color="red" size="16" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render InfoIcon', () => {
        const wrapper = mount(<InfoIcon color="red" size="16" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render OverflowIcon', () => {
        const wrapper = mount(<OverflowIcon size="16" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render RemoveIcon', () => {
        const wrapper = mount(<RemoveIcon color="red" size="16" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render ResetIcon', () => {
        const wrapper = mount(<ResetIcon color="red" size="16" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render SearchIcon', () => {
        const wrapper = mount(<SearchIcon color="red" size="16" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render StarIcon', () => {
        const wrapper = mount(<StarIcon size="16" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render StepsIcon', () => {
        const wrapper = mount(<StepsIcon step={2} />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render TickIcon', () => {
        const wrapper = mount(<TickIcon color="red" size="16" />);

        expect(wrapper).toMatchSnapshot();
    });
});
