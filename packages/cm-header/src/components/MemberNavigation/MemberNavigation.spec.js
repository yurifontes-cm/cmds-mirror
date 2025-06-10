import {getMemberLinks} from './MemberNavigation';
import '@testing-library/jest-dom/extend-expect';

describe('getMemberLinks', () => {
    it('should get links for admin agency', () => {
        const data = {
            accountType: 'Agency',
            clientId: '123',
            name: 'Chris',
            permissions: {
                overview: true,
                campaigns: true,
                automation: true,
                transactional: true,
                admin: true,
                subscribers: true,
                insights: true,
                integrations: true,
                search: false,
            },
        };
        const expected = [
            '/account/',
            '/account/billing/',
            '/admin/customize/',
            '/admin/clients/',
            '/help-doc/campus-home',
            '/logout.aspx',
        ];

        const results = getMemberLinks(data.clientId, data.permissions, () => {}, data.accountType);

        expect(results.length).toBe(6);
        expect(expected.every((expectedLink) => results.some((result) => result.link === expectedLink))).toBeTruthy();
    });

    it('should get links for person client', () => {
        const data = {
            accountType: 'Agency',
            clientId: '123',
            name: 'Chris',
            permissions: {
                overview: true,
                campaigns: true,
                automation: true,
                transactional: true,
                admin: false,
                subscribers: true,
                insights: true,
                integrations: true,
                search: false,
            },
        };
        const expected = ['/settings/', '/help-doc/campus-home', '/logout.aspx'];

        const results = getMemberLinks(data.clientId, data.permissions, () => {}, data.accountType);

        expect(results.length).toBe(3);
        expect(expected.every((expectedLink) => results.some((result) => result.link === expectedLink))).toBeTruthy();
    });

    it('should get links for admin direct', () => {
        const data = {
            accountType: 'Direct',
            clientId: '123',
            name: 'Chris',
            permissions: {
                overview: true,
                campaigns: true,
                automation: true,
                transactional: true,
                admin: true,
                subscribers: true,
                insights: true,
                integrations: true,
                search: false,
            },
        };
        const expected = [
            '/account/',
            '/account/billing/',
            '/team/',
            '/templates/',
            '/integrations/',
            '/help-doc/campus-home',
            '/logout.aspx',
        ];

        const results = getMemberLinks(data.clientId, data.permissions, () => {}, data.accountType);

        expect(results.length).toBe(7);
        expect(expected.every((expectedLink) => results.some((result) => result.link === expectedLink))).toBeTruthy();
    });

    it('should get links for person direct', () => {
        const data = {
            accountType: 'Direct',
            clientId: '123',
            name: 'Chris',
            permissions: {
                overview: true,
                campaigns: true,
                automation: true,
                transactional: true,
                admin: false,
                subscribers: true,
                insights: true,
                integrations: true,
                search: false,
            },
        };

        const expected = ['/settings/', '/integrations/', '/help-doc/campus-home', '/logout.aspx'];

        const results = getMemberLinks(data.clientId, data.permissions, () => {}, data.accountType);

        expect(results.length).toBe(4);
        expect(expected.every((expectedLink) => results.some((result) => result.link === expectedLink))).toBeTruthy();
    });
});
