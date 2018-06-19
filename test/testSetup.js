import {configure} from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import {toMatchImageSnapshot} from 'jest-image-snapshot';
import expect from 'expect'

expect.extend({toMatchImageSnapshot});
configure({adapter: new Adapter()});
