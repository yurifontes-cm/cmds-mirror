import {mount, shallow} from 'enzyme';
import React from 'react';
import { Card } from './Card';

describe('Card', () => {
    it('should render thumbnail if provided', () => {
        const wrapper = mount(
            <Card
                id="seventh"
                title="Can I please have a hot dog?"
                actions={[
                    {
                        id: "duplicate",
                        name: "Duplicate",
                        onClick: () => {
                            console.log("you clicked edit draft");
                        }
                    },
                    {
                        id: "duplicate-campaign",
                        name: "Duplicate",
                        onClick: () => {
                            console.log("you clicked duplicate campaign");
                        }
                    },
                    {
                        id: "delete-campaign",
                        name: "Delete",
                        onClick: () => {
                            console.log("you clicked delete");
                        }
                    }
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        );

        expect(wrapper.render().find('.cmds-card__thumbnail').length).toEqual(1);
    });

    it('should render Overflow menu if 2 or more actions are provided', () => {
        const wrapper = mount(
            <Card
                id="seventh"
                title="Can I please have a hot dog?"
                actions={[
                    {
                        id: "duplicate",
                        name: "Duplicate",
                        onClick: () => {
                            console.log("you clicked edit draft");
                        }
                    },
                    {
                        id: "duplicate-campaign",
                        name: "Duplicate",
                        onClick: () => {
                            console.log("you clicked duplicate campaign");
                        }
                    },
                    {
                        id: "delete-campaign",
                        name: "Delete",
                        onClick: () => {
                            console.log("you clicked delete");
                        }
                    }
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        );

        expect(wrapper.render().find('.cmds-overflow-menu').length).toEqual(1);
    });

    it('Overflow menu should display contents when opened', () => {
        const wrapper = mount(
            <Card
                id="seventh"
                title="Can I please have a hot dog?"
                actions={[
                    {
                        id: "duplicate",
                        name: "Duplicate",
                        onClick: () => {
                            console.log("you clicked edit draft");
                        }
                    },
                    {
                        id: "duplicate-campaign",
                        name: "Duplicate",
                        onClick: () => {
                            console.log("you clicked duplicate campaign");
                        }
                    },
                    {
                        id: "delete-campaign",
                        name: "Delete",
                        onClick: () => {
                            console.log("you clicked delete");
                        }
                    }
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        );

        wrapper.find('.cmds-overflow-menu__trigger .cmds-button__inner').simulate('click');
        expect(wrapper.render().find('.cmds-overflow-menu__item').length).toEqual(3);
    });
});
