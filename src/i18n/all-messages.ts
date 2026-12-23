import type { LocaleId } from './locale';
import ar from './messages/ar';
import de from './messages/de';
import en, { type Messages } from './messages/en';
import es from './messages/es';
import fr from './messages/fr';
import hi from './messages/hi';
import id from './messages/id';
import it from './messages/it';
import ja from './messages/ja';
import ko from './messages/ko';
import ptBr from './messages/pt-br';
import ru from './messages/ru';
import tr from './messages/tr';
import vi from './messages/vi';
import zhCn from './messages/zh-cn';
import zhTw from './messages/zh-tw';

/**
 * Build-time and test-time static registry of all 16 locale dictionaries.
 * Do NOT import this from client runtime code (App.tsx / main.tsx) so non-English
 * dictionaries stay split into on-demand Vite chunks via src/i18n/loader.ts.
 */
export const ALL_MESSAGES: Record<LocaleId, Messages> = {
  en,
  'zh-cn': zhCn,
  'zh-tw': zhTw,
  ja,
  ko,
  es,
  fr,
  de,
  'pt-br': ptBr,
  ru,
  it,
  hi,
  id,
  vi,
  tr,
  ar,
};
