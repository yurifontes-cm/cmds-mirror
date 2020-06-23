import {render, fireEvent} from '@testing-library/react';
import React from 'react';
import { Codeblock } from './Codeblock';

describe('Codeblock', () => {

    const exampleDefault = `import {Button} from '../Button';

    // we export these, so we can use them in our Button.spec.js file
    export const examples = [{
        name: 'Primary with text',
        category: 'Buttons',
        component: () => <Button appearance="primary">Click me</Button>
        displayProps: () => <Button>Choose to show different props here</Button>
    }];

    class Previews extends Component {

        const prismHTML = {
            __html: Prism.highlight(children, Prism.languages.jsx),
        };

        const clipboard = new Clipboard('.c-codeblock-copy', {
            target: (trigger) => {
                return trigger.nextElementSibling;
            }
        });

        clipboard.on('success', (event) => {
            event.trigger.textContent = 'code copied!';
            setTimeout(() => {
                event.clearSelection();
                event.trigger.textContent = 'copy code';
            }, 2000);
        });

        render() {
            return (<ReactPreviewApp
                examples={examples} />);
        }
    };

    export {Previews};`

    it('should render with the correct qa hooks', () => {
        const {container} = render(
            <Codeblock id="default-example">
                {exampleDefault}
            </Codeblock>
        );

        expect(container.querySelector('.qa-codeblock')).toBeTruthy();
        expect(container.querySelector('.qa-codeblock-default-example')).toBeTruthy();
        expect(container.querySelector('.qa-codeblock-button')).toBeTruthy();
        expect(container.querySelector('.qa-codeblock-button-default-example')).toBeTruthy();

    });

    it('should render correct element for language', () => {
        const {container} = render(
            <Codeblock id="default-example">
                {exampleDefault}
            </Codeblock>
        );

        expect(container.querySelector('code')).toBeTruthy();
    });

    it('should render correct element for no language', () => {
        const {container} = render(
            <Codeblock id="none-example" language="none">
                hey hey!
            </Codeblock>
        );

        expect(container.querySelector('span')).toBeTruthy();
    });

    it('should render suffix text', () => {
        const {container} = render(
            <Codeblock id="suffix-example" language="none" suffixText="@campaignmonitor.com">
                hey hey!
            </Codeblock>
        );

        expect(container.querySelector('.cmds-codeblock__suffix-text')).toBeTruthy();
    });

    it('should not render suffix text if language is not none', () => {
        const {container} = render(
            <Codeblock id="suffix-example" suffixText="@campaignmonitor.com">
                hey hey!
            </Codeblock>
        );

        expect(container.querySelector('.cmds-codeblock__suffix-text')).toBeFalsy();
    });

    it('should render correct class for isScrollable', () => {
        const {container} = render(
            <Codeblock id="is-scrollable-example" isScrollable={true}>
                hey hey!
            </Codeblock>
        );

        expect(container.querySelector('.cmds-codeblock--is-scrollable')).toBeTruthy();
    });
});
