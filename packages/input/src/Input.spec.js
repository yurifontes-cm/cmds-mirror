import {mount, shallow, render} from 'enzyme';
import React from 'react';
import {Input} from './Input';
import {Button} from '@cmds/button';
import {SearchIcon} from '@cmds/icon';

describe('Input', () => {
    it('should render correctly', () => {
        const wrapper = render(<Input id="yep" label="Standard input" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render defaults', () => {
        const wrapper = mount(<Input id="bob" />);

        expect(wrapper.props().maxLength).toEqual('255');
        expect(wrapper.props().label).toEqual(undefined);
        expect(wrapper.props().type).toEqual('text');
        expect(wrapper.props().showRequiredStar).toEqual(false);
        expect(wrapper.props().errorBlock).toEqual(true);
    });

    it('should hide the label', () => {
        const wrapper = mount(<Input hideLabel={true} id="bob" />);

        expect(wrapper.find('.cmds-label.cmds-g-visuallyhidden').length).toEqual(1);
    });

    it('should render a disabled input', () => {
        const wrapper = shallow(<Input disabled={true} id="yep" label="Standard input" />);

        expect(wrapper.find('input[disabled]').length).toEqual(1);
    });

    it('should render an icon', () => {
        const wrapper = mount(
            <Input
                id="icon-right"
                placeholder="Search"
                label="Search campaign drafts"
                icon={
                    <SearchIcon size="32" />
                }
                iconPosition="right"
            />
        );

        expect(wrapper.find('.cmds-icon').length).toEqual(1);
    });

    it('should render an icon in a button', () => {
        const wrapper = mount(
            <Input
                id="clickable-icon-right"
                placeholder="Search"
                label="Search campaign drafts"
                icon={
                    <Button id="search-button" iconTitle="Search" isIconOnly={true}>
                        <SearchIcon size="32" />
                    </Button>
                }
                iconPosition="right"
            />
        );

        expect(wrapper.find('.cmds-button').length).toEqual(1);
    });

    it('should render correct icon and wrapper position', () => {
        const wrapper = mount(
            <Input
                id="clickable-icon-right"
                placeholder="Search"
                label="Search campaign drafts"
                icon={
                    <Button id="search-button" iconTitle="Search" isIconOnly={true}>
                        <SearchIcon size="32" />
                    </Button>
                }
                iconPosition="right"
            />
        );

        expect(wrapper.find('.cmds-input-icon-wrapper--position-right').length).toEqual(1);
        expect(wrapper.find('.cmds-input-icon--position-right').length).toEqual(1);
    });

    it('should NOT render position classes if icon and iconPosition is not present', () => {
        const wrapper = mount(
            <Input
                id="clickable-icon-right"
                placeholder="Search"
                label="Search campaign drafts"
            />
        );

        expect(wrapper.find('.cmds-input-icon-wrapper--position-left').length).toEqual(0);
        expect(wrapper.find('.cmds-input-icon--position-left').length).toEqual(0);
    });

    it('should NOT render position classes if icon is not present but iconPosition is', () => {
        const wrapper = mount(
            <Input
                id="clickable-icon-right"
                placeholder="Search"
                label="Search campaign drafts"
                iconPosition="right"
            />
        );

        expect(wrapper.find('.cmds-input-icon-wrapper--position-right').length).toEqual(0);
        expect(wrapper.find('.cmds-input-icon--position-right').length).toEqual(0);
    });

    it('should set the max length', () => {
        const wrapper = mount(<Input maxLength="20" id="yep" label="Standard input" />);

        expect(wrapper.find('input').props().maxLength).toEqual('20');
    });

    it('should have extensible classNames', () => {
        const wrapper = shallow(<Input className="clown dog" id="yep" label="Standard input" />);

        expect(wrapper.find('.clown').length).toEqual(1);
        expect(wrapper.find('.dog').length).toEqual(1);
    });

    it('should only accept pre-defined input types', () => {
        const typeNumber = shallow(<Input id="num" type="number" label="Standard input" />);
        const typePassword = shallow(<Input id="password" type="password" label="Standard input" />);
        const typeRange = shallow(<Input id="range" type="range" label="Standard input" />);
        const typeText = shallow(<Input id="text" type="text" label="Standard input" />);
        const typeEmail = shallow(<Input id="email" type="email" label="Standard input" />);

        expect(typeNumber.find('input[type="number"]').length).toEqual(1);
        expect(typePassword.find('input[type="password"]').length).toEqual(1);
        // expect(typeRange.find('input[type="range"]').length).toEqual(0);
        expect(typeText.find('input[type="text"]').length).toEqual(1);
        expect(typeEmail.find('input[type="email"]').length).toEqual(1);

    });

    it('should set a qa-hook based on the id', () => {
        const wrapper = shallow(<Input id="yep" label="Standard input" />);

        expect(wrapper.find('.qa-input-yep').length).toEqual(1);
    });

    it('should render with placeholder', () => {
        const wrapper = shallow(<Input id="yep" label="Place" placeholder="this is one" />);

        expect(wrapper.find('input[placeholder="this is one"]').length).toEqual(1);
    });

    it('should only show the error message if it is invalid', () => {
        const invalidWrapper = mount(
            <Input id="yep" label="hint" placeholder="this is one" errorMessage="yep its an error" isInvalid={true} />
        );

        const validWrapper = mount(<Input id="nope" label="hint" errorMessage="blobby blob blob" isInvalid={false} />);

        expect(validWrapper.find('.cmds-form-hint').length).toEqual(0);

        expect(invalidWrapper.find('.cmds-form-hint').length).toEqual(1);
        expect(invalidWrapper.find('.cmds-form-hint').text()).toEqual('yep its an error');
    });

    it('should render the required star', () => {
        const wrapper = mount(<Input id="nope" required={true} showRequiredStar={true} label="hint" errorMessage="blobby blob blob" />);

        const wrapperNoRequired = mount(
            <Input id="nope" required={false} showRequiredStar={true} label="hint" errorMessage="blobby blob blob" />
        );

        expect(wrapper.find('.cmds-input-help-text--error').text()).toEqual('*');

        expect(wrapperNoRequired.find('.cmds-input-help-text--error').length).toEqual(0);
    });

    it('should render a description', () => {
        const wrapper = mount(<Input description="this is an input" id="yep" label="Place" placeholder="this is one" />);

        expect(wrapper.find('.cmds-form-hint').text()).toEqual('this is an input');
    });
});
