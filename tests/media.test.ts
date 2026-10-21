import {describe,expect,test} from 'bun:test';
import {formatTime,clampSeek,previewAllowed,providerUrl} from '../lib/media';
describe('media edge cases',()=>{
  test('unknown or invalid duration has a readable display',()=>{expect(formatTime(NaN)).toBe('0:00');expect(formatTime(Infinity)).toBe('0:00');expect(formatTime(-1)).toBe('0:00');expect(formatTime(799.5)).toBe('13:19');});
  test('seeking never leaves the media timeline',()=>{expect(clampSeek(-5,44)).toBe(0);expect(clampSeek(60,44)).toBe(44);expect(clampSeek(20,NaN)).toBe(0);});
  test('preview respects motion, data saving and deliberate pause',()=>{expect(previewAllowed(false,false,false)).toBe(true);for(const flags of [[true,false,false],[false,true,false],[false,false,true],[true,true,true]])expect(previewAllowed(...flags as [boolean,boolean,boolean])).toBe(false);});
  test('provider URLs are constrained to their video ID formats',()=>{expect(providerUrl('youtube','abcdefghijk')).toContain('youtube-nocookie.com/embed/abcdefghijk');expect(providerUrl('vimeo','123456')).toContain('player.vimeo.com/video/123456');expect(()=>providerUrl('vimeo','https://example.com')).toThrow();expect(()=>providerUrl('youtube','bad?id=x')).toThrow();});
});
