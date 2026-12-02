import {describe,it,expect} from 'vitest';
import {validLocale,languageOptions,translate} from '@/lib/locale';
describe('Requested language choices',()=>{
 it('offers exactly the three requested locales',()=>expect(languageOptions.map(x=>x.value)).toEqual(['uz','ru','en']));
 it('accepts the three supported locales only',()=>{expect(validLocale('ru')).toBe('ru');expect(validLocale('en')).toBe('en');expect(validLocale('uz')).toBe('uz');expect(validLocale('invalid')).toBe('uz')});
});
