import {describe,expect,test} from 'bun:test';
import {providerUrl} from '../lib/media';
describe('media edge cases',()=>{
  test('provider URLs are constrained to their video ID formats',()=>{expect(providerUrl('youtube','abcdefghijk')).toContain('youtube-nocookie.com/embed/abcdefghijk');expect(providerUrl('vimeo','123456')).toContain('player.vimeo.com/video/123456');expect(()=>providerUrl('vimeo','https://example.com')).toThrow();expect(()=>providerUrl('youtube','bad?id=x')).toThrow();});
});
