import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {Router} from 'react-router-dom';
import {createMemoryHistory} from 'history';
import {Browse} from './pages/Overview/Browse/Browse';
import {Variables} from './pages/Foundation';
import 'whatwg-fetch';
import {docsByName} from './data/docsByName';
import {LoadingComponent} from './pages/Components';

describe('Variable search', () => {
    it('should load the variable search correctly', () => {
        const history = createMemoryHistory();

        global.CSS.supports = () => true;

        const {container} = render(
            <Router history={history}>
                <Variables />
            </Router>
        );

        expect(container).toBeTruthy();
    });
});

describe('Browse explorer', () => {
    it('should be able to run Browse explorer, check you have added the thumbnail', () => {
        const NUM_COMPONENTS = 38;

        const history = createMemoryHistory();

        global.CSS.supports = () => true;
        global.GIT_PATH = '';
        global.IS_PUBLIC = false;

        const {container} = render(
            <Router history={history}>
                <Browse />
            </Router>
        );

        expect(container).toBeTruthy();

        const heading = container.querySelector('.cmds-docs-page-heading__title');
        // // check if the page is loading

        expect(heading.textContent).toBe('Browse components');

        const thumbs = container.querySelectorAll('.qa-component-thumb');

        // // verify component thumbnails
        const actualThumbnails = container.querySelectorAll('.cmds-docs-component-thumbnail');

        // // verify that all of the thumbnails are loading. This will break whenever we add a thumb. That's okay
        expect(thumbs.length).toEqual(NUM_COMPONENTS);

        // // the above test verifies the item renders, this ensures the iframe renders
        expect(actualThumbnails.length).toEqual(NUM_COMPONENTS);
    });
});

describe('Component documentation', () => {
    beforeAll(() => {
        global.fetch = fetch;
    });

    it('should load and provide access to examples, props, installation', () => {
        const history = createMemoryHistory();

        global.CSS.supports = () => true;

        global.GIT_PATH = '';
        global.IS_PUBLIC = false;

        const libraryComponent = docsByName.Button;

        const mockData = {
            match: {
                isExact: true,
                path: '/components/button/:topic?',
                url: '/components/button',
                params: {
                    topic: undefined,
                },
            },
        };

        const {container, debug} = render(
            <Router history={history}>
                <LoadingComponent name="Button" routeProps={mockData} />
            </Router>
        );

        expect(container).toBeTruthy();

        const previewPane = container.querySelector('.cmds-docs-intro-preview');

        expect(previewPane).toBeTruthy();

        expect(container.textContent).toContain('Technical specification');
        expect(container.textContent).toContain('Design specification');
        expect(container.textContent).toContain('Examples');

        const technicalTab = container.querySelector('.qa-tab-technical');

        fireEvent.click(technicalTab);

        const properties = container.querySelector('.cmds-docs-properties');

        expect(properties.textContent).toContain('Properties');
    });

    const componentDocs = Object.keys(docsByName);

    componentDocs
        .filter((item) => item !== 'CardLayout')
        .forEach((componentDoc) => {
            describe(`Docs for ${componentDoc}`, () => {
                const history = createMemoryHistory();

                global.CSS.supports = () => true;
                global.GIT_PATH = '';
                global.IS_PUBLIC = false;

                const routeParams = {
                    match: {
                        params: {
                            topic: undefined,
                        },
                    },
                };

                it('should load the page and preview pane', () => {
                    const {container} = render(
                        <Router history={history}>
                            <LoadingComponent name={componentDoc} routeProps={routeParams} />
                        </Router>
                    );
                    const previewPane = container.querySelector('.cmds-docs-intro-preview');

                    expect(container).toBeTruthy();

                    expect(previewPane).toBeTruthy();
                });

                it('should have example configurations', () => {
                    const {container} = render(
                        <Router history={history}>
                            <LoadingComponent name={componentDoc} routeProps={routeParams} />
                        </Router>
                    );

                    const exampleControls = container.querySelector('.qa-example-controls');

                    expect(exampleControls).toBeTruthy();

                    const inputControls = exampleControls.querySelectorAll('input');

                    const selectControls = exampleControls.querySelectorAll('select');

                    const inputControlsNumber = inputControls.length;

                    const selectControlsNumber = selectControls.length;

                    const usedControls = inputControlsNumber || selectControlsNumber;

                    expect(usedControls).toBeGreaterThan(0);
                });
            });
        });
});
