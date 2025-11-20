import 'next-intl';
import type { Messages } from './i18n/types';

declare module 'next-intl' {
	interface IntlMessages extends Messages {}
}

