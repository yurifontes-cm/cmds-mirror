import {mount, shallow} from 'enzyme';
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
        const wrapper = mount(
            <Codeblock id="default-example">
                {exampleDefault}
            </Codeblock>
        );

        expect(wrapper.find('.qa-codeblock').length).toEqual(1);
        expect(wrapper.find('.qa-codeblock-default-example').length).toEqual(1);
        expect(wrapper.find('.qa-codeblock-button').length).toEqual(1);
        expect(wrapper.find('.qa-codeblock-button-default-example').length).toEqual(1);

    });

    it('should render correct element for language', () => {
        const wrapper = mount(
            <Codeblock id="default-example">
                {exampleDefault}
            </Codeblock>
        );

        expect(wrapper.find('code').length).toEqual(1);
    });

    it('should render correct element for no language', () => {
        const wrapper = mount(
            <Codeblock id="none-example" language="none">
                hey hey!
            </Codeblock>
        );

        expect(wrapper.find('span').length).toEqual(1);
    });

    it('should render suffix text', () => {
        const wrapper = mount(
            <Codeblock id="suffix-example" language="none" suffixText="@campaignmonitor.com">
                hey hey!
            </Codeblock>
        );

        expect(wrapper.find('.cmds-codeblock__suffix-text').length).toEqual(1);
    });

    it('should not render suffix text if language is not none', () => {
        const wrapper = mount(
            <Codeblock id="suffix-example" suffixText="@campaignmonitor.com">
                hey hey!
            </Codeblock>
        );

        expect(wrapper.find('.cmds-codeblock__suffix-text').length).toEqual(0);
    });

});
