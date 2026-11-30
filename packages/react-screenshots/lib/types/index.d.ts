import { ReactElement } from 'react';
import './icons/iconfont.less';
import './screenshots.less';
import { Lang } from './zh_CN';
export interface SaveResultLike {
    token: number;
    isSaved: boolean;
}
export interface ScreenshotsProps {
    url?: string;
    width: number;
    height: number;
    lang?: Partial<Lang>;
    className?: string;
    /** 保存结果回执：仅当 isSaved 为 true 时重置选区；取消/失败保留标注供重试。 */
    saveResult?: SaveResultLike | null;
    [key: string]: unknown;
}
export default function Screenshots({ url, width, height, lang, className, saveResult, ...props }: ScreenshotsProps): ReactElement;
