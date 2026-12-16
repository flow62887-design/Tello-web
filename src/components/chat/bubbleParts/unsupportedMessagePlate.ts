import {i18n} from '@lib/langPack';

const CLASS_NAME = 'bubble-unsupported';

const ICON_SVG = `<svg class="${CLASS_NAME}-icon" viewBox="0 0 144 144" aria-hidden="true">
  <path class="${CLASS_NAME}-icon-bubble" fill-rule="evenodd" d="M72.5,14C104.81,14 131,40.19 131,72.5C131,104.81 104.81,131 72.5,131C60.92,131 50.12,127.63 41.04,121.83L19.43,129.16C17.14,129.94 14.92,127.81 15.59,125.49L22.22,102.42C17,93.67 14,83.43 14,72.5C14,40.19 40.19,14 72.5,14Z"/>
  <path class="${CLASS_NAME}-icon-plane" fill-rule="evenodd" transform="translate(33 33) scale(1.0833)" d="M10,26 a4,4 0 0 1 8,0 v20 a4,4 0 0 1 -8,0 Z M24,16 a4,4 0 0 1 8,0 v40 a4,4 0 0 1 -8,0 Z M38,8 a4,4 0 0 1 8,0 v56 a4,4 0 0 1 -8,0 Z M52,16 a4,4 0 0 1 8,0 v40 a4,4 0 0 1 -8,0 Z"/>
</svg>`;

export default function wrapUnsupportedMessagePlate() {
  const container = document.createElement('div');
  container.classList.add(CLASS_NAME);
  container.insertAdjacentHTML('beforeend', ICON_SVG);

  const text = document.createElement('div');
  text.classList.add(`${CLASS_NAME}-text`);

  const title = i18n('UnsupportedMessageTitle');
  title.classList.add(`${CLASS_NAME}-title`);

  const subtitle = i18n('UnsupportedMessageMessage');
  subtitle.classList.add(`${CLASS_NAME}-subtitle`);

  text.append(title, subtitle);

  container.append(text);
  return container;
}
