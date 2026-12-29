/** GA4 custom event names for UnicodeKruti converters & font download. */
export type AnalyticsEventName =
  | 'tool_start'
  | 'conversion_complete'
  | 'typing_test_start'
  | 'typing_test_complete'
  | 'typing_test_export_requested'
  | 'copy_result'
  | 'clear_tool'
  | 'swap_direction'
  | 'example_used'
  | 'download_result'
  | 'validation_error'
  | 'pwa_notice_shown'
  | 'pwa_notice_dismissed'
  | 'pwa_install_clicked'
  | 'pwa_install_confirmed';

export type ToolName =
  | 'kruti_dev_typing_test'
  | 'unicode_to_krutidev'
  | 'krutidev_to_unicode'
  | 'krutidev_10_to_unicode'
  | 'krutidev_010_to_unicode'
  | 'unicode_to_krutidev_10'
  | 'nirmala_ui_to_krutidev'
  | 'updesh_converter'
  | 'font_download'
  | 'pwa_install'
  | 'devlys_to_unicode'
  | 'unicode_to_devlys'
  | 'unicode_to_chanakya'
  | 'chanakya_to_unicode';

export type ConversionDirection =
  | 'uni_to_kd'
  | 'kd_to_uni'
  | 'unicode_to_updesh'
  | 'updesh_to_unicode'
  | 'devlys_to_unicode'
  | 'unicode_to_devlys'
  | 'unicode_to_chanakya'
  | 'chanakya_to_unicode';

export type AnalyticsVariant = '010' | '10' | 'updesh' | 'devlys010' | 'walkman901';

export type DownloadKind = 'txt' | 'docx' | 'pdf' | 'ttf';

export type ValidationErrorType =
  | 'unexpected_script'
  | 'file_too_large'
  | 'file_read_error'
  | 'empty_input'
  | 'input_too_large'
  | 'conversion_failed';

/** Params sent with gtag('event'). Never include source/output/clipboard text. */
export type AnalyticsParams = {
  tool_name: ToolName;
  typing_mode?: 'timed' | 'practice';
  conversion_direction?: ConversionDirection;
  variant?: AnalyticsVariant;
  download_kind?: DownloadKind;
  error_type?: ValidationErrorType;
  /** Our own font filenames only (e.g. KRDEV010.TTF). */
  font_file?: string;
  input_chars?: number;
  output_chars?: number;
  pwa_platform?: 'ios' | 'android' | 'desktop' | 'other';
  pwa_source?: 'notice' | 'header' | 'browser';
};

export type InputOrigin = 'user' | 'example' | 'other';
