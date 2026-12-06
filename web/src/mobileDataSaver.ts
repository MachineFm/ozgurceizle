import {getSettings, useSettings} from './settings';
import {isAndroid, usesTvLayout} from './tv';

export const supportsMobileDataSaver = isAndroid && !usesTvLayout;
export const DATA_SAVER_MAX_HEIGHT = 480;

export function mobileDataSaverEnabled(): boolean {
  return supportsMobileDataSaver && getSettings().mobileDataSaver;
}

export function useMobileDataSaver(): boolean {
  const {mobileDataSaver} = useSettings();
  return supportsMobileDataSaver && mobileDataSaver;
}
