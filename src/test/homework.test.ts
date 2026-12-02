import {describe,it,expect} from 'vitest';
import {homeworkImageError} from '@/lib/homework';
describe('Homework image validation',()=>{
 it('allows PNG JPEG and WEBP only',()=>{for(const type of ['image/png','image/jpeg','image/webp'])expect(homeworkImageError({type,size:100})).toBeNull();expect(homeworkImageError({type:'image/svg+xml',size:100})).not.toBeNull()});
 it('enforces a 5 MB maximum',()=>{expect(homeworkImageError({type:'image/png',size:5*1024*1024})).toBeNull();expect(homeworkImageError({type:'image/png',size:5*1024*1024+1})).not.toBeNull()});
});
