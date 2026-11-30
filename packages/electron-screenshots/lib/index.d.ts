/// <reference types="node" />
import { Debugger } from 'debug';
import { BrowserView, BrowserWindow } from 'electron';
import Events from 'events';
import { Bounds } from './preload';
export type LoggerFn = (...args: unknown[]) => void;
export type Logger = Debugger | LoggerFn;
export interface Lang {
    magnifier_position_label?: string;
    operation_ok_title?: string;
    operation_cancel_title?: string;
    operation_save_title?: string;
    operation_redo_title?: string;
    operation_undo_title?: string;
    operation_mosaic_title?: string;
    operation_text_title?: string;
    operation_brush_title?: string;
    operation_arrow_title?: string;
    operation_ellipse_title?: string;
    operation_rectangle_title?: string;
}
export interface ScreenshotsOpts {
    lang?: Lang;
    logger?: Logger;
    singleWindow?: boolean;
    /**
     * 是否启用 kiosk 模式。kiosk 会强制应用进入单窗口全屏，
     * 在多窗口项目中可能导致其它窗口被系统隐藏。
     * 默认开启以保持历史行为。
     */
    kiosk?: boolean;
}
export { Bounds };
export default class Screenshots extends Events {
    $wins: Map<number, BrowserWindow>;
    $views: Map<number, BrowserView>;
    private tempFiles;
    private logger;
    private singleWindow;
    private useKiosk;
    private isReady;
    private preloadedWins;
    private preloadedViews;
    private preloadReady;
    /** 每次截图独立代次：取消/新一轮后，旧截图的迟到结果不再弹窗。 */
    private captureSeq;
    /** 本次截图是否已结束（完成/取消/失败），保证只回调一次。 */
    private captureSettled;
    /** 保存请求序号：连续保存时回传结果要能对应到同一次请求。 */
    private saveSeq;
    constructor(opts?: ScreenshotsOpts);
    /**
     * 预加载窗口（后台静默创建，不显示）
     */
    private preloadWindows;
    /**
     * 创建预加载窗口（隐藏状态）
     */
    private createPreloadWindow;
    private createReadyPromise;
    /**
     * 清理旧的临时文件
     */
    private cleanupOldTempFiles;
    /**
     * 检查屏幕录制权限
     * 注意：macOS 的权限状态可能有缓存，即使用户已授权，状态也可能不会立即更新
     * 因此这个方法只做日志记录，不阻止截图操作
     */
    private checkScreenRecordingPermission;
    /**
     * 开始截图
     */
    startCapture(): Promise<void>;
    /**
     * 显示窗口并发送截图数据
     */
    private showWindowWithCapture;
    /**
     * 快速创建窗口（简化版，用于回退场景）
     */
    private createWindowFast;
    /**
     * 确保预加载窗口已准备好
     */
    private ensureWindowsReady;
    /**
     * 结束截图
     */
    endCapture(seq?: number): Promise<void>;
    /**
     * 清理当前截图产生的临时文件
     */
    private cleanupCurrentTempFiles;
    /**
     * 设置语言
     */
    setLang(lang: Partial<Lang>): Promise<void>;
    private reset;
    /**
     * 初始化窗口
     */
    /**
     * 初始化窗口
     */
    private createWindow;
    private cachedSources;
    private cachedSourcesTime;
    /**
     * macOS 原生截图（使用 screencapture 命令，速度更快）
     * 一次性截取所有屏幕到一个文件，然后根据显示器位置裁剪
     */
    private captureWithNativeCommand;
    /**
     * 批量获取所有显示器的截图（一次 API 调用）
     */
    private captureAllDisplays;
    /**
     * Windows 原生截图（使用 PowerShell，支持 10-bit HDR 显示器）
     * 当 desktopCapturer 无法捕获某个显示器时使用
     */
    private captureDisplayWithNative;
    /**
     * 绑定ipc时间处理
     */
    private listenIpc;
    /**
     * kiosk 模式会让整个应用进入“单窗口”全屏。
     * 对于存在其他 BrowserWindow 的项目，在开启截图时会把它们隐藏，
     * 因此需要在检测到其他窗口存在时跳过 kiosk。
     */
    private shouldUseKiosk;
}
