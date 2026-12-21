import { Validator } from '../../src/validation/Validator';
import { Post } from './Post';
import { Tag } from './Tag';

export function runSample3() {
  let validator = new Validator();

  let tag1 = new Tag();
  tag1.name = 'ja';

  let tag2 = new Tag();
  tag2.name = 'node.js';

  let post1 = new Post();
  post1.title = '';
  post1.tags = [tag1, tag2];

  return validator.validate(post1).then(result => {
    console.log('1. should not pass: ', result);
    return result;
  }).catch(error => {
    console.log('1. error: ', error);
    throw error;
  });
}

runSample3();
