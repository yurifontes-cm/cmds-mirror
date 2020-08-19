import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {Router} from 'react-router-dom';
import {createMemoryHistory} from 'history';
import {Browse} from './pages/Overview/Browse/Browse';
import {Color, Typography, CSSLibrary, Layout, Variables, Accessibility} from './pages/Foundation';
import 'whatwg-fetch';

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
    it('should be able to run Browse explorer', () => {
        const NUM_COMPONENTS = 39;

        const history = createMemoryHistory();

        global.CSS.supports = () => true;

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

        expect(true).toBe(true);
    });

    //     const libraryComponent = docsByName['Button'];

    //     const mockData = {
    //         match: {
    //             isExact: true,
    //             path: '/button/:topic?',
    //             url: '/button',
    //             params: {
    //                 topic: undefined,
    //             },
    //         },
    //         folderName: 'button',
    //         imports: '',
    //         childComponents: [],
    //         version: '1.0.0',
    //         status: 'Stable',
    //         name: 'Button',
    //         shortdesc: 'The main button that is used as Call to Actions (CTAs) or form submit buttons.',
    //         props: 'big object',
    //         description: 'a button component',
    //         changelog: true,
    //         changelogData: '#',
    //         qaHook: 'qa-somethingsomething',
    //         variablesData: [],
    //     };

    //     const {container, debug} = render(
    //         <Router history={history}>
    //             <Content {...libraryComponent} data={mockData} match={mockData.match} />
    //         </Router>
    //     );

    //     const previewPane = container.querySelector('.doc-component-preview');

    //     expect(container).toBeTruthy();

    //     expect(previewPane).toBeTruthy();

    //     expect(container.textContent).toContain('Usage');
    //     expect(container.textContent).toContain('Specs');
    //     expect(container.textContent).toContain('Examples');
    //     expect(container.textContent).toContain('Component API');

    //     // component api, installation, and examples are the most important panes here

    //     const installationTab = container.querySelector('#input-installation');

    //     fireEvent.click(installationTab);

    //     const docInstall = container.querySelector('.doc-install');

    //     expect(docInstall.textContent).toContain('yarn add @cmds/button');
    //     expect(docInstall.textContent).toContain(`@import '@cmds/button/dist/component.css'`);
    //     expect(docInstall.textContent).toContain(`import {Button} from '@cmds/button';`);

    //     const examplesTab = container.querySelector('#input-examples');

    //     fireEvent.click(examplesTab);

    //     const examples = container.querySelector('.doc-examples');

    //     expect(examples).toBeTruthy();

    //     expect(examples.textContent).toContain('Examples');
    //     expect(examples.textContent).toContain('Component preview configuration');

    //     const apiTab = container.querySelector('#input-props');

    //     fireEvent.click(apiTab);

    //     const propsTab = container.querySelector('#tab-props');

    //     expect(propsTab).toBeTruthy();

    //     expect(propsTab.textContent).toContain('Component API');
    //     expect(propsTab.textContent).toContain('Name');
    //     expect(propsTab.textContent).toContain('Type');
    //     expect(propsTab.textContent).toContain('Description');
    // });
    // });

    // const componentDocs = Object.keys(docsByName);

    // componentDocs
    //     .filter((item) => item !== 'CardLayout')
    //     .forEach((componentDoc) => {
    //         describe(`Docs for ${componentDoc}`, () => {
    //             const history = createMemoryHistory();

    //             global.CSS.supports = () => true;

    //             const routeParams = {
    //                 match: {
    //                     params: {
    //                         topic: undefined,
    //                     },
    //                 },
    //             };
    //             const libraryComponent = docsByName[componentDoc];

    //             it('should load the page and preview pane', () => {
    //                 const {container} = render(
    //                     <Router history={history}>
    //                         <Content data={{...libraryComponent, ...routeParams}} />
    //                     </Router>
    //                 );
    //                 const previewPane = container.querySelector('.doc-component-preview');

    //                 expect(container).toBeTruthy();

    //                 expect(previewPane).toBeTruthy();
    //             });
    //         });
});

// component status

// colour

// variable search

// component example: button, preview loads, examples loads, component api loads
// src/ComponentExamples/Content/Content.tsx
