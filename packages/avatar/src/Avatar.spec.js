import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Avatar} from './';
import {CopyIcon} from '@cmds/icon';

describe('Avatar', () => {
    it('should render correctly with Gravatar', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Peking Duk"
                avatarUrl="https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70"
                hasValidAvatarUrl={true}
            />
        );

        const gravatar = container.querySelector('.cmds-avatar__gravatar');

        expect(container.querySelector('.cmds-avatar--is-inactive')).toBeFalsy();
        expect(container.querySelector('.cmds-avatar--is-gravatar-active')).toBeTruthy();
        expect(gravatar).toBeTruthy();
        expect(gravatar.getAttribute('src')).toContain('https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70');
    });

    it('should render with the correct qa hook', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Peking Duk"
                avatarUrl="https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70"
            />
        );

        expect(container.querySelector('.qa-avatar-example')).toBeTruthy();
    });

    it('should render active state by default', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Peking Duk"
                avatarUrl="https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70"
                hasValidAvatarUrl={true}
            />
        );

        expect(container.querySelector('.cmds-avatar--is-inactive')).toBeFalsy();
    });

    it('should render inactive state', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Peking Duk"
                avatarUrl="https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70"
                isActive={false}
            />
        );

        expect(container.querySelector('.cmds-avatar--is-inactive')).toBeTruthy();
    });

    it('should render initials if there is no avatar', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Peking Duk"
                isActive={false}
            />
        );

        expect(container.querySelector('.cmds-avatar .cmds-icon')).toBeFalsy();
        expect(container.querySelector('.cmds-avatar').textContent).toBe('PD');
        expect(container.querySelector('.cmds-avatar__gravatar')).toBeFalsy();
    });

    it('should render user icon if there is no name or avatar', () => {
        const {container} = render(
            <Avatar
                id="example"
                isActive={false}
            />
        );

        expect(container.querySelector('.cmds-avatar .cmds-icon')).toBeTruthy();
        expect(container.querySelector('.cmds-avatar .cmds-icon--size-base')).toBeTruthy();
        expect(container.querySelector('.cmds-avatar').textContent).toBeFalsy();
        expect(container.querySelector('.cmds-avatar__gravatar')).toBeFalsy();
    });
});

describe('Avatar: Size', () => {
    it('should render correct size', () => {
        const {container} = render(
            <Avatar
                size="small"
                id="example"
                name="Peking Duk"
                avatarUrl="https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70"
            />
        );

        expect(container.querySelector('.cmds-avatar--size-small')).toBeTruthy();
    });

    it('should render correct size icon', () => {
        const {container} = render(
            <Avatar
                size="small"
                id="example"
            />
        );

        expect(container.querySelector('.cmds-avatar .cmds-icon--size-small')).toBeTruthy();
    });

    it('should render correct single initial for small size when two names are supplied', () => {
        const {container} = render(
            <Avatar
                size="small"
                id="example"
                name="Peking Duk"
                avatarUrl="https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('P');
    });

    it('should render correct single initial for small size when four names are supplied', () => {
        const {container} = render(
            <Avatar
                size="small"
                id="example"
                name="Adele Laurie Blue Adkins"
                avatarUrl="https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('A');
    });
})

describe('Avatar initials: Single name', () => {
    it('should render single initial letter for one name', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Adele"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('A');
    });

    it('should render single initial letter for one hyphenated name', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Mary-Jane"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('M');
    });
});

describe('Avatar initials: Two names', () => {
    it('should render initial of each name for two names', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Ryan Yu"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('RY');
    });

    it('should render initial of each name for two if the first name is hyphenated', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Mary-Jane Ng"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('MN');
    });
});

describe('Avatar initials: Double- and triple-barrelled last names', () => {
    it('should render double-barrelled/hyphenated last name with two initials', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Bruno Berner-Wright"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('BBW');
    });

    it('should render hyphenated first name and double-barrelled/hyphenated last name with two initials', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Amity-Jane Titan-Brown"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('ATB');
    });

    it('should render triple-barrelled/hyphenated last name with initial of last name', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Priya Shankar-McDonald-Brown"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('PS');
    });

    it('should render uppercase letter and lowercase letter if second initial is a lowercase letter and second name is double-barrelled/hyphenated', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Jessica de’Anth-Hansel"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('Jd');
    });

    it('should render uppercase letter and lowercase letter if second initial is a lowercase letter and second name is triple-barrelled/hyphenated', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Jessica de’Anth-Hansel-Clark"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('Jd');
    });
});


describe('Avatar initials: Multi-word last names or middle names', () => {
    it('should render uppercase letter and lowercase letter if second initial is a lowercase letter', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Richard da Silva"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('Rd');
    });

    it('should render uppercase letter and lowercase letter if second initial is a lowercase letter and there are at least two spaces in the last name', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="David van Laar Veth"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('Dv');
    });

    it('should render three initials for three separated names', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Georgie Celestine Cooke"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('GCC');
    });

    it('should render three initials and use first initial of hyphenated name if three names are supplied and second name is hyphenated', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Lysette Leighton-Amaro Quartz"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('LLQ');
    });

    it('should render three initials and use first initial of hyphenated name if three names are supplied and third name is hyphenated', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Lysette Leighton Amaro-Quartz"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('LLA');
    });
});

describe('Avatar initials: More than three names', () => {
    it('should render initial of final word if four names are supplied', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Veronique Crystal Diana Smith"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('VS');
    });

    it('should render initial of final word if more than three words are supplied', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Random Company SYD Corp"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('RC');
    });

    it('should render initial of second word if more than three names are supplied and are separated by both hyphens and spaces', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Bartholomew Park Amaro-Quartz Trenton"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBe('BP');
    });
});

describe('Avatar initials: Fallback', () => {
    it('should fall back to user icon if numbers are used', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="98 8 8 8 8"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBeFalsy();
        expect(container.querySelector('.cmds-avatar .cmds-icon')).toBeTruthy();
    });

    it('should fall back to custom text if custom fallback is specified', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="98 8 8 8 8"
                customFallback="lol"
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toContain('lol');
    });

    it('should fall back to custom Icon if custom fallback is specified', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="98 8 8 8 8"
                customFallback={<CopyIcon />}
            />
        );

        expect(container.querySelector('.cmds-avatar').textContent).toBeFalsy();
        expect(container.querySelector('.cmds-avatar .cmds-icon')).toBeTruthy();
    });
});